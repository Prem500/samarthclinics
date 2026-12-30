import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models/User";
import { Session } from "@/lib/models/Session";
import { getSession } from "@/lib/session";

function serializeUser(doc: Record<string, unknown>) {
  const phone = typeof doc.phoneNumber === "string" ? doc.phoneNumber : "";
  return {
    _id: String(doc._id),
    name:
      typeof doc.name === "string" && doc.name
        ? doc.name
        : typeof doc.full_name === "string"
          ? doc.full_name
          : "",
    email: typeof doc.email === "string" ? doc.email : "",
    role: doc.role === "admin" ? "admin" : "staff",
    phoneNumber: phone.startsWith("auto_") ? "" : phone,
    createdAt: doc.createdAt
      ? new Date(doc.createdAt as string | Date).toISOString()
      : "",
  };
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid user ID." }, { status: 400 });
    }

    const body = await req.json();
    const update: Record<string, unknown> = {};
    let shouldRevokeSessions = false;

    if (typeof body.name === "string" && body.name.trim()) {
      update.name = body.name.trim();
    }

    if (typeof body.phoneNumber === "string" && body.phoneNumber.trim()) {
      update.phoneNumber = body.phoneNumber.trim();
    }

    if (body.role === "admin" || body.role === "staff") {
      if (id === session.userId && body.role !== "admin") {
        return NextResponse.json(
          { error: "You cannot remove your own admin role." },
          { status: 400 }
        );
      }
      update.role = body.role;
      shouldRevokeSessions = true;
    }

    if (typeof body.password === "string" && body.password.length > 0) {
      if (body.password.length < 6) {
        return NextResponse.json(
          { error: "New password must be at least 6 characters." },
          { status: 400 }
        );
      }
      update.password = await bcrypt.hash(body.password, 10);
      shouldRevokeSessions = true;
    }

    if (Object.keys(update).length === 0) {
      return NextResponse.json(
        { error: "No valid fields to update." },
        { status: 400 }
      );
    }

    await connectDB();

    const updated = await User.findByIdAndUpdate(
      id,
      { $set: update },
      { returnDocument: "after", projection: { password: 0 } }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    // Revoke other active sessions if password or role changed.
    if (shouldRevokeSessions && id !== session.userId) {
      await Session.deleteMany({ userId: id });
    }

    return NextResponse.json(
      { user: serializeUser(updated as unknown as Record<string, unknown>) },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating user:", error);
    const code = (error as { code?: number })?.code;
    if (code === 11000) {
      return NextResponse.json(
        { error: "Phone number is already in use." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Failed to update user." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid user ID." }, { status: 400 });
    }

    if (id === session.userId) {
      return NextResponse.json(
        { error: "You cannot delete your own account." },
        { status: 400 }
      );
    }

    await connectDB();

    const deleted = await User.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    await Session.deleteMany({ userId: id });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Error deleting user:", error);
    return NextResponse.json(
      { error: "Failed to delete user." },
      { status: 500 }
    );
  }
}

import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import { User, type UserRole } from "@/lib/models/User";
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

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    await connectDB();
    const docs = await User.find(
      { role: { $in: ["admin", "staff"] } },
      { password: 0 }
    )
      .sort({ createdAt: -1 })
      .lean();

    const users = docs.map((d) =>
      serializeUser(d as unknown as Record<string, unknown>)
    );

    return NextResponse.json({ users }, { status: 200 });
  } catch (error) {
    console.error("Error listing users:", error);
    return NextResponse.json(
      { error: "Failed to load users." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await req.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email =
      typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const role: UserRole = body.role === "admin" ? "admin" : "staff";
    const rawPhone =
      typeof body.phoneNumber === "string" ? body.phoneNumber.trim() : "";

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    await connectDB();

    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return NextResponse.json(
        { error: "A user with this email already exists." },
        { status: 409 }
      );
    }

    // ph-db.users has an existing unique index on phoneNumber (non-null).
    const phoneNumber =
      rawPhone || `auto_${crypto.randomBytes(6).toString("hex")}`;

    const hashedPassword = await bcrypt.hash(password, 10);

    const created = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      phoneNumber,
    });

    return NextResponse.json(
      {
        user: serializeUser(
          created.toObject() as unknown as Record<string, unknown>
        ),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating user:", error);
    const code = (error as { code?: number })?.code;
    if (code === 11000) {
      return NextResponse.json(
        { error: "Email or phone number is already in use." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Failed to create user." },
      { status: 500 }
    );
  }
}

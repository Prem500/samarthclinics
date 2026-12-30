import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { ChildTherapyForm } from "@/lib/models/ChildTherapyForm";
import { getSession } from "@/lib/session";

function sanitizeValues(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof k === "string" && k.length <= 80 && typeof v === "string") {
      out[k] = v.slice(0, 2000);
    }
  }
  return out;
}

function serializeForm(doc: Record<string, unknown>) {
  return {
    _id: String(doc._id),
    childName: typeof doc.childName === "string" ? doc.childName : "",
    registrationNo: typeof doc.registrationNo === "string" ? doc.registrationNo : "",
    date: typeof doc.date === "string" ? doc.date : "",
    contactNumber: typeof doc.contactNumber === "string" ? doc.contactNumber : "",
    values: sanitizeValues(doc.values),
    createdBy: doc.createdBy ?? { name: "", email: "", role: "staff" },
    updatedBy: doc.updatedBy ?? { name: "", email: "", role: "staff" },
    createdAt: doc.createdAt ? new Date(doc.createdAt as string | Date).toISOString() : "",
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt as string | Date).toISOString() : "",
  };
}

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid form ID." }, { status: 400 });
    }

    await connectDB();
    const doc = await ChildTherapyForm.findById(id).lean();
    if (!doc) {
      return NextResponse.json({ error: "Form not found." }, { status: 404 });
    }

    return NextResponse.json(
      { form: serializeForm(doc as unknown as Record<string, unknown>) },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error loading child therapy form:", error);
    return NextResponse.json(
      { error: "Failed to load form." },
      { status: 500 }
    );
  }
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

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid form ID." }, { status: 400 });
    }

    const body = await req.json();
    const values = sanitizeValues(body.values);

    const updatedBy = {
      name: session.name,
      email: session.email,
      role: session.role,
    };

    await connectDB();
    const updated = await ChildTherapyForm.findByIdAndUpdate(
      id,
      {
        $set: {
          childName: (values.childName ?? "").trim(),
          registrationNo: (values.registrationNo ?? "").trim(),
          date: (values.date ?? "").trim(),
          contactNumber: (values.contactNumber ?? "").trim(),
          values,
          updatedBy,
        },
      },
      { returnDocument: "after" }
    ).lean();

    if (!updated) {
      return NextResponse.json({ error: "Form not found." }, { status: 404 });
    }

    return NextResponse.json(
      { form: serializeForm(updated as unknown as Record<string, unknown>) },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating child therapy form:", error);
    return NextResponse.json(
      { error: "Failed to update form." },
      { status: 500 }
    );
  }
}

export const PUT = PATCH;

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ error: "Invalid form ID." }, { status: 400 });
    }

    await connectDB();
    const deleted = await ChildTherapyForm.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Form not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error("Error deleting child therapy form:", error);
    return NextResponse.json(
      { error: "Failed to delete form." },
      { status: 500 }
    );
  }
}

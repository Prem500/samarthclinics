import { NextRequest, NextResponse } from "next/server";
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

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const docs = await ChildTherapyForm.find()
      .sort({ updatedAt: -1 })
      .limit(200)
      .lean();

    const forms = docs.map((d) =>
      serializeForm(d as unknown as Record<string, unknown>)
    );

    return NextResponse.json({ forms }, { status: 200 });
  } catch (error) {
    console.error("Error fetching child therapy forms:", error);
    return NextResponse.json(
      { error: "Failed to load child therapy forms." },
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

    const body = await req.json();
    const values = sanitizeValues(body.values);

    const actor = {
      name: session.name,
      email: session.email,
      role: session.role,
    };

    await connectDB();
    const created = await ChildTherapyForm.create({
      childName: (values.childName ?? "").trim(),
      registrationNo: (values.registrationNo ?? "").trim(),
      date: (values.date ?? "").trim(),
      contactNumber: (values.contactNumber ?? "").trim(),
      values,
      createdBy: actor,
      updatedBy: actor,
    });

    return NextResponse.json(
      {
        form: serializeForm(
          created.toObject() as unknown as Record<string, unknown>
        ),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating child therapy form:", error);
    return NextResponse.json(
      { error: "Failed to save child therapy form." },
      { status: 500 }
    );
  }
}

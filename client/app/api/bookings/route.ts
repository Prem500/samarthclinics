import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Booking } from "@/lib/models/Booking";
import { getSession } from "@/lib/session";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const bookings = await Booking.find()
      .sort({ createdAt: -1 })
      .limit(200)
      .lean();

    const formatDate = (value: unknown): string => {
      if (!value) return "";
      if (value instanceof Date) return value.toISOString().slice(0, 10);
      return String(value).slice(0, 10);
    };

    const serialized = bookings.map((b) => {
      const raw = b as unknown as Record<string, unknown>;
      return {
        _id: String(raw._id),
        full_name: typeof raw.full_name === "string" && raw.full_name ? raw.full_name : "Patient",
        phoneNumber: typeof raw.phoneNumber === "string" ? raw.phoneNumber : "",
        email: typeof raw.email === "string" ? raw.email : "",
        age: typeof raw.age === "number" ? raw.age : 0,
        address: typeof raw.address === "string" ? raw.address : "",
        date: formatDate(raw.date),
        time: typeof raw.time === "string" ? raw.time : "",
        message: typeof raw.message === "string" ? raw.message : "",
        status:
          raw.status === "confirmed" ||
          raw.status === "completed" ||
          raw.status === "cancelled"
            ? raw.status
            : "pending",
        createdAt: raw.createdAt ? new Date(raw.createdAt as string | Date).toISOString() : "",
      };
    });

    return NextResponse.json({ bookings: serialized }, { status: 200 });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return NextResponse.json(
      { error: "Failed to load bookings." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const full_name = typeof body.full_name === "string" ? body.full_name.trim() : "";
    const phoneNumber = typeof body.phoneNumber === "string" ? body.phoneNumber.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const address = typeof body.address === "string" ? body.address.trim() : "";
    const date = typeof body.date === "string" ? body.date.trim() : "";
    const time = typeof body.time === "string" ? body.time.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";
    const age = Number(body.age);

    if (!full_name || !phoneNumber || !address || !date || !time) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!/^[0-9]{10,12}$/.test(phoneNumber)) {
      return NextResponse.json(
        { error: "Please enter a valid 10–12 digit phone number." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(age) || age < 1 || age > 120) {
      return NextResponse.json(
        { error: "Please enter a valid age between 1 and 120." },
        { status: 400 }
      );
    }

    await connectDB();

    const duplicate = await Booking.findOne({
      phoneNumber,
      date,
      time,
      status: { $ne: "cancelled" },
    }).lean();

    if (duplicate) {
      return NextResponse.json(
        { error: "An appointment already exists for this phone number, date, and time." },
        { status: 409 }
      );
    }

    const booking = await Booking.create({
      full_name,
      phoneNumber,
      email: email || undefined,
      age: Math.round(age),
      address,
      date,
      time,
      message: message || undefined,
      status: "pending",
    });

    return NextResponse.json(
      {
        booking: {
          _id: booking._id.toString(),
          full_name: booking.full_name,
          phoneNumber: booking.phoneNumber,
          date: booking.date,
          time: booking.time,
          status: booking.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating booking:", error);
    return NextResponse.json(
      { error: "Failed to book appointment. Please try again." },
      { status: 500 }
    );
  }
}

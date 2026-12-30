import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

function loadEnv() {
  const envPath = resolve(process.cwd(), ".env");
  const content = readFileSync(envPath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnv();

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
  console.error("MONGODB_URI is not defined in .env");
  process.exit(1);
}

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "staff"], required: true },
    phoneNumber: { type: String, trim: true, sparse: true },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

const SEED_USERS = [
  {
    name: "Clinic Admin",
    email: process.env.SEED_ADMIN_EMAIL || "admin@samarthclinic.life",
    password: process.env.SEED_ADMIN_PASSWORD || "Admin@123",
    role: "admin",
    phoneNumber: "0000000001",
  },
  {
    name: "Clinic Staff",
    email: process.env.SEED_STAFF_EMAIL || "staff@samarthclinic.life",
    password: process.env.SEED_STAFF_PASSWORD || "Staff@123",
    role: "staff",
    phoneNumber: "0000000002",
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB");

    for (const u of SEED_USERS) {
      const hashedPassword = await bcrypt.hash(u.password, 10);
      await User.findOneAndUpdate(
        { email: u.email.toLowerCase() },
        {
          $set: {
            name: u.name,
            email: u.email.toLowerCase(),
            password: hashedPassword,
            role: u.role,
            phoneNumber: u.phoneNumber,
          },
        },
        { upsert: true, returnDocument: "after" }
      );
      console.log(`Seeded ${u.role}: ${u.email}`);
    }

    console.log("Seeding complete.");
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();

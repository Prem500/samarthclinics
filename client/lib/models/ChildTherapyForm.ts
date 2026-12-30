import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IFormActor {
  name: string;
  email: string;
  role: "admin" | "staff";
}

export interface IChildTherapyForm extends Document {
  childName: string;
  registrationNo: string;
  date: string;
  contactNumber: string;
  values: Record<string, string>;
  createdBy: IFormActor;
  updatedBy: IFormActor;
  createdAt: Date;
  updatedAt: Date;
}

const ActorSchema = new Schema<IFormActor>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    role: { type: String, enum: ["admin", "staff"], required: true },
  },
  { _id: false }
);

const ChildTherapyFormSchema = new Schema<IChildTherapyForm>(
  {
    childName: { type: String, default: "", trim: true },
    registrationNo: { type: String, default: "", trim: true },
    date: { type: String, default: "", trim: true },
    contactNumber: { type: String, default: "", trim: true },
    values: { type: Schema.Types.Mixed, default: {} },
    createdBy: { type: ActorSchema, required: true },
    updatedBy: { type: ActorSchema, required: true },
  },
  { timestamps: true }
);

export const ChildTherapyForm: Model<IChildTherapyForm> =
  mongoose.models.ChildTherapyForm ||
  mongoose.model<IChildTherapyForm>("ChildTherapyForm", ChildTherapyFormSchema);

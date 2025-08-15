import mongoose, { Document, Schema, Model } from "mongoose";
import { IStudent } from "../types/interfaces";

// Extend Document to include fields from IStudent
export interface IStudentDocument extends IStudent, Document {}

const studentSchema: Schema<IStudentDocument> = new Schema({
  name: { type: String, required: true },
  age: Number,
  course: String,
  phone: { type: String, required: true }
});

// Model typing
export const Student: Model<IStudentDocument> = mongoose.model<IStudentDocument>(
  "Student",
  studentSchema
);

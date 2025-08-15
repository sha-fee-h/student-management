import { Student } from "../models/student.model";
import { IStudent } from "../types/interfaces";

export class StudentService {
  async create(data: IStudent) {
    return await Student.create(data);
  }

  // async getAll() {
  //   return await Student.find();
  // }
async getAll(search?: string) {
  if (search) {
    const regex = new RegExp(search, 'i'); 
    return await Student.find({
      $or: [{ name: regex }, { phone: regex }]
    });
  }
  return await Student.find();
}
  

  async getById(id: string) {
    return await Student.findById(id);
  }

  async update(id: string, data: Partial<IStudent>) {
    return await Student.findByIdAndUpdate(id, data, { new: true });
  }

  async delete(id: string) {
    return await Student.findByIdAndDelete(id);
  }
}

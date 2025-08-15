import { Request, Response } from "express";
import { StudentService } from "../services/student.service";

export class StudentController {
  constructor(private studentService: StudentService) {}

  createStudent = async (req: Request, res: Response) => {
    try {
      const student = await this.studentService.create(req.body);
      res.redirect("/students");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      res.status(500).render("students/create", { error: errorMessage });
    }
  };

  showCreateForm = (_req: Request, res: Response) => {
    res.render("students/create");
  };

  getAllStudents = async (req: Request, res: Response) => {
    const search = req.query.search as string;
    const students = await this.studentService.getAll(search);
    res.render('students/list', { students, search });
};
  

  updateStudent = async (req: Request, res: Response) => {
    try {
      await this.studentService.update(req.params.id, req.body);
      res.redirect("/students");
    } catch (err) {
      res.status(500).send("Error updating student");
    }
  };

  deleteStudent = async (req: Request, res: Response) => {
    try {
      await this.studentService.delete(req.params.id);
      res.redirect("/students");
    } catch (err) {
      res.status(500).send("Error deleting student");
    }
  };

  showEditForm = async (req: Request, res: Response) => {
    try {
      const student = await this.studentService.getById(req.params.id);
      if (!student) return res.status(404).send("Student not found");
      res.render("students/edit", { student });
    } catch (err) {
      res.status(500).send("Error loading edit form");
    }
  };
}

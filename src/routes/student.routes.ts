// student.route.ts
import express from "express";
import { StudentController } from "../controllers/student.controller";
import { StudentService } from "../services/student.service";

const router = express.Router();
const studentService = new StudentService();
const studentController = new StudentController(studentService);

router.get("/", studentController.getAllStudents);
router.get("/create", studentController.showCreateForm);
router.post("/create", studentController.createStudent);
router.get("/edit/:id", studentController.showEditForm);
router.post("/edit/:id", studentController.updateStudent);
router.post("/delete/:id", studentController.deleteStudent);

export default router;

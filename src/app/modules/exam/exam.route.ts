import { NextFunction, Request, Response } from "express";

import { ExamValidation } from "./exam.validation";
import { examController } from "./exam.controller";


const router = require("express").Router();

router.get("/", examController.getAllExams);

router.get(
  "/:examId/questions",
  examController.getQuestionsByExam
);

router.post(
  "/create-exam",
  (req: Request, res: Response, next: NextFunction) => {
    req.body = ExamValidation.createExamValidationSchema.parse(req.body);
    next();
  },
  examController.createExam
);

router.post(
  "/create-questions",
  (req: Request, res: Response, next: NextFunction) => {
    req.body = ExamValidation.createQuestionsValidationSchema.parse(req.body);
    next();
  },
  examController.createQuestions
);

router.post(
  "/submit-exam",
  (req: Request, res: Response, next: NextFunction) => {
    req.body = ExamValidation.submitExamValidationSchema.parse(req.body);
    next();
  },
  examController.submitExam
);

export const examRoutes = {
  router,
};
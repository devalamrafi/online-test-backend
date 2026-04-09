import { NextFunction, Request, Response } from "express";

import { ExamValidation } from "./exam.validation";
import { examController } from "./exam.controller";


const router = require("express").Router();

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

export const examRoutes = {
  router,
};
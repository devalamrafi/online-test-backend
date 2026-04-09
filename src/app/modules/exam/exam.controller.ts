import catchAsync from "../../shared/catchAsync";
import sendResponse from "../../shared/sendResponse";

import { Request, Response } from "express";
import { examService } from "./exam.service";

const createExam = catchAsync(async (req: Request, res: Response) => {
  const result = await examService.createExam(req.body);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    data: result,
    message: "Exam created successfully",
  });
});

const createQuestions = catchAsync(async (req, res) => {
  const result = await examService.createQuestions(req.body);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    data: result,
    message: "Questions created successfully",
  });
});

export const examController = {
  createExam,
  createQuestions,
};
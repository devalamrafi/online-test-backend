import catchAsync from "../../shared/catchAsync";
import sendResponse from "../../shared/sendResponse";

import { Request, Response } from "express";
import { examService } from "./exam.service";


const getAllExams = catchAsync(async (req, res) => {
  const { page, limit, searchTerm, sortBy, sortOrder } = req.query;

  const result = await examService.getAllExams({
    page: Number(page),
    limit: Number(limit),
    searchTerm: String(searchTerm),
    sortBy: String(sortBy),
    sortOrder: String(sortOrder),
  });

  sendResponse(res, {
    statusCode: 200,
    success: true,
    data: result,
    message: "Exams retrieved successfully",
  });
});

const getQuestionsByExam = catchAsync(async (req, res) => {
  const { examId } = req.params;

  const result = await examService.getQuestionsByExam(Array.isArray(examId) ? examId[0] : examId);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    data: result,
    message: "Questions retrieved successfully",
  });
});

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

const submitExam = catchAsync(async (req, res) => {
  const result = await examService.submitExam(req.body);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    data: result,
    message: "Exam submitted successfully",
  });
});

export const examController = {
  createExam,
  createQuestions,
  submitExam,
  getAllExams,
  getQuestionsByExam
};
import catchAsync from "../../shared/catchAsync";
import sendResponse from "../../shared/sendResponse";
import { userService } from "./user.service";
import { Request, Response } from "express";

const createCandidate = catchAsync(async (req: Request, res: Response) => {
  const result = await userService.createCandidate(req);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    data: result,
    message: "Candidate created successfully",
  });
});
const createEmployee = catchAsync(async (req: Request, res: Response) => {
  const result = await userService.createEmployee(req);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    data: result,
    message: "Employee created successfully",
  });
});
const createAdmin = catchAsync(async (req: Request, res: Response) => {
  const result = await userService.createAdmin(req);

  sendResponse(res, {
    statusCode: 201,
    success: true,
    data: result,
    message: "Admin created successfully",
  });
});

const getAllFromDB = catchAsync(async (req: Request, res: Response) => {
  const {page,limit, searchTerm, sortBy, sortOrder} = req.query
  const result = await userService.getAllFromDB({page: Number(page), limit: Number(limit), searchTerm: String(searchTerm), sortBy: String(sortBy), sortOrder: String(sortOrder)});

  sendResponse(res, {
    statusCode: 200,
    success: true,
    data: result,
    message: "User retrieved successfully",
  });
});

export const userController = {
  createCandidate,
  createEmployee,
  createAdmin,
  getAllFromDB,
};

import { Request } from "express";
import prisma from "../../shared/prisma";
import { ICreateDoctor, ICreatePatient } from "../../types/user.interface";
import bcrypt from "bcryptjs";
import { fileUploader } from "../../helper/fileUploader";
import config from "../../../config";

const createCandidate = async (req: Request) => {
  // console.log(req.body)
  if (req.file) {
    const uploadedResult = await fileUploader.uploadToCloudinary(req.file);
    req.body.candidate.profilePhoto = uploadedResult?.secure_url;
  }
  const hashedPassword = await bcrypt.hash(
    req.body.password,
    Number(config.password_salt_rounds),
  );
  const result = await prisma.$transaction(async (tnx) => {
    await tnx.user.create({
      data: {
        email: req.body.candidate.email,
        password: hashedPassword,
        name: req.body.candidate.name,
      },
    });

    return await tnx.candidate.create({
      data: req.body.candidate as ICreatePatient,
    });
  });
  return result;
};

const createEmployee = async (req: Request) => {
  if (req.file) {
    const uploadedResult = await fileUploader.uploadToCloudinary(req.file);
    req.body.employee.profilePhoto = uploadedResult?.secure_url;
  }
  const hashedPassword = await bcrypt.hash(
    req.body.password,
    Number(config.password_salt_rounds),
  );
  const result = await prisma.$transaction(async (tnx) => {
    await tnx.user.create({
      data: {
        email: req.body.employee.email,
        password: hashedPassword,
        role: "EMPLOYEE",
        name: req.body.employee.name,
      },
    });

    return await tnx.employee.create({
      data: req.body.employee as Parameters<
        typeof tnx.employee.create
      >[0]["data"],
    });
  });
  return result;
};

const createAdmin = async (req: Request) => {
  if (req.file) {
    const uploadedResult = await fileUploader.uploadToCloudinary(req.file);
    req.body.admin.profilePhoto = uploadedResult?.secure_url;
  }
  const hashedPassword = await bcrypt.hash(
    req.body.password,
    Number(config.password_salt_rounds),
  );
  const result = await prisma.$transaction(async (tnx) => {
    await tnx.user.create({
      data: {
        email: req.body.admin.email,
        password: hashedPassword,
        role: "ADMIN",
        name: req.body.admin.name,
      },
    });

    return await tnx.admin.create({
      data: req.body.admin as Parameters<typeof tnx.admin.create>[0]["data"],
    });
  });
  return result;
};

const getAllFromDB = async ({
  page,
  limit,
  searchTerm,
  sortBy,
  sortOrder,
}: {
  page: number;
  limit: number;
  searchTerm: string;
  sortBy: string;
  sortOrder: string;
}) => {
  const pageNumber = page || 1;
  const limitNumber = limit || 10;
  const skip = (pageNumber - 1) * limitNumber;
  const result = await prisma.user.findMany();
  return result;
};

export const userService = {
  createCandidate,
  createEmployee,
  createAdmin,
  getAllFromDB,
};

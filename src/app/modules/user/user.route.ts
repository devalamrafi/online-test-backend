import { NextFunction, Request, Response } from "express";
import { fileUploader } from "../../helper/fileUploader";
import { userController } from "./user.controller";
import { UserValidation } from "./user.validation";

const router = require("express").Router();

router.get("/", userController.getAllFromDB);

router.post(
  "/create-candidate",
  fileUploader.upload.single("file"),
  (req: Request, res: Response, next: NextFunction) => {
    req.body = UserValidation.createCandidateValidationSchema.parse(
      JSON.parse(req.body.data),
    );
    userController.createCandidate(req, res, next);
  },
);

router.post(
  "/create-employee",
  fileUploader.upload.single("file"),
  (req: Request, res: Response, next: NextFunction) => {
    req.body = UserValidation.createEmployeeValidationSchema.parse(
      JSON.parse(req.body.data),
    );
    userController.createEmployee(req, res, next);
  },
);
router.post(
  "/create-admin",
  fileUploader.upload.single("file"),
  (req: Request, res: Response, next: NextFunction) => {
    req.body = UserValidation.createAdminValidationSchema.parse(
      JSON.parse(req.body.data),
    );
    userController.createAdmin(req, res, next);
  },
);

export const userRoutes = {
  router,
};

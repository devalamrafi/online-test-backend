import express from "express";
import { userRoutes } from "../modules/user/user.route";
import { authRoutes } from "../modules/auth/auth.routes";
import { examRoutes } from "../modules/exam/exam.route";

const router = express.Router();

const moduleRoutes = [
  {
    path: "/users",
    route: userRoutes.router,
  },
  {
    path: "/auth",
    route: authRoutes.router,
  },
  {
    path: "/exams",
    route: examRoutes.router,
  },
];

moduleRoutes.forEach((route) => router.use(route.path, route.route));

export default router;

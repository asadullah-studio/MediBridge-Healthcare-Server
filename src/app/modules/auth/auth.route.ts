import { Router } from "express";
import { AuthController } from "./auth.controller";
import checkAuth from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";

const router = Router();

router.post("/register", AuthController.register);
router.post("/login", AuthController.login);
router.get("/get-me", checkAuth(Role.ADMIN, Role.DOCTOR, Role.PATIENT, Role.SUPER_ADMIN), AuthController.getMe);

export const AuthRoutes = router;
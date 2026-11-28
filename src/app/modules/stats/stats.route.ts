import { Router } from "express";
import checkAuth from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";
import { StatusController } from "./stats.controller";

const router = Router();

router.get(
    "/",
    checkAuth(Role.SUPER_ADMIN, Role.ADMIN, Role.DOCTOR, Role.PATIENT),
    StatusController.getDashboardStatsData
)

export const StatsRoute = router;
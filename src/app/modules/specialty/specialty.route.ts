import { Router } from "express";
import { SpecialtyController } from "./specialty.controller";
import checkAuth from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";

const router = Router();

router.post("/", SpecialtyController.createSpecialty);  
router.get("/", checkAuth(Role.ADMIN), SpecialtyController.getAllSpecialties);
router.get("/:id", SpecialtyController.getSpecialtyById);
router.delete("/:id", SpecialtyController.deleteSpecialtyById);
router.put("/:id", SpecialtyController.updateSpecialtyById);

export const SpecialtyRoutes = router;
import { Router } from "express";
import { SpecialtyController } from "./specialty.controller";
import checkAuth from "../../middleware/checkAuth";
import { Role } from "../../../generated/prisma/enums";
import { multerUpload } from "../../config/multer.config";
import validateRequest from "../../middleware/validateRequest";
import { createSpecialtySchema } from "./specialty.validation";

const router = Router();

router.post(
  "/",
  // checkAuth(Role.ADMIN, Role.SUPER_ADMIN),
  multerUpload.single("file"),
  validateRequest(createSpecialtySchema),
  SpecialtyController.createSpecialty,
);
router.get("/", checkAuth(Role.ADMIN), SpecialtyController.getAllSpecialties);
router.get("/:id", SpecialtyController.getSpecialtyById);
router.delete("/:id", SpecialtyController.deleteSpecialtyById);
router.put("/:id", SpecialtyController.updateSpecialtyById);

export const SpecialtyRoutes = router;

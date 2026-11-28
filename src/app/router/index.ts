import { Router } from "express";
import { SpecialtyRoutes } from "../modules/specialty/specialty.route";
import { AuthRoutes } from "../modules/auth/auth.route";
import { UserRouter } from "../modules/user/user.route";
import { DoctorRoutes } from "../modules/doctor/doctor.route";
import { scheduleRoutes } from "../modules/schedule/schedule.route";
import { DoctorScheduleRoutes } from "../modules/doctorSchedule/doctorSchedule.route";
import { AppointmentRoutes } from "../modules/appointment/appointment.route";
import { PatientRoutes } from "../modules/patient/patient.route";
import { ReviewRoute } from "../modules/review/review.route";
import { PrescriptionRoutes } from "../modules/prescription/prescription.route";
import { PaymentRoutes } from "../modules/payment/payment.route";
import { StatsRoute } from "../modules/stats/stats.route";
import { AdminRoutes } from "../modules/admin/admin.route";

const router = Router();

router.use("/auth", AuthRoutes);
router.use("/specialties", SpecialtyRoutes);
router.use("/users", UserRouter);
router.use("/patients", PatientRoutes);
router.use("/doctors", DoctorRoutes);
router.use("/admins", AdminRoutes)
router.use("/schedules", scheduleRoutes);
router.use("/doctor-schedules", DoctorScheduleRoutes);
router.use("/appointments", AppointmentRoutes);
router.use("/prescriptions", PrescriptionRoutes);
router.use("/reviews", ReviewRoute);
router.use("/payments", PaymentRoutes);
router.use("/stats", StatsRoute);

export const AppRouter = router;

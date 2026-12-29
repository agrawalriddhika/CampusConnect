import express from "express";

import { protect, studentOnly } from "../middleware/authMiddleware.js";

import { registerForEvent,
         getMyRegistrations,
         cancelRegistration
 } from "../controllers/registrationController.js";

const router = express.Router();

router.get("/my-registrations", protect, studentOnly, getMyRegistrations);
router.post("/:eventId/register", protect, studentOnly, registerForEvent);
router.delete("/:registrationId", protect, studentOnly, cancelRegistration);

export default router;
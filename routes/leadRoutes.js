import express from "express";
import { createLead } from "../controllers/leadController.js";

const router = express.Router();

/*
|--------------------------------------------------------------------------
| Lead Routes
|--------------------------------------------------------------------------
|
| POST /api/leads
| Submit a new lead from the landing page
|
*/

router.post("/", createLead);

/*
|--------------------------------------------------------------------------
| Health Check
|--------------------------------------------------------------------------
*/

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Lead API is running successfully.",
  });
});

export default router;
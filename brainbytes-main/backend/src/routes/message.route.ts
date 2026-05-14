import { Router } from "express";
import * as messageController from "../controllers/message.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { body, validationResult } from "express-validator";

const router = Router();

const validateRequest = (req: any, res: any, next: any) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      errors: errors.array(),
    });
  }

  next();
};

router.get("/", authenticate, messageController.findAllMessages);

router.post(
  "/",
  [
    body("message")
      .notEmpty()
      .withMessage("Message cannot be empty")
      .isLength({ max: 5000 })
      .withMessage("Message is too long"),
  ],
  validateRequest,
  authenticate,
  messageController.createMessage,
);

export default router;
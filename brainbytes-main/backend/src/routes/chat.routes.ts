import { Router } from "express";
import * as messageController from "../controllers/message.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { body, param, validationResult } from "express-validator";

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

router.get("/", authenticate, messageController.findChatsByUserId);

router.get(
  "/:id/messages",
  [
    param("id").notEmpty().withMessage("Chat ID is required"),
  ],
  validateRequest,
  authenticate,
  messageController.findMessagesByChatId,
);

router.post(
  "/:id",
  [
    param("id").notEmpty().withMessage("Chat ID is required"),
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
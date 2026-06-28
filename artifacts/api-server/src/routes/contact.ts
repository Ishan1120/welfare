import { Router } from "express";
import { SubmitContactBody } from "@workspace/api-zod";

const router = Router();

router.post("/contact", (req, res) => {
  const parsed = SubmitContactBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: "Invalid submission. Please check your inputs." });
    return;
  }

  const { name, email, message } = parsed.data;

  req.log.info({ name, email, messageLength: message.length }, "Contact form submission received");

  res.json({
    success: true,
    message: "Thank you for reaching out! We'll be in touch soon.",
  });
});

export default router;

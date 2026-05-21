import { Router, type IRouter } from "express";
import { db, quoteRequestsTable } from "@workspace/db";
import { SubmitQuoteBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/quotes", async (req, res): Promise<void> => {
  const parsed = SubmitQuoteBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [submission] = await db
    .insert(quoteRequestsTable)
    .values(parsed.data)
    .returning();

  req.log.info({ id: submission.id }, "Quote request created");
  res.status(201).json(submission);
});

export default router;

import { Router, type IRouter } from "express";
import { db, careerApplicationsTable } from "@workspace/db";
import { SubmitCareerApplicationBody } from "@workspace/api-zod";

const router: IRouter = Router();

router.post("/careers", async (req, res): Promise<void> => {
  const parsed = SubmitCareerApplicationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [application] = await db
    .insert(careerApplicationsTable)
    .values(parsed.data)
    .returning();

  req.log.info({ id: application.id }, "Career application created");
  res.status(201).json(application);
});

export default router;

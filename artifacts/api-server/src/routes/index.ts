import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import quotesRouter from "./quotes";
import careersRouter from "./careers";
import testimonialsRouter from "./testimonials";
import faqsRouter from "./faqs";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(quotesRouter);
router.use(careersRouter);
router.use(testimonialsRouter);
router.use(faqsRouter);

export default router;

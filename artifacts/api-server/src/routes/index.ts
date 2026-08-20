import { Router, type IRouter } from "express";
import healthRouter from "./health";
import a1Router from "./a1";

const router: IRouter = Router();

router.use(healthRouter);
router.use(a1Router);

export default router;

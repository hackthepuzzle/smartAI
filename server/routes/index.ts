
import { Router } from "express";
import assistantRoutes from "./assistant";
const router = Router();
router.use("/assistant", assistantRoutes);
export default router;

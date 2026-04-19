
import { Router } from "express";
import { validateInput } from "../middleware/validate";
import { getRecommendation } from "../services/assistant";

const router = Router();
router.post("/", validateInput, async (req, res, next) => {
  try {
    const result = await getRecommendation(req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
});
export default router;

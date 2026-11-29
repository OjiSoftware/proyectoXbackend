import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middleware";
import * as categoryController from "../controllers/category.controller";

const router = Router();

router.get("/", categoryController.getCategories);
// router.get("/catalog", categoryController.getCategoriesWithSub);
router.get("/:id", categoryController.getCategory);
router.post("/", verifyToken, categoryController.createCategory);
router.put("/:id", verifyToken, categoryController.updateCategory);
router.delete("/:id", verifyToken, categoryController.disableCategory);

export default router;

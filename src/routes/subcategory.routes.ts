/*
 * TEMPORARILY DISABLED: products now use categories directly.
 * Kept as commented reference until subcategories are restored.
 *
// src/routes/subcategory.routes.ts
import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middleware";
import * as subCategoryController from "../controllers/subcategory.controller";

const router = Router();

// Todo este módulo es del gestor: requiere sesión iniciada
router.use(verifyToken);

router.get("/", subCategoryController.getSubCategories);
router.get("/:id", subCategoryController.getSubCategory);
router.post("/", subCategoryController.createSubCategory);
router.put("/:id", subCategoryController.updateSubCategory);
router.delete("/:id", subCategoryController.disableSubCategory);

export default router;
*/

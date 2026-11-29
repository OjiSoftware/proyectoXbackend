// src/routes/brand.routes.ts
import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middleware";
import * as brandController from "../controllers/brand.controller";

const router = Router();

router.get("/", brandController.getBrands);
router.get("/:id", brandController.getBrand);
router.post("/", verifyToken, brandController.createBrand);
router.put("/:id", verifyToken, brandController.updateBrand);
router.delete("/:id", verifyToken, brandController.deleteBrand);

export default router;

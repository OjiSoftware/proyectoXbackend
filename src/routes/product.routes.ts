import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middleware";
import * as productController from "../controllers/product.controller";

const router = Router();

router.get("/", verifyToken, productController.getProducts);
router.get("/catalog", productController.getCatalog)
router.get("/:id", productController.getProduct);
router.post("/", verifyToken, productController.createProduct);
router.put("/:id", verifyToken, productController.updateProduct);
router.delete("/:id", verifyToken, productController.disableProduct);

export default router;

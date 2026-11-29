import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middleware";
import * as saleController from "../controllers/sale.controller";

const router = Router();

// Todo este módulo es del gestor: requiere sesión iniciada
router.use(verifyToken);

router.get("/", saleController.getSales);
router.get("/:id", saleController.getSale);
router.post("/", saleController.createSale);
router.put("/:id", saleController.updateSale);
router.delete("/:id", saleController.disableSale);
//router.post("/guest-checkout", saleController.createGuestCheckout);

export default router;

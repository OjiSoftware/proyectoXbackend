import {Router} from "express";
import { verifyToken } from "../middlewares/auth.middleware";
import * as saleDetailController from "../controllers/saleDetails.controller";

const router = Router();

// Todo este módulo es del gestor: requiere sesión iniciada
router.use(verifyToken);

router.get("/", saleDetailController.getAllSaleDetails);
router.get("/:id", saleDetailController.getSaleDetailById);
router.post("/", saleDetailController.createSaleDetail);
router.put("/:id", saleDetailController.updateSaleDetail);
router.delete("/:id", saleDetailController.deleteSaleDetail);

export default router;
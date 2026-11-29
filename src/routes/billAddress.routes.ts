import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middleware";
import * as controller from "../controllers/billAddress.controller";

const router = Router();

// Todo este módulo es del gestor: requiere sesión iniciada
router.use(verifyToken);

router.get("/", controller.getAllBillAddresses);
router.get("/:id", controller.getBillAddressById);
router.post("/", controller.createBillAddress);
router.put("/:id", controller.updateBillAddress);
router.delete("/:id", controller.deleteBillAddress);

export default router;
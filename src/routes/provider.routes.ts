import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middleware";
import * as providerController from "../controllers/provider.controller";

const router = Router();

// Todo este módulo es del gestor: requiere sesión iniciada
router.use(verifyToken);

router.get("/", providerController.getProviders);
router.get("/:id", providerController.getProvider);
router.post("/", providerController.createProvider);
router.put("/:id", providerController.updateProvider);
router.delete("/:id", providerController.deleteProvider);

export default router;


import { Router } from "express";
import { CampaignController } from "./campaign.controller";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";

const router = Router();

const campaignController = new CampaignController();

// Todas las rutas requieren autenticación JWT
router.use(authenticate);

// Consultar todas las campañas
// Admin y colaborador
router.get(
  "/",
  authorize("admin", "collaborator"),
  campaignController.findAll
);

// Consultar campaña por ID
// Admin y colaborador
router.get(
  "/:id",
  authorize("admin", "collaborator"),
  campaignController.findById
);

// Crear campaña
// Solo administrador
router.post(
  "/",
  authorize("admin"),
  campaignController.create
);

// Actualizar campaña
// Solo administrador
router.put(
  "/:id",
  authorize("admin"),
  campaignController.update
);

// Eliminar campaña
// Solo administrador
router.delete(
  "/:id",
  authorize("admin"),
  campaignController.delete
);

export default router;

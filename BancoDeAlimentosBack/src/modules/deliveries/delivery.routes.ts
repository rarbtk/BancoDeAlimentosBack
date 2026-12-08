
import { Router } from "express";
import { DeliveryController } from "./delivery.controller";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";

const router = Router();

const deliveryController = new DeliveryController();

// Todas las rutas requieren JWT
router.use(authenticate);

// Consultar todas las entregas
router.get(
  "/",
  authorize("admin", "collaborator"),
  deliveryController.findAll
);

// Consultar entregas de una organización
router.get(
  "/organization/:organizationId",
  authorize("admin", "collaborator"),
  deliveryController.findByOrganizationId
);

// Buscar entrega por ID
router.get(
  "/:id",
  authorize("admin", "collaborator"),
  deliveryController.findById
);

// Registrar entrega y descontar stock
router.post(
  "/",
  authorize("admin"),
  deliveryController.create
);

export default router;

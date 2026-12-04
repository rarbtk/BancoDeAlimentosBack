
import { Router } from "express";
import { StockController } from "./stock.controller";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";

const router = Router();

const stockController = new StockController();

// Todas las rutas requieren autenticación JWT
router.use(authenticate);

// Obtener todo el inventario
// Administradores y colaboradores
router.get(
  "/",
  authorize("admin", "collaborator"),
  stockController.findAll
);

// Buscar stock por ID de donación
// Administradores y colaboradores
router.get(
  "/donation/:donationId",
  authorize("admin", "collaborator"),
  stockController.findByDonationId
);

// Buscar lote por ID
// Administradores y colaboradores
router.get(
  "/:id",
  authorize("admin", "collaborator"),
  stockController.findById
);

// Aceptar una donación
// Solo administradores
router.post(
  "/accept/:donationId",
  authorize("admin"),
  stockController.acceptDonation
);

export default router;

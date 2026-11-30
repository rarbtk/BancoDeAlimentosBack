
import { Router } from "express";
import { DonationController } from "./donation.controller";

const router = Router();

const donationController = new DonationController();

// Crear una donación
router.post("/", donationController.create);

// Obtener todas las donaciones
router.get("/", donationController.findAll);

// Obtener una donación por ID
router.get("/:id", donationController.findById);

// Actualizar una donación
router.put("/:id", donationController.update);

// Eliminar una donación
router.delete("/:id", donationController.delete);

export default router;


import { Router } from "express";
import { AuthController } from "./auth.controller";

const router = Router();

const authController = new AuthController();

// Ruta pública para iniciar sesión
router.post("/login", authController.login);

export default router;

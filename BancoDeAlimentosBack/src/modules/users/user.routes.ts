
import { Router } from "express";

import { UserController } from "./user.controller";
import { authenticate } from "../../middlewares/auth.middleware";
import { authorize } from "../../middlewares/role.middleware";

const router = Router();

const userController = new UserController();

// Todas las rutas requieren autenticación
router.use(authenticate);

// Solamente administradores pueden gestionar usuarios
router.use(authorize("admin"));

// Crear usuario
router.post("/", userController.create);

// Obtener todos los usuarios
router.get("/", userController.findAll);

// Obtener usuario por ID
router.get("/:id", userController.findById);

// Actualizar usuario
router.put("/:id", userController.update);

// Desactivar usuario
router.delete("/:id", userController.delete);

export default router;

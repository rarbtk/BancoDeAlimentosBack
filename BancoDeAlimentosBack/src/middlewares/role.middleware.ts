
import { Request, Response, NextFunction } from "express";
import { UserRole } from "../modules/users/user.model";

export const authorize = (...allowedRoles: UserRole[]) => {

  return (
    req: Request,
    res: Response,
    next: NextFunction
  ): void => {

    // Verificar que el usuario esté autenticado
    if (!req.user) {
      res.status(401).json({
        message: "Usuario no autenticado"
      });
      return;
    }

    // Verificar que tenga un rol permitido
    if (!allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        message: "No tienes permisos para realizar esta operación"
      });
      return;
    }

    // Autorizar la operación
    next();
  };
};

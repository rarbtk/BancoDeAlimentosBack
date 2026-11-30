
import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { Types } from "mongoose";

import { UserRepository } from "../modules/users/user.repository";

const userRepository = new UserRepository();

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {

  const authHeader = req.headers.authorization;

  // Verificar que se envió un token
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({
      message: "Token de autenticación requerido"
    });
    return;
  }

  const token = authHeader.slice(7).trim();

  if (!token) {
    res.status(401).json({
      message: "Token de autenticación requerido"
    });
    return;
  }

  const secret = process.env.JWT_SECRET;

  if (!secret) {
    next(new Error("JWT_SECRET no está configurada"));
    return;
  }

  try {
    // Verificar firma y vencimiento del JWT
    const decoded = jwt.verify(token, secret, {
      algorithms: ["HS256"],
      issuer: "banco-alimentos-api"
    }) as JwtPayload;

    if (
      typeof decoded.sub !== "string" ||
      !Types.ObjectId.isValid(decoded.sub)
    ) {
      res.status(401).json({
        message: "Token inválido"
      });
      return;
    }

    // Buscar usuario en MongoDB
    const user = await userRepository.findById(decoded.sub);

    if (!user || !user.active) {
      res.status(401).json({
        message: "Usuario inexistente o desactivado"
      });
      return;
    }

    // Guardar los datos del usuario autenticado
    req.user = {
      id: user._id.toString(),
      role: user.role
    };

    next();

  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      res.status(401).json({
        message: "Token expirado"
      });
      return;
    }

    if (error instanceof jwt.JsonWebTokenError) {
      res.status(401).json({
        message: "Token inválido"
      });
      return;
    }

    next(error);
  }
};


import { Request, Response, NextFunction } from "express";
import { UserService } from "./user.service";

export class UserController {

  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  // Crear usuario
  create = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = await this.userService.create(req.body);

      const { password, ...safeUser } = user.toObject();

      res.status(201).json(safeUser);
    } catch (error) {
      next(error);
    }
  };

  // Obtener todos los usuarios
  findAll = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const users = await this.userService.findAll();

      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  };

  // Obtener usuario por ID
  findById = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = await this.userService.findById(req.params.id);

      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  };

  // Actualizar usuario
  update = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = await this.userService.update(
        req.params.id,
        req.body
      );

      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  };

  // Desactivar usuario
  delete = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const user = await this.userService.delete(req.params.id);

      res.status(200).json({
        message: "Usuario desactivado correctamente",
        user
      });
    } catch (error) {
      next(error);
    }
  };
}

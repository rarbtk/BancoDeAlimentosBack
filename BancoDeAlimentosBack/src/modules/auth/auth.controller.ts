
import { Request, Response, NextFunction } from "express";
import { AuthService } from "./auth.service";

export class AuthController {

  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  // Iniciar sesión
  login = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {

    try {
      const result = await this.authService.login(req.body);

      res.status(200).json(result);

    } catch (error) {
      next(error);
    }
  };
}

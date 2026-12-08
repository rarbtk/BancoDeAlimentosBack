
import { Request, Response, NextFunction } from "express";
import { DeliveryService } from "./delivery.service";

export class DeliveryController {

  private deliveryService = new DeliveryService();

  // Obtener todas las entregas
  findAll = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const deliveries = await this.deliveryService.findAll();

      res.status(200).json(deliveries);
    } catch (error) {
      next(error);
    }
  };

  // Buscar una entrega por ID
  findById = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const delivery = await this.deliveryService.findById(
        req.params.id
      );

      res.status(200).json(delivery);
    } catch (error) {
      next(error);
    }
  };

  // Consultar entregas de una organización
  findByOrganizationId = async (
    req: Request<{ organizationId: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const deliveries =
        await this.deliveryService.findByOrganizationId(
          req.params.organizationId
        );

      res.status(200).json(deliveries);
    } catch (error) {
      next(error);
    }
  };

  // Registrar una entrega
  create = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const delivery = await this.deliveryService.create(
        req.body
      );

      res.status(201).json({
        message: "Entrega registrada correctamente",
        delivery
      });
    } catch (error) {
      next(error);
    }
  };
}


import { Request, Response, NextFunction } from "express";
import { DonationService } from "./donation.service";

export class DonationController {

  private donationService: DonationService;

  constructor() {
    this.donationService = new DonationService();
  }

  // Crear una donación
  create = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const donation = await this.donationService.create(req.body);

      res.status(201).json(donation);
    } catch (error) {
      next(error);
    }
  };

  // Obtener todas las donaciones
  findAll = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const donations = await this.donationService.findAll();

      res.status(200).json(donations);
    } catch (error) {
      next(error);
    }
  };

  // Obtener una donación por ID
  findById = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
    

      const donation = await this.donationService.findById(
        req.params.id
      );

      res.status(200).json(donation);
    } catch (error) {
      next(error);
    }
  };

  // Actualizar una donación
  update = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const donation = await this.donationService.update(
        req.params.id,
        req.body
      );

      res.status(200).json(donation);
    } catch (error) {
      next(error);
    }
  };

 // Eliminar una donación
delete = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const deletedDonation = await this.donationService.delete(
      req.params.id
    );

    res.status(200).json({
      message: "Donación eliminada correctamente",
      donationId: deletedDonation._id.toString()
    });

  } catch (error) {
    next(error);
  }
};
}

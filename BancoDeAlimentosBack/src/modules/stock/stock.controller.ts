
import { Request, Response, NextFunction } from "express";
import { StockService } from "./stock.service";

export class StockController {

  private stockService: StockService;

  constructor() {
    this.stockService = new StockService();
  }

  // Obtener todos los lotes de stock
  findAll = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const stock = await this.stockService.findAll();

      res.status(200).json(stock);
    } catch (error) {
      next(error);
    }
  };

  // Buscar lote por su ID
  findById = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const stock = await this.stockService.findById(
        req.params.id
      );

      res.status(200).json(stock);
    } catch (error) {
      next(error);
    }
  };

  // Buscar stock asociado a una donación
  findByDonationId = async (
    req: Request<{ donationId: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const stock = await this.stockService.findByDonationId(
        req.params.donationId
      );

      res.status(200).json(stock);
    } catch (error) {
      next(error);
    }
  };

  // Aceptar una donación e incorporarla al stock
  acceptDonation = async (
    req: Request<{ donationId: string }>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const stock = await this.stockService.acceptDonation(
        req.params.donationId
      );

      res.status(201).json({
        message: "Donación aceptada e incorporada al stock",
        stock
      });
    } catch (error) {
      next(error);
    }
  };
}

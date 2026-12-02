
import { Request, Response, NextFunction } from "express";
import { CampaignService } from "./campaign.service";

type CampaignParams = {
  id: string;
};

export class CampaignController {

  private campaignService: CampaignService;

  constructor() {
    this.campaignService = new CampaignService();
  }

  // Crear una campaña
  create = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const campaign = await this.campaignService.create(req.body);

      res.status(201).json(campaign);
    } catch (error) {
      next(error);
    }
  };

  // Obtener todas las campañas
  findAll = async (
    req: Request,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const campaigns = await this.campaignService.findAll();

      res.status(200).json(campaigns);
    } catch (error) {
      next(error);
    }
  };

  // Buscar una campaña por ID
  findById = async (
  req: Request<CampaignParams>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const campaign = await this.campaignService.findById(
        req.params.id
      );

      res.status(200).json(campaign);
    } catch (error) {
      next(error);
    }
  };

  // Actualizar una campaña
  update = async (
  req: Request<CampaignParams>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const campaign = await this.campaignService.update(
        req.params.id,
        req.body
      );

      res.status(200).json(campaign);
    } catch (error) {
      next(error);
    }
  };

  // Eliminar una campaña
  delete = async (
    req: Request<CampaignParams>,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      await this.campaignService.delete(req.params.id);

      res.status(200).json({
        message: "Campaña eliminada correctamente"
      });
    } catch (error) {
      next(error);
    }
  };
}


import { Types } from "mongoose";
import { CampaignRepository } from "./campaign.repository";
import {
  ICampaign,
  CampaignStatus
} from "./campaign.model";
import { AppError } from "../../utils/AppError";

export class CampaignService {

  private campaignRepository: CampaignRepository;

  constructor() {
    this.campaignRepository = new CampaignRepository();
  }

  // Validar campos de texto
  private validateText(value: unknown, field: string): string {
    if (typeof value !== "string" || !value.trim()) {
      throw new AppError(400, `El campo ${field} es obligatorio`);
    }

    return value.trim();
  }

  // Validar fechas en formato YYYY-MM-DD
  private validateDate(value: unknown, field: string): Date {
    if (
      typeof value !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
      throw new AppError(400, `${field}: formato de fecha inválido`);
    }

    const date = new Date(value);

    if (
      isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    ) {
      throw new AppError(400, `${field}: fecha inválida`);
    }

    return date;
  }

  // Validar el estado
  private validateStatus(value: unknown): CampaignStatus {
    if (
      value !== "planned" &&
      value !== "active" &&
      value !== "closed"
    ) {
      throw new AppError(400, "Estado de campaña inválido");
    }

    return value;
  }

  // Crear campaña
  async create(data: Record<string, unknown>): Promise<ICampaign> {

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new AppError(400, "Datos de campaña inválidos");
    }

    const name = this.validateText(data.name, "nombre");
    const description = this.validateText(
      data.description, "descripción"
    );

    const startDate = this.validateDate(
      data.startDate, "Fecha de inicio"
    );

    const endDate = this.validateDate(
      data.endDate, "Fecha de finalización"
    );

    if (endDate < startDate) {
      throw new AppError(
        400,
        "La fecha de finalización no puede ser anterior al inicio"
      );
    }

    if (data.status !== undefined && data.status !== "planned") {
      throw new AppError(
        400,
        "Una campaña nueva debe comenzar en estado planned"
      );
    }

    return await this.campaignRepository.create({
      name,
      description,
      startDate,
      endDate,
      status: "planned"
    });
  }

  // Obtener todas las campañas
  async findAll(): Promise<ICampaign[]> {
    return await this.campaignRepository.findAll();
  }

  // Buscar campaña por ID
  async findById(id: string): Promise<ICampaign> {

    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(400, "ID de campaña inválido");
    }

    const campaign = await this.campaignRepository.findById(id);

    if (!campaign) {
      throw new AppError(404, "Campaña no encontrada");
    }

    return campaign;
  }

  // Actualizar campaña
  async update(
    id: string,
    data: Record<string, unknown>
  ): Promise<ICampaign> {

    const current = await this.findById(id);

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new AppError(400, "Datos de actualización inválidos");
    }

    const changes: Partial<ICampaign> = {};

    if (data.name !== undefined) {
      changes.name = this.validateText(data.name, "nombre");
    }

    if (data.description !== undefined) {
      changes.description = this.validateText(
        data.description, "descripción"
      );
    }

    if (data.startDate !== undefined) {
      changes.startDate = this.validateDate(
        data.startDate, "Fecha de inicio"
      );
    }

    if (data.endDate !== undefined) {
      changes.endDate = this.validateDate(
        data.endDate, "Fecha de finalización"
      );
    }

    // Validar las fechas resultantes
    const start = changes.startDate ?? current.startDate;
    const end = changes.endDate ?? current.endDate;

    if (end < start) {
      throw new AppError(
        400,
        "La fecha de finalización no puede ser anterior al inicio"
      );
    }

    // Validar transiciones de estado
    if (data.status !== undefined) {
      const newStatus = this.validateStatus(data.status);

      const transitions: Record<CampaignStatus, CampaignStatus[]> = {
        planned: ["active"],
        active: ["closed"],
        closed: []
      };

      if (
        newStatus !== current.status &&
        !transitions[current.status].includes(newStatus)
      ) {
        throw new AppError(
          400,
          "Transición de estado no permitida"
        );
      }

      changes.status = newStatus;
    }

    if (Object.keys(changes).length === 0) {
      throw new AppError(400, "No hay campos válidos para actualizar");
    }

    const updated = await this.campaignRepository.update(
      id,
      changes
    );

    if (!updated) {
      throw new AppError(404, "Campaña no encontrada");
    }

    return updated;
  }

  // Eliminar campaña
  async delete(id: string): Promise<ICampaign> {

    await this.findById(id);

    const deleted = await this.campaignRepository.delete(id);

    if (!deleted) {
      throw new AppError(404, "Campaña no encontrada");
    }

    return deleted;
  }
}

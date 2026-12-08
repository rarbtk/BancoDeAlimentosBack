
import mongoose, { Types } from "mongoose";

import { DeliveryRepository } from "./delivery.repository";
import { StockRepository } from "../stock/stock.repository";
import { OrganizationRepository } from "../organizations/organization.repository";

import { AppError } from "../../utils/AppError";

import type { IDelivery } from "./delivery.model";

export class DeliveryService {

  private deliveryRepository = new DeliveryRepository();
  private stockRepository = new StockRepository();
  private organizationRepository = new OrganizationRepository();

  // Obtener todas las entregas
  async findAll(): Promise<IDelivery[]> {
    return await this.deliveryRepository.findAll();
  }

  // Buscar entrega por ID
  async findById(id: string): Promise<IDelivery> {

    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(400, "ID de entrega inválido");
    }

    const delivery = await this.deliveryRepository.findById(id);

    if (!delivery) {
      throw new AppError(404, "Entrega no encontrada");
    }

    return delivery;
  }

  // Obtener entregas de una organización
  async findByOrganizationId(
    organizationId: string
  ): Promise<IDelivery[]> {

    if (!Types.ObjectId.isValid(organizationId)) {
      throw new AppError(400, "ID de organización inválido");
    }

    const organization =
      await this.organizationRepository.findById(organizationId);

    if (!organization) {
      throw new AppError(404, "Organización no encontrada");
    }

    return await this.deliveryRepository.findByOrganizationId(
      organizationId
    );
  }

  // Registrar una entrega y descontar del stock
  async create(
    data: Record<string, unknown>
  ): Promise<IDelivery> {

    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new AppError(400, "Datos de entrega inválidos");
    }

    const { organizationId, stockId, quantity } = data;

    // Validar el ID de organización
    if (
      typeof organizationId !== "string" ||
      !Types.ObjectId.isValid(organizationId)
    ) {
      throw new AppError(400, "ID de organización inválido");
    }

    // Validar el ID de stock
    if (
      typeof stockId !== "string" ||
      !Types.ObjectId.isValid(stockId)
    ) {
      throw new AppError(400, "ID de stock inválido");
    }

    // Validar cantidad
    if (
      typeof quantity !== "number" ||
      !Number.isFinite(quantity) ||
      quantity <= 0
    ) {
      throw new AppError(
        400,
        "La cantidad debe ser un número mayor a cero"
      );
    }

    // Comprobar que la organización exista
    const organization =
      await this.organizationRepository.findById(organizationId);

    if (!organization) {
      throw new AppError(404, "Organización no encontrada");
    }

    // Comprobar que esté activa
    if (organization.active === false) {
      throw new AppError(
        409,
        "La organización se encuentra inactiva"
      );
    }

    // Buscar lote de inventario
    const stock = await this.stockRepository.findById(stockId);

    if (!stock) {
      throw new AppError(404, "Lote de stock no encontrado");
    }

    // Comparar fechas usando días UTC
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const expirationDate = new Date(stock.expirationDate);

    if (
      Number.isNaN(expirationDate.getTime()) ||
      expirationDate < today
    ) {
      throw new AppError(
        409,
        "No se pueden entregar alimentos vencidos"
      );
    }

    // Validar disponibilidad
    if (stock.quantityAvailable < quantity) {
      throw new AppError(
        409,
        "Stock insuficiente para realizar la entrega"
      );
    }

    // Registrar la entrega y descontar stock
    // en una misma transacción
    return await mongoose.connection.transaction(
      async (session) => {

        const updatedStock =
          await this.stockRepository.decreaseAvailable(
            stockId,
            quantity,
            today,
            session
          );

        if (!updatedStock) {
          throw new AppError(
            409,
            "El stock dejó de estar disponible o es insuficiente"
          );
        }

        const delivery = await this.deliveryRepository.create(
          {
            organizationId: new Types.ObjectId(organizationId),
            stockId: new Types.ObjectId(stockId),
            quantity
          },
          session
        );

        return delivery;
      }
    );
  }
}

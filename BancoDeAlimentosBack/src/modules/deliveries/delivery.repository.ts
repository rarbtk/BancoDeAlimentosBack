
import { Types } from "mongoose";
import type { ClientSession } from "mongoose";
import { DeliveryModel } from "./delivery.model";
import type { IDelivery } from "./delivery.model";

export interface CreateDeliveryData {
  organizationId: Types.ObjectId;
  stockId: Types.ObjectId;
  quantity: number;
  deliveredAt?: Date;
}

export class DeliveryRepository {

  // Registrar una entrega dentro de una transacción
  async create(
    data: CreateDeliveryData,
    session: ClientSession
  ): Promise<IDelivery> {

    const delivery = new DeliveryModel(data);

    return await delivery.save({ session });
  }

  // Consultar todas las entregas
  async findAll(): Promise<IDelivery[]> {

    return await DeliveryModel.find()
      .sort({ deliveredAt: -1 });
  }

  // Buscar una entrega por ID
  async findById(
    id: string
  ): Promise<IDelivery | null> {

    return await DeliveryModel.findById(id);
  }

  // Consultar entregas de una organización
  async findByOrganizationId(
    organizationId: string
  ): Promise<IDelivery[]> {

    return await DeliveryModel.find({
      organizationId
    }).sort({ deliveredAt: -1 });
  }
}

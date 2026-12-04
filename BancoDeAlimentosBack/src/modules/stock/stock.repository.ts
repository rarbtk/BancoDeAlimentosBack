
import { Types } from "mongoose";
import { StockModel, IStock } from "./stock.model";

export class StockRepository {

  // Registrar un lote de stock
  async create(data: {
    donationId: Types.ObjectId;
    product: string;
    quantityReceived: number;
    quantityAvailable: number;
    expirationDate: Date;
  }): Promise<IStock> {
    return await StockModel.create(data);
  }

  // Obtener todo el inventario
  async findAll(): Promise<IStock[]> {
    return await StockModel.find();
  }

  // Buscar un lote por ID
  async findById(
    id: string
  ): Promise<IStock | null> {
    return await StockModel.findById(id);
  }



  // Buscar el stock asociado a una donación
  async findByDonationId(
    donationId: string
  ): Promise<IStock | null> {
    return await StockModel.findOne({
      donationId: new Types.ObjectId(donationId)
    });
  }


  // Eliminar un lote por ID
  // Uso interno para revertir una incorporación fallida
  async deleteById(id: string): Promise<void> {
    await StockModel.findByIdAndDelete(id);
  }

}

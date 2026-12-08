
import { Types } from "mongoose";
import { StockModel, IStock } from "./stock.model";
import type { ClientSession } from "mongoose";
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


  // Descontar stock de forma atómica
  async decreaseAvailable(
    stockId: string,
    quantity: number,
    today: Date,
    session: ClientSession
  ): Promise<IStock | null> {

    return await StockModel.findOneAndUpdate(
      {
        _id: stockId,

        // Debe existir cantidad suficiente
        quantityAvailable: { $gte: quantity },

        // El alimento no debe estar vencido
        expirationDate: { $gte: today }
      },
      {
        // Descontar la cantidad entregada
        $inc: { quantityAvailable: -quantity }
      },
      {
        new: true,
        runValidators: true,
        session
      }
    );
  }




}


import { Types } from "mongoose";
import { StockRepository } from "./stock.repository";
import { IStock } from "./stock.model";
import { AppError } from "../../utils/AppError";
import { DonationRepository } from "../donations/donation.repository";

export class StockService {

  private stockRepository: StockRepository;

    private donationRepository = new DonationRepository();

  constructor() {
    this.stockRepository = new StockRepository();
  }
  

  // Obtener todos los lotes del inventario
  async findAll(): Promise<IStock[]> {
    return await this.stockRepository.findAll();
  }

  // Buscar un lote de stock por ID
  async findById(id: string): Promise<IStock> {

    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(400, "ID de stock inválido");
    }

    const stock = await this.stockRepository.findById(id);

    if (!stock) {
      throw new AppError(404, "Lote de stock no encontrado");
    }

    return stock;
  }

  // Buscar stock asociado a una donación
  async findByDonationId(
    donationId: string
  ): Promise<IStock> {

    if (!Types.ObjectId.isValid(donationId)) {
      throw new AppError(400, "ID de donación inválido");
    }

    const stock = await this.stockRepository.findByDonationId(
      donationId
    );

    if (!stock) {
      throw new AppError(
        404,
        "No existe stock asociado a esta donación"
      );
    }

    return stock;
  }

  
// Aceptar una donación e incorporarla al inventario
async acceptDonation(donationId: string): Promise<IStock> {

  // Validar el identificador
  if (!Types.ObjectId.isValid(donationId)) {
    throw new AppError(400, "ID de donación inválido");
  }

  // Buscar la donación original
  const donation = await this.donationRepository.findById(
    donationId
  );

  if (!donation) {
    throw new AppError(404, "Donación no encontrada");
  }

  // Solo se aceptan donaciones pendientes
  if (donation.status !== "pending") {
    throw new AppError(
      409,
      "La donación no se encuentra pendiente"
    );
  }

  // Validar cantidad
  if (
    !Number.isFinite(donation.quantity) ||
    donation.quantity <= 0
  ) {
    throw new AppError(
      400,
      "La cantidad de la donación debe ser mayor a cero"
    );
  }

  // Validar vencimiento
  const expirationDate = new Date(donation.expirationDate);

  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);

  if (
    Number.isNaN(expirationDate.getTime()) ||
    expirationDate < today
  ) {
    throw new AppError(
      400,
      "No se pueden ingresar alimentos vencidos"
    );
  }

  // Verificar que la donación no tenga stock registrado
  const existingStock =
    await this.stockRepository.findByDonationId(donationId);

  if (existingStock) {
    throw new AppError(
      409,
      "Esta donación ya fue incorporada al stock"
    );
  }

  // Crear el lote
  let stock: IStock;

  try {
    stock = await this.stockRepository.create({
      donationId: donation._id,
      product: donation.product,
      quantityReceived: donation.quantity,
      quantityAvailable: donation.quantity,
      expirationDate
    });
  } catch (error: unknown) {

    // Protección adicional ante solicitudes simultáneas
    if (
      error !== null &&
      typeof error === "object" &&
      "code" in error &&
      error.code === 11000
    ) {
      throw new AppError(
        409,
        "La donación ya tiene un lote de stock"
      );
    }

    throw error;
  }

  // Actualizar el estado de la donación
  try {
    const updatedDonation =
      await this.donationRepository.markAvailableIfPending(
        donationId
      );

    if (!updatedDonation) {
      throw new AppError(
        409,
        "La donación dejó de estar pendiente"
      );
    }

    return stock;

  } catch (error) {

    // Intentar revertir el lote si falla la actualización
    await this.stockRepository.deleteById(
      stock._id.toString()
    );

    throw error;
  }
}


}

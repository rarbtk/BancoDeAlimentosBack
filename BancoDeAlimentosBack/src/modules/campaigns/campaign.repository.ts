
import { CampaignModel, ICampaign } from "./campaign.model";

export class CampaignRepository {

  // Crear una campaña
  async create(data: Partial<ICampaign>): Promise<ICampaign> {
    return await CampaignModel.create(data);
  }

  // Obtener todas las campañas
  async findAll(): Promise<ICampaign[]> {
    return await CampaignModel.find();
  }

  // Buscar una campaña por ID
  async findById(id: string): Promise<ICampaign | null> {
    return await CampaignModel.findById(id);
  }

  // Actualizar una campaña
  async update(
    id: string,
    data: Partial<ICampaign>
  ): Promise<ICampaign | null> {
    return await CampaignModel.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
        runValidators: true
      }
    );
  }

  // Eliminar una campaña
  async delete(id: string): Promise<ICampaign | null> {
    return await CampaignModel.findByIdAndDelete(id);
  }
}

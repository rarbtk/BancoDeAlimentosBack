
import { IUser, UserModel } from "./user.model";

export class UserRepository {

  // Crear un usuario
  async create(data: Partial<IUser>): Promise<IUser> {
    return await UserModel.create(data);
  }

  // Obtener todos los usuarios
  async findAll(): Promise<IUser[]> {
    return await UserModel.find();
  }

  // Buscar usuario por ID
  async findById(id: string): Promise<IUser | null> {
    return await UserModel.findById(id);
  }

  // Buscar usuario por correo
  async findByEmail(email: string): Promise<IUser | null> {
    return await UserModel.findOne({
      email: email.trim().toLowerCase()
    });
  }

  // Buscar usuario por correo incluyendo contraseña
  async findByEmailWithPassword(
    email: string
  ): Promise<IUser | null> {
    return await UserModel.findOne({
      email: email.trim().toLowerCase()
    }).select("+password");
  }

  // Actualizar usuario
  async update(
    id: string,
    data: Partial<IUser>
  ): Promise<IUser | null> {
    return await UserModel.findByIdAndUpdate(
      id,
      data,
      {
        new: true,
        runValidators: true
      }
    );
  }

  // Desactivar usuario (baja lógica)
  async deactivate(id: string): Promise<IUser | null> {
    return await UserModel.findByIdAndUpdate(
      id,
      { active: false },
      {
        new: true,
        runValidators: true
      }
    );
  }
}

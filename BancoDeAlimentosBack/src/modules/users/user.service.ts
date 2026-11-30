
import bcrypt from "bcrypt";
import { Types } from "mongoose";

import { UserRepository } from "./user.repository";
import { IUser, UserRole } from "./user.model";
import { AppError } from "../../utils/AppError";

// Datos para crear un usuario
interface CreateUserData {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

// Datos permitidos para actualizar un usuario
interface UpdateUserData {
  name?: string;
  email?: string;
  role?: UserRole;
  active?: boolean;
}

export class UserService {

  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  // Validar el rol
  private validateRole(role: string): void {
    if (role !== "admin" && role !== "collaborator") {
      throw new AppError(400, "Rol de usuario inválido");
    }
  }

  // Crear usuario
  async create(data: CreateUserData): Promise<IUser> {

    if (
      typeof data?.name !== "string" ||
      typeof data?.email !== "string" ||
      typeof data?.password !== "string" ||
      !data.name.trim() ||
      !data.email.trim() ||
      !data.password
    ) {
      throw new AppError(
        400,
        "Nombre, correo y contraseña son obligatorios"
      );
    }

    // Validar contraseña
    if (
      data.password.length < 8 ||
      Buffer.byteLength(data.password, "utf8") > 72
    ) {
      throw new AppError(
        400,
        "La contraseña debe tener al menos 8 caracteres y un máximo de 72 bytes"
      );
    }

    const email = data.email.trim().toLowerCase();
    const role = data.role ?? "collaborator";

    this.validateRole(role);

    // Verificar que el correo no exista
    const existing =
      await this.userRepository.findByEmail(email);

    if (existing) {
      throw new AppError(
        409,
        "Ya existe un usuario con ese correo"
      );
    }

    // Generar hash de contraseña
    const hashedPassword = await bcrypt.hash(
      data.password,
      12
    );

    // Guardar usuario
    return await this.userRepository.create({
      name: data.name.trim(),
      email,
      password: hashedPassword,
      role,
      active: true
    });
  }

  // Obtener todos los usuarios
  async findAll(): Promise<IUser[]> {
    return await this.userRepository.findAll();
  }

  // Buscar usuario por ID
  async findById(id: string): Promise<IUser> {

    if (!Types.ObjectId.isValid(id)) {
      throw new AppError(400, "ID de usuario inválido");
    }

    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new AppError(404, "Usuario no encontrado");
    }

    return user;
  }

  // Actualizar usuario
  async update(
    id: string,
    data: UpdateUserData
  ): Promise<IUser> {

    await this.findById(id);

    const changes: UpdateUserData = {};

    if (data.name !== undefined) {
      if (
        typeof data.name !== "string" ||
        !data.name.trim()
      ) {
        throw new AppError(
          400,
          "El nombre no puede estar vacío"
        );
      }

      changes.name = data.name.trim();
    }

    if (data.email !== undefined) {
      if (
        typeof data.email !== "string" ||
        !data.email.trim()
      ) {
        throw new AppError(
          400,
          "El correo no puede estar vacío"
        );
      }

      const email = data.email.trim().toLowerCase();

      const existing =
        await this.userRepository.findByEmail(email);

      if (existing && existing._id.toString() !== id) {
        throw new AppError(
          409,
          "Ya existe otro usuario con ese correo"
        );
      }

      changes.email = email;
    }

    if (data.role !== undefined) {
      this.validateRole(data.role);
      changes.role = data.role;
    }

    if (data.active !== undefined) {
      if (typeof data.active !== "boolean") {
        throw new AppError(
          400,
          "El estado del usuario debe ser booleano"
        );
      }

      changes.active = data.active;
    }

    const updated =
      await this.userRepository.update(id, changes);

    if (!updated) {
      throw new AppError(404, "Usuario no encontrado");
    }

    return updated;
  }

  // Desactivar usuario (baja lógica)
  async delete(id: string): Promise<IUser> {

    const user = await this.findById(id);

    if (!user.active) {
      throw new AppError(
        400,
        "El usuario ya se encuentra desactivado"
      );
    }

    const updated =
      await this.userRepository.deactivate(id);

    if (!updated) {
      throw new AppError(404, "Usuario no encontrado");
    }

    return updated;
  }

  // Verificar que el usuario esté activo
  async validateActiveUser(id: string): Promise<IUser> {

    const user = await this.findById(id);

    if (!user.active) {
      throw new AppError(
        403,
        "El usuario se encuentra desactivado"
      );
    }

    return user;
  }
}

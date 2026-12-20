
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { UserRepository } from "../users/user.repository";
import { UserRole } from "../users/user.model";
import { AppError } from "../../utils/AppError";

// Datos recibidos desde el login
interface LoginData {
  email: string;
  password: string;
}

// Información que devolveremos al frontend
interface LoginResult {
  token: string;
  expiresIn: number;
  user: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
  };
}

export class AuthService {

  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  // Iniciar sesión
  async login(data: LoginData): Promise<LoginResult> {

    // 1. Validar los datos recibidos
    if (
      typeof data?.email !== "string" ||
      typeof data?.password !== "string" ||
      !data.email.trim() ||
      !data.password
    ) {
      throw new AppError(
        400,
        "Correo y contraseña son obligatorios"
      );
    }

    // 2. Buscar el usuario con su hash de contraseña
    const user =
      await this.userRepository.findByEmailWithPassword(
        data.email.trim().toLowerCase()
      );

    // 3. No revelar si el correo está registrado
    if (!user || !user.active || !user.password) {
      throw new AppError(
        401,
        "Credenciales incorrectas"
      );
    }

    // 4. Verificar la contraseña con bcrypt
    const validPassword = await bcrypt.compare(
      data.password,
      user.password
    );

    if (!validPassword) {
      throw new AppError(
        401,
        "Credenciales incorrectas"
      );
    }

    // 5. Obtener la clave secreta
    const secret = process.env.JWT_SECRET;

    if (!secret || secret.length < 32) {
      throw new Error(
        "JWT_SECRET no está configurada correctamente"
      );
    }

    // 6. Generar token JWT
    const token = jwt.sign(
      {},
      secret,
      {
        algorithm: "HS256",
        subject: user._id.toString(),
        issuer: "banco-alimentos-api",
        expiresIn: 36000
      }
    );

    // 7. Devolver el token y los datos públicos
    return {
      token,
      expiresIn: 36000,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role
      }
    };
  }
}

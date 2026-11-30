
import "dotenv/config";
import mongoose from "mongoose";
import { randomBytes } from "node:crypto";

import { connectDatabase } from "../config/database";
import { UserModel } from "../modules/users/user.model";
import { UserService } from "../modules/users/user.service";

const createAdmin = async (): Promise<void> => {
  try {
    // Conectar con MongoDB
    await connectDatabase();

    // Verificar que no existan usuarios
    const userCount = await UserModel.countDocuments();

    if (userCount > 0) {
      console.log(
        "Ya existen usuarios. Se cancela la creación inicial."
      );
      return;
    }

    const name = process.env.BOOTSTRAP_ADMIN_NAME;
    const email = process.env.BOOTSTRAP_ADMIN_EMAIL;

    if (!name?.trim() || !email?.trim()) {
      throw new Error(
        "Configurá BOOTSTRAP_ADMIN_NAME y BOOTSTRAP_ADMIN_EMAIL"
      );
    }

    // Generar contraseña aleatoria segura
    const password = randomBytes(24).toString("base64url");

    const userService = new UserService();

    // Crear administrador utilizando nuestro Service
    await userService.create({
      name: name.trim(),
      email: email.trim(),
      password,
      role: "admin"
    });

    console.log("Administrador creado correctamente");
    console.log(`Email: ${email}`);
    console.log(`Contraseña inicial: ${password}`);
    console.log(
      "Guardá la contraseña en un lugar seguro."
    );

  } catch (error) {
    console.error("Error al crear administrador:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();

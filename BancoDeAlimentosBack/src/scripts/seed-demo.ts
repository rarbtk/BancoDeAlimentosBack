
import mongoose from "mongoose";
import { hash } from "bcrypt";

import { UserModel } from "../modules/users/user.model";
import { OrganizationModel } from "../modules/organizations/organization.model";
import { DonorModel } from "../modules/donors/donor.model";
import { DonationModel } from "../modules/donations/donation.model";
import { StockModel } from "../modules/stock/stock.model";
import { StockService } from "../modules/stock/stock.service";

async function seedDemo(): Promise<void> {
  const mongoURI = process.env.MONGO_URI;

  if (!mongoURI) {
    throw new Error("Falta MONGO_URI");
  }

  if (process.env.SEED_DEMO !== "true") {
    console.log("Seed deshabilitado");
    return;
  }

  const email = process.env.DEMO_ADMIN_EMAIL;
  const password = process.env.DEMO_ADMIN_PASSWORD;

  if (!email || !password || password.length < 12) {
    throw new Error(
      "Configurá DEMO_ADMIN_EMAIL y DEMO_ADMIN_PASSWORD (mínimo 12 caracteres)"
    );
  }

  await mongoose.connect(mongoURI);

  try {
    if (mongoose.connection.name !== "banco_alimentos") {
      throw new Error("Base de datos inesperada");
    }

    // No insertar demos si ya existe información
    const counts = await Promise.all([
      UserModel.countDocuments(),
      OrganizationModel.countDocuments(),
      DonorModel.countDocuments(),
      DonationModel.countDocuments(),
      StockModel.countDocuments()
    ]);

    if (counts.some(count => count > 0)) {
      console.log(
        "La base ya contiene datos. No se modificó ningún registro."
      );
      return;
    }

    // Administrador de demostración
    await UserModel.create({
      name: "Administrador Demo",
      email: email.trim().toLowerCase(),
      password: await hash(password, 12),
      role: "admin",
      active: true
    });

    // Organizaciones beneficiarias
    await OrganizationModel.create({
      name: "Comedor Esperanza",
      address: "Av. Rivadavia 3500",
      email: "esperanza@example.test",
      phone: "1100000001",
      peopleCount: 100,
      active: true
    });

    await OrganizationModel.create({
      name: "Fundación Solidaridad",
      address: "Av. Corrientes 2200",
      email: "solidaridad@example.test",
      phone: "1100000002",
      peopleCount: 80,
      active: true
    });

    // Donantes
    const donor1 = await DonorModel.create({
      name: "Alimentos del Sur",
      email: "donante1@example.test",
      phone: "1100000003",
      address: "Buenos Aires",
      type: "company",
      active: true
    });

    const donor2 = await DonorModel.create({
      name: "Distribuidora Central",
      email: "donante2@example.test",
      phone: "1100000004",
      address: "Buenos Aires",
      type: "company",
      active: true
    });

    // Vencimiento futuro
    const expirationDate = new Date();
    expirationDate.setUTCDate(expirationDate.getUTCDate() + 365);

    // Donaciones
    const donation1 = await DonationModel.create({
      donorId: donor1._id,
      product: "Arroz",
      quantity: 100,
      expirationDate,
      status: "pending"
    });

    await DonationModel.create({
      donorId: donor2._id,
      product: "Harina",
      quantity: 50,
      expirationDate,
      status: "pending"
    });

    // Aceptar una donación para generar stock
    const stockService = new StockService();

    await stockService.acceptDonation(
      donation1._id.toString()
    );

    console.log("Datos de demostración creados correctamente");
    console.log("Administrador:", email);
    console.log("Organizaciones: 2");
    console.log("Donantes: 2");
    console.log("Donaciones: 2");
    console.log("Lotes de stock: 1");

  } finally {
    await mongoose.disconnect();
  }
}

seedDemo().catch(error => {
  console.error("Error al ejecutar el Seed:", error);
  process.exitCode = 1;
});

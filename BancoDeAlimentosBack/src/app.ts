
import express, { Application, Request, Response } from "express";
import cors from "cors";
import donorRoutes from "./modules/donors/donor.routes";
import organizationRoutes from "./modules/organizations/organization.routes";
import authRoutes from "./modules/auth/auth.routes";
import userRoutes from "./modules/users/user.routes";
import { errorMiddleware } from "./middlewares/error.middleware";
import { authenticate } from "./middlewares/auth.middleware";
import { authorize } from "./middlewares/role.middleware";
import donationRoutes from "./modules/donations/donation.routes";
import campaignRoutes from "./modules/campaigns/campaign.routes";
import stockRoutes from "./modules/stock/stock.routes";
import deliveryRoutes from "./modules/deliveries/delivery.routes";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./config/swagger";


const app: Application = express();


app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://127.0.0.1:5173"
  ],
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));


app.use(express.json());

// Documentación Swagger
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);
// Autenticación: incluye login público y /me protegido
app.use("/api/auth", authRoutes);

// Administración de usuarios
// Ya tiene authenticate y authorize dentro de su Router
app.use("/api/users", userRoutes);

// Módulos exclusivos del administrador
app.use(
  "/api/organizations",
  authenticate,
  authorize("admin"),
  organizationRoutes
);

app.use(
  "/api/donors",
  authenticate,
  authorize("admin"),
  donorRoutes
);

app.use(
  "/api/donations",
  authenticate,
  authorize("admin"),
  donationRoutes
);

//rutas para campañas
app.use("/api/campaigns", campaignRoutes);

app.use("/api/deliveries", deliveryRoutes);


//rutas para stock
app.use("/api/stock", stockRoutes);

// Middleware global de errores: siempre al final
app.use(errorMiddleware);

export default app;

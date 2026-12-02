
export const swaggerSpec = {
  openapi: "3.0.3",

  info: {
    title: "Banco de Alimentos API",
    version: "1.0.0",
    description:
      "Documentación de la API REST del sistema Banco de Alimentos."
  },

  servers: [
    {
      url: "http://localhost:3001",
      description: "Servidor de desarrollo"
    }
  ],

  tags: [
    { name: "Auth", description: "Autenticación de usuarios" },
    { name: "Campaigns", description: "Gestión de campañas" }
  ],

  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT"
      }
    }
  },

  paths: {
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Iniciar sesión",
        description: "Autentica un usuario y devuelve un token JWT.",

        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: {
                    type: "string",
                    format: "email"
                  },
                  password: {
                    type: "string",
                    format: "password"
                  }
                }
              }
            }
          }
        },

        responses: {
          200: { description: "Autenticación exitosa" },
          400: { description: "Datos obligatorios faltantes" },
          401: { description: "Credenciales incorrectas" }
        }
      }
    },

    
"/api/campaigns/{id}": {
  parameters: [
    {
      name: "id",
      in: "path",
      required: true,
      description: "ID de la campaña en MongoDB",
      schema: {
        type: "string"
      }
    }
  ],

  security: [{ bearerAuth: [] }],

  // Obtener campaña por ID
  get: {
    tags: ["Campaigns"],
    summary: "Obtener campaña por ID",
    description:
      "Disponible para administradores y colaboradores.",

    responses: {
      200: { description: "Campaña encontrada" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Acceso denegado" },
      404: { description: "Campaña no encontrada" }
    }
  },

  // Actualizar campaña
  put: {
    tags: ["Campaigns"],
    summary: "Actualizar una campaña",
    description:
      "Solo administradores. Los estados avanzan de planned a active y luego a closed.",

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              name: {
                type: "string",
                example: "Campaña Navideña 2026"
              },
              description: {
                type: "string",
                example: "Recolección de alimentos"
              },
              startDate: {
                type: "string",
                format: "date",
                example: "2026-12-01"
              },
              endDate: {
                type: "string",
                format: "date",
                example: "2026-12-24"
              },
              status: {
                type: "string",
                enum: ["planned", "active", "closed"]
              }
            }
          }
        }
      }
    },

    responses: {
      200: { description: "Campaña actualizada" },
      400: { description: "Datos o transición inválidos" },
      401: { description: "No autenticado" },
      403: { description: "Acceso denegado" },
      404: { description: "Campaña no encontrada" }
    }
  },

  // Eliminar campaña
  delete: {
    tags: ["Campaigns"],
    summary: "Eliminar una campaña",
    description: "Solo administradores.",

    responses: {
      200: { description: "Campaña eliminada" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Acceso denegado" },
      404: { description: "Campaña no encontrada" }
    }
  }
}

    
  }
};

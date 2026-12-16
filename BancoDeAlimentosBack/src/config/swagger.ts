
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
    { name: "Campaigns", description: "Gestión de campañas" },
    {
      name: "Users",
      description: "Administración de usuarios del sistema"
    },
    {
    name: "Organizations",
    description: "Gestión de organizaciones beneficiarias"
    },
    {
  name: "Donors",
  description: "Gestión de donantes particulares y empresas"
},
{
  name: "Donations",
  description: "Gestión de donaciones de alimentos"
},
{
  name: "Stock",
  description: "Gestión del inventario de alimentos"
},
{
  name: "Deliveries",
  description: "Gestión de entregas de alimentos a organizaciones"
}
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

    
"/api/campaigns": {
  // Obtener todas las campañas
  get: {
    tags: ["Campaigns"],
    summary: "Obtener todas las campañas",
    description: "Disponible para administradores y colaboradores.",

    security: [{ bearerAuth: [] }],

    responses: {
      200: { description: "Listado de campañas" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" }
    }
  },

  // Crear una campaña
  post: {
    tags: ["Campaigns"],
    summary: "Crear una campaña",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            required: ["name", "description", "startDate", "endDate","status","createdAt","updatedAt"],
            properties: {
              name: {
                type: "string",
                example: "Camapaña de Invierno 2026"
              },
              description: {
                type: "string",
                example: "Recolección de alimentos para familias necesitadas"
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
                enum: ["planned", "active", "closed"],
                example: "planned"
              },
              createdAt: {
                type: "string",
                format: "date-time",
                example: "2026-12-01T00:00:00Z"
              },
              updatedAt: {
                type: "string",
                format: "date-time",
                example: "2026-12-01T00:00:00Z"
              }
            }
          }
        }
      }
    },

    responses: {
      201: { description: "Usuario creado correctamente" },
      400: { description: "Datos inválidos" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      409: { description: "Correo electrónico duplicado" }
    }
  },

  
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
},

"/api/users": {
  // Obtener todos los usuarios
  get: {
    tags: ["Users"],
    summary: "Obtener todos los usuarios",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: { description: "Listado de usuarios" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" }
    }
  },

  // Crear un usuario
  post: {
    tags: ["Users"],
    summary: "Crear un usuario",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            required: ["name", "email", "password", "role"],
            properties: {
              name: {
                type: "string",
                example: "Juan Pérez"
              },
              email: {
                type: "string",
                format: "email",
                example: "juan@example.com"
              },
              password: {
                type: "string",
                format: "password",
                writeOnly: true
              },
              role: {
                type: "string",
                enum: ["admin", "collaborator"],
                example: "collaborator"
              }
            }
          }
        }
      }
    },

    responses: {
      201: { description: "Usuario creado correctamente" },
      400: { description: "Datos inválidos" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      409: { description: "Correo electrónico duplicado" }
    }
  },

  
},

"/api/users/{id}": {
  parameters: [
    {
      name: "id",
      in: "path",
      required: true,
      description: "ID del usuario en MongoDB",
      schema: {
        type: "string"
      }
    }
  ],

  // Buscar usuario por ID
  get: {
    tags: ["Users"],
    summary: "Buscar usuario por ID",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: { description: "Usuario encontrado" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Acceso denegado" },
      404: { description: "Usuario no encontrado" }
    }
  },

  // Actualizar usuario
  put: {
    tags: ["Users"],
    summary: "Actualizar usuario",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              name: {
                type: "string",
                example: "Juan Pérez"
              },
              email: {
                type: "string",
                format: "email",
                example: "juan@example.com"
              },
              role: {
                type: "string",
                enum: ["admin", "collaborator"]
              },
              active: {
                type: "boolean"
              }
            }
          }
        }
      }
    },

    responses: {
      200: { description: "Usuario actualizado" },
      400: { description: "Datos inválidos" },
      401: { description: "No autenticado" },
      403: { description: "Acceso denegado" },
      404: { description: "Usuario no encontrado" }
    }
  },

  // Desactivar usuario
  delete: {
    tags: ["Users"],
    summary: "Desactivar usuario",
    description:
      "Realiza una baja lógica del usuario. Solo administradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: { description: "Usuario desactivado" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Acceso denegado" },
      404: { description: "Usuario no encontrado" }
    }
  }
},

"/api/organizations": {

  // Obtener todas las organizaciones
  get: {
    tags: ["Organizations"],
    summary: "Obtener todas las organizaciones",
    description: "Disponible únicamente para administradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: {
        description: "Listado de organizaciones"
      },
      401: {
        description: "No autenticado"
      },
      403: {
        description: "Permisos insuficientes"
      }
    }
  },

  // Crear organización
  post: {
    tags: ["Organizations"],
    summary: "Crear una organización",
    description: "Disponible únicamente para administradores.",
    security: [{ bearerAuth: [] }],

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            required: [
              "name",
              "address",
              "email",
              "phone",
              "peopleCount"
            ],
            properties: {
              name: {
                type: "string",
                example: "Comedor Los Pinos"
              },
              address: {
                type: "string",
                example: "Av. Rivadavia 3500"
              },
              email: {
                type: "string",
                format: "email",
                example: "contacto@lospinos.com"
              },
              phone: {
                type: "string",
                example: "1144556677"
              },
              peopleCount: {
                type: "integer",
                minimum: 1,
                example: 120
              },
              active: {
                type: "boolean",
                default: true
              }
            }
          }
        }
      }
    },

    responses: {
      201: {
        description: "Organización creada correctamente"
      },
      400: {
        description: "Datos inválidos"
      },
      401: {
        description: "No autenticado"
      },
      403: {
        description: "Permisos insuficientes"
      },
      409: {
        description: "El correo electrónico ya está registrado"
      }
    }
  }
},

"/api/organizations/{id}": {
  parameters: [
    {
      name: "id",
      in: "path",
      required: true,
      description: "ID de la organización en MongoDB",
      schema: {
        type: "string"
      }
    }
  ],

  // Buscar organización por ID
  get: {
    tags: ["Organizations"],
    summary: "Buscar organización por ID",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: { description: "Organización encontrada" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Organización no encontrada" }
    }
  },

  // Actualizar organización
  put: {
    tags: ["Organizations"],
    summary: "Actualizar organización",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              name: {
                type: "string",
                example: "Comedor Los Pinos"
              },
              address: {
                type: "string",
                example: "Av. Rivadavia 3500"
              },
              email: {
                type: "string",
                format: "email",
                example: "contacto@lospinos.com"
              },
              phone: {
                type: "string",
                example: "1144556677"
              },
              peopleCount: {
                type: "integer",
                minimum: 1,
                example: 150
              },
              active: {
                type: "boolean"
              }
            }
          }
        }
      }
    },

    responses: {
      200: { description: "Organización actualizada" },
      400: { description: "Datos inválidos" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Organización no encontrada" },
      409: { description: "Correo electrónico duplicado" }
    }
  },

  // Eliminar organización
  delete: {
    tags: ["Organizations"],
    summary: "Eliminar organización",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: { description: "Organización eliminada" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Organización no encontrada" }
    }
  }
},

"/api/donors": {

  // Obtener todos los donantes
  get: {
    tags: ["Donors"],
    summary: "Obtener todos los donantes",
    description: "Disponible únicamente para administradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: {
        description: "Listado de donantes"
      },
      401: {
        description: "No autenticado"
      },
      403: {
        description: "Permisos insuficientes"
      }
    }
  },

  // Crear un donante
  post: {
    tags: ["Donors"],
    summary: "Registrar un nuevo donante",
    description: "Disponible únicamente para administradores.",
    security: [{ bearerAuth: [] }],

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            required: [
              "name",
              "email",
              "phone",
              "type"
            ],
            properties: {
              name: {
                type: "string",
                example: "Empresa Alimenticia SA"
              },
              email: {
                type: "string",
                format: "email",
                example: "contacto@alimenticia.com"
              },
              phone: {
                type: "string",
                example: "1122334455"
              },
              address: {
                type: "string",
                example: "Av. Corrientes 2500"
              },
              type: {
                type: "string",
                enum: ["individual", "company"],
                example: "company"
              },
              active: {
                type: "boolean",
                default: true
              }
            }
          }
        }
      }
    },

    responses: {
      201: {
        description: "Donante creado correctamente"
      },
      400: {
        description: "Datos inválidos"
      },
      401: {
        description: "No autenticado"
      },
      403: {
        description: "Permisos insuficientes"
      },
      409: {
        description: "El correo electrónico ya está registrado"
      }
    }
  }
},

"/api/donors/{id}": {
  parameters: [
    {
      name: "id",
      in: "path",
      required: true,
      description: "ID del donante en MongoDB",
      schema: {
        type: "string"
      }
    }
  ],

  // Buscar donante por ID
  get: {
    tags: ["Donors"],
    summary: "Buscar donante por ID",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: { description: "Donante encontrado" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Donante no encontrado" }
    }
  },

  // Actualizar donante
  put: {
    tags: ["Donors"],
    summary: "Actualizar donante",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              name: {
                type: "string",
                example: "Empresa Alimenticia SA"
              },
              email: {
                type: "string",
                format: "email",
                example: "contacto@alimenticia.com"
              },
              phone: {
                type: "string",
                example: "1122334455"
              },
              address: {
                type: "string",
                example: "Av. Corrientes 2500"
              },
              type: {
                type: "string",
                enum: ["individual", "company"]
              },
              active: {
                type: "boolean"
              }
            }
          }
        }
      }
    },

    responses: {
      200: { description: "Donante actualizado" },
      400: { description: "Datos inválidos" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Donante no encontrado" },
      409: { description: "Correo electrónico duplicado" }
    }
  },

  // Desactivar donante (baja lógica)
  delete: {
    tags: ["Donors"],
    summary: "Desactivar donante",
    description:
      "Solo administradores. Realiza una baja lógica estableciendo active en false.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: { description: "Donante desactivado" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Donante no encontrado" }
    }
  }
},

"/api/donations": {

  // Obtener todas las donaciones
  get: {
    tags: ["Donations"],
    summary: "Obtener todas las donaciones",
    description: "Disponible únicamente para administradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: {
        description: "Listado de donaciones"
      },
      401: {
        description: "No autenticado"
      },
      403: {
        description: "Permisos insuficientes"
      }
    }
  },

  // Registrar una nueva donación
  post: {
    tags: ["Donations"],
    summary: "Registrar una donación",
    description:
      "Registra una donación asociada a un donante activo. Solo administradores.",
    security: [{ bearerAuth: [] }],

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            required: [
              "donorId",
              "product",
              "quantity",
              "expirationDate"
            ],
            properties: {
              donorId: {
                type: "string",
                description: "ID del donante en MongoDB",
                example: "692f00000000000000000001"
              },
              product: {
                type: "string",
                example: "Arroz"
              },
              quantity: {
                type: "number",
                exclusiveMinimum: 0,
                example: 50
              },
              expirationDate: {
                type: "string",
                format: "date",
                example: "2027-06-15"
              }
            }
          }
        }
      }
    },

    responses: {
      201: {
        description: "Donación registrada correctamente"
      },
      400: {
        description: "Datos de la donación inválidos"
      },
      401: {
        description: "No autenticado"
      },
      403: {
        description: "Permisos insuficientes"
      },
      404: {
        description: "Donante no encontrado"
      }
    }
  }
},


"/api/donations/{id}": {
  parameters: [
    {
      name: "id",
      in: "path",
      required: true,
      description: "ID de la donación en MongoDB",
      schema: {
        type: "string"
      }
    }
  ],

  // Buscar donación por ID
  get: {
    tags: ["Donations"],
    summary: "Buscar donación por ID",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: { description: "Donación encontrada" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Donación no encontrada" }
    }
  },

  // Actualizar donación
  put: {
    tags: ["Donations"],
    summary: "Actualizar una donación",
    description: "Solo administradores.",
    security: [{ bearerAuth: [] }],

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            properties: {
              product: {
                type: "string",
                example: "Arroz"
              },
              quantity: {
                type: "number",
                exclusiveMinimum: 0,
                example: 100
              },
              expirationDate: {
                type: "string",
                format: "date",
                example: "2027-06-15"
              }
            }
          }
        }
      }
    },

    responses: {
      200: { description: "Donación actualizada" },
      400: { description: "Datos inválidos" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Donación no encontrada" }
    }
  },

  // Eliminar donación
  delete: {
    tags: ["Donations"],
    summary: "Eliminar una donación",
    description:
      "Elimina una donación por ID. Solo administradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: { description: "Donación eliminada correctamente" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Donación no encontrada" }
    }
  }
},


"/api/stock": {
  get: {
    tags: ["Stock"],
    summary: "Consultar todo el inventario",
    description: "Administradores y colaboradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: { description: "Listado de lotes de stock" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" }
    }
  }
},

"/api/stock/{id}": {
  get: {
    tags: ["Stock"],
    summary: "Buscar un lote por ID",
    description: "Administradores y colaboradores.",
    security: [{ bearerAuth: [] }],

    parameters: [
      {
        name: "id",
        in: "path",
        required: true,
        description: "ID del lote en MongoDB",
        schema: { type: "string" }
      }
    ],

    responses: {
      200: { description: "Lote encontrado" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Lote no encontrado" }
    }
  }
},

"/api/stock/donation/{donationId}": {
  get: {
    tags: ["Stock"],
    summary: "Consultar stock asociado a una donación",
    description: "Administradores y colaboradores.",
    security: [{ bearerAuth: [] }],

    parameters: [
      {
        name: "donationId",
        in: "path",
        required: true,
        description: "ID de la donación original",
        schema: { type: "string" }
      }
    ],

    responses: {
      200: { description: "Stock asociado a la donación" },
      400: { description: "ID inválido" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Stock no encontrado" }
    }
  }
},

"/api/stock/accept/{donationId}": {
  post: {
    tags: ["Stock"],
    summary: "Aceptar una donación e incorporarla al inventario",
    description:
      "Solo administradores. La donación debe estar pendiente, no estar vencida y no tener un lote previo.",
    security: [{ bearerAuth: [] }],

    parameters: [
      {
        name: "donationId",
        in: "path",
        required: true,
        description: "ID de la donación pendiente",
        schema: { type: "string" }
      }
    ],

    responses: {
      201: {
        description: "Donación aceptada e incorporada al stock",
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                message: {
                  type: "string",
                  example: "Donación aceptada e incorporada al stock"
                },
                stock: {
                  type: "object",
                  properties: {
                    _id: { type: "string" },
                    donationId: { type: "string" },
                    product: { type: "string" },
                    quantityReceived: { type: "number" },
                    quantityAvailable: { type: "number" },
                    expirationDate: {
                      type: "string",
                      format: "date-time"
                    }
                  }
                }
              }
            }
          }
        }
      },
      400: { description: "ID, cantidad o vencimiento inválido" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Donación no encontrada" },
      409: { description: "Donación ya aceptada o incorporada" }
    }
  }
},

//--------------------------------------------

"/api/deliveries": {

  // Obtener todas las entregas
  get: {
    tags: ["Deliveries"],
    summary: "Consultar todas las entregas",
    description:
      "Disponible para administradores y colaboradores.",
    security: [{ bearerAuth: [] }],

    responses: {
      200: {
        description: "Listado de entregas",
        content: {
          "application/json": {
            schema: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  _id: { type: "string" },
                  organizationId: { type: "string" },
                  stockId: { type: "string" },
                  quantity: { type: "number" },
                  deliveredAt: {
                    type: "string",
                    format: "date-time"
                  }
                }
              }
            }
          }
        }
      },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" }
    }
  },

  // Registrar una entrega
  post: {
    tags: ["Deliveries"],
    summary: "Registrar una entrega de alimentos",
    description:
      "Solo administradores. Registra la entrega y descuenta el stock mediante una transacción MongoDB.",
    security: [{ bearerAuth: [] }],

    requestBody: {
      required: true,
      content: {
        "application/json": {
          schema: {
            type: "object",
            required: [
              "organizationId",
              "stockId",
              "quantity"
            ],
            properties: {
              organizationId: {
                type: "string",
                description:
                  "ID de la organización beneficiaria",
                example: "6b10998fd5f8072cef99f1a3"
              },
              stockId: {
                type: "string",
                description:
                  "ID del lote del inventario",
                example: "6b109b807d7bccd3185b830f"
              },
              quantity: {
                type: "number",
                exclusiveMinimum: 0,
                description: "Cantidad de alimentos entregados",
                example: 20
              }
            }
          }
        }
      }
    },

    responses: {
      201: {
        description: "Entrega registrada correctamente",
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                message: {
                  type: "string",
                  example: "Entrega registrada correctamente"
                },
                delivery: {
                  type: "object",
                  properties: {
                    _id: { type: "string" },
                    organizationId: { type: "string" },
                    stockId: { type: "string" },
                    quantity: { type: "number" },
                    deliveredAt: {
                      type: "string",
                      format: "date-time"
                    }
                  }
                }
              }
            }
          }
        }
      },
      400: { description: "Datos de entrega inválidos" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: {
        description: "Organización o lote no encontrado"
      },
      409: {
        description:
          "Stock insuficiente, alimento vencido u organización inactiva"
      },
      500: {
        description: "Error interno al registrar la entrega"
      }
    }
  }
},

"/api/deliveries/{id}": {

  get: {
    tags: ["Deliveries"],
    summary: "Buscar una entrega por ID",
    description:
      "Disponible para administradores y colaboradores.",
    security: [{ bearerAuth: [] }],

    parameters: [
      {
        name: "id",
        in: "path",
        required: true,
        description: "ID de la entrega en MongoDB",
        schema: {
          type: "string"
        }
      }
    ],

    responses: {
      200: { description: "Entrega encontrada" },
      400: { description: "ID de entrega inválido" },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Entrega no encontrada" }
    }
  }
},

"/api/deliveries/organization/{organizationId}": {

  get: {
    tags: ["Deliveries"],
    summary: "Consultar entregas de una organización",
    description:
      "Obtiene el historial de entregas realizadas a una organización.",
    security: [{ bearerAuth: [] }],

    parameters: [
      {
        name: "organizationId",
        in: "path",
        required: true,
        description:
          "ID de la organización beneficiaria",
        schema: {
          type: "string"
        }
      }
    ],

    responses: {
      200: {
        description: "Historial de entregas de la organización"
      },
      400: {
        description: "ID de organización inválido"
      },
      401: { description: "No autenticado" },
      403: { description: "Permisos insuficientes" },
      404: { description: "Organización no encontrada" }
    }
  }
}




  }
};

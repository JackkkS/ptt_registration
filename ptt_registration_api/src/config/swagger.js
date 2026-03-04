const swaggerJsdoc = require("swagger-jsdoc");

const PORT = process.env.PORT || 5000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "PTT Registration API",
      version: "1.0.0",
      description: "API documentation for PTT Registration Service",
    },
    servers: [{ url: BASE_URL }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        Registration: {
          type: "object",
          properties: {
            _id: { type: "string" },
            first_name: { type: "string" },
            last_name: { type: "string" },
            phone: { type: "string" },
            status: { type: "string", enum: ["active", "deleted"] },
            created_date: { type: "string", format: "date-time" },
            modified_date: { type: "string", format: "date-time" },
          },
        },
        SuccessResponse: {
          type: "object",
          properties: {
            status: { type: "string", example: "success" },
            message: { type: "string" },
            data: { type: "object" },
            code: { type: "integer", example: 200 },
          },
        },
        ErrorResponse: {
          type: "object",
          properties: {
            status: { type: "string", example: "fail" },
            message: { type: "string", example: "Bad Request" },
            data: { type: "object" },
            code: { type: "integer", example: 400 },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;

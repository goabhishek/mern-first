// swagger.js
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = { 
  definition: {
    openapi: "3.0.0", // OpenAPI version
    info: {
      title: "My Express API", // API Title
      version: "1.0.0",       // Version
      description: "API documentation with Swagger",
    },
    servers: [
      {
        url: "http://localhost:5000", // Your server URL
      },
    ],
  },
  apis: ["./routes/*.js"], // Path to your API routes with Swagger comments
};

const swaggerSpec = swaggerJsdoc(options);

function swaggerDocs(app, port) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log(`Swagger Docs available at http://localhost:${port}/api-docs`);
}

module.exports = swaggerDocs;

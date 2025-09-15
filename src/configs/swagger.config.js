const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const swaggerSep = swaggerJsDoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "p2p Store",
      description: "p2p store api routes",
      version: "1.0.0",
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: [process.cwd() + "/src/modules/**/*.swagger.js"],
});

const setupSwagger = (app) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSep));
};

module.exports = setupSwagger;

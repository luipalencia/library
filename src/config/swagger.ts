import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { Express } from 'express';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'LV Library',
      version: '1.0.0',
      description: 'Luimar Villegas - library',
    },
    servers: [
      {
        url: 'http://localhost:9000/api',
      },
    ],
  },
  apis: ['./src/routes/*.ts', './src/dtos/*.ts'],
};

const swaggerSpec = swaggerJsdoc(options);

export function setupSwagger(app: Express) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

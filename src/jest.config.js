module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.ts'],
  setupFiles: ['dotenv/config'], // Esto carga .env automáticamente
  testTimeout: 30000 // Aumenta timeout por si la conexión tarda
};
// src/jest.config.cjs
module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.mjs'],
  collectCoverageFrom: ['*.mjs', 'routes/**/*.mjs', 'todo/**/*.mjs'],
};

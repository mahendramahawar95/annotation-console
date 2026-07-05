import nextJest from "next/jest";

const createJestConfig = nextJest({
  dir: "./",
});

const customJestConfig = {
  testEnvironment: "jest-environment-jsdom",

  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",

    "^@repo/api$": "<rootDir>/../../packages/api/src/index.ts",

    "^@repo/store$": "<rootDir>/../../packages/store/src/index.ts",

    "^@repo/types$": "<rootDir>/../../packages/types/src/index.ts",

    "^@repo/ui$": "<rootDir>/../../packages/ui/src/index.ts",

    "\\.(css|scss)$": "identity-obj-proxy",
  },
};

module.exports = createJestConfig(customJestConfig);

import nextJest from "next/jest";
import type { Config } from "jest";

const createJestConfig = nextJest({
  dir: "./",
});

const config: Config = {
  testEnvironment: "jsdom",

  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",

    "^@repo/api(.*)$": "<rootDir>/../../packages/api/src$1",

    "^@repo/store(.*)$": "<rootDir>/../../packages/store/src$1",

    "^@repo/types(.*)$": "<rootDir>/../../packages/types/src$1",

    "^@repo/ui(.*)$": "<rootDir>/../../packages/ui/src$1",
  },
};

export default createJestConfig(config);

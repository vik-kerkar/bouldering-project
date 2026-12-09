// SDK 58 no longer hoists expo-modules-core, but jest-expo's setup imports it.
const expoModulesCore = require
  .resolve("expo-modules-core/package.json", {
    paths: [require.resolve("expo/package.json")],
  })
  .replace(/[\\/]package\.json$/, "");

const config = {
  preset: "jest-expo",
  setupFiles: [],
  setupFilesAfterEnv: ["<rootDir>/test/jest.setup.ts"],
  testEnvironment: "node",
  transformIgnorePatterns: [
    "node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg|msw)",
  ],
  moduleNameMapper: {
    "\\.svg$": "<rootDir>/test/__mocks__/svgMock.js",
    "^expo-modules-core$": expoModulesCore,
    "^expo-modules-core/(.*)$": `${expoModulesCore}/$1`,
  },
};

module.exports = config;

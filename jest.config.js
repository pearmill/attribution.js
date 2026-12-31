// https://jestjs.io/docs/29.x/configuration

module.exports = {
  // Automatically clear mock calls and instances between every test
  clearMocks: true,

  coverageDirectory: "coverage",

  // Needs jest 29: the tests replace window.location via `delete`, which the
  // newer jsdom that ships with jest 30 doesn't allow.
  testEnvironment: "jsdom",
};

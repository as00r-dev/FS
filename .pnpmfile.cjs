module.exports = {
  hooks: {
    readPackage(package_json) {
      if (package_json.name === "@repo/eslint-config") {
        package_json.dependencies = {
          ...(package_json.dependencies || {}),
          "eslint": "*",
          "eslint-config-next": "*",
          "eslint-config-prettier": "*",
          "eslint-plugin-only-warn": "*",
          "eslint-plugin-turbo": "*",
        };
      }
      return package_json;
    },
  },
};

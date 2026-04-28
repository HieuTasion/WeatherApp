module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      ["babel-preset-expo", { jsxImportSource: "nativewind" }],
      "nativewind/babel",
    ],
    plugins: [
      // Xóa dòng 'react-native-worklets/plugin' nếu có
      "react-native-reanimated/plugin", 
    ],
  };
};
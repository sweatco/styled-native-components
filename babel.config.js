const pluginOptions = { imports: ['../styled'] }

module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [['./babel-plugin', pluginOptions]],
  overrides: [
    {
      test: /testID\.test\.tsx$/,
      plugins: [['./babel-plugin', { ...pluginOptions, testIDs: ['View'] }]],
    },
  ],
}

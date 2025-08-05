const webpack = require('webpack');

module.exports = function override(config, env) {
  config.plugins.push(
  new webpack.IgnorePlugin({
    resourceRegExp: /geant4_wasm\.wasm$/,
  })
);

  return config;
};
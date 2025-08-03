const webpack = require('webpack');

module.exports = function override(config, env) {
  // Enable WebAssembly
  config.experiments = {
    ...config.experiments,
    asyncWebAssembly: true,
  };

  config.plugins.push(
  new webpack.IgnorePlugin({
    resourceRegExp: /geant4_wasm\.wasm$/,
  })
);

  config.module.rules.push({
     test: /\.worker\.js$/,
    use: { loader: 'worker-loader' }, // if using worker-loader
  });

  // Fix Node.js modules
  config.resolve.fallback = {
    ...config.resolve.fallback,
    module: false,
    fs: false,
  };

  return config;
};
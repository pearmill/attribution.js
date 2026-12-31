const TerserPlugin = require('terser-webpack-plugin');
const path = require('path');
const libraryName = 'attribution';

module.exports = {
  mode: 'production',
  // The bundle is pasted into arbitrary pages, so webpack's own runtime has to
  // be ES5 too. Library code is handled by the targets in .babelrc.
  target: ['web', 'es5'],
  entry: `./${libraryName}.js`,
  output: {
    path: path.resolve(__dirname),
    filename: `${libraryName}.min.js`
  },
  module: {
    rules: [
      {
        loader: 'babel-loader',
        test: /\.js$/,
        exclude: /node_modules/
      }
    ]
  },
  optimization: {
    minimizer: [
      new TerserPlugin({
        extractComments: false,
        terserOptions: {
          format: {
            comments: false
          }
        }
      })
    ]
  }
};

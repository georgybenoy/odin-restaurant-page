const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = (env, argv) => {
  const isProd = argv.mode === 'production';

  return {
    mode: isProd ? 'production' : 'development',
    entry: './src/index.js',
    output: {
      filename: isProd ? 'main.[contenthash].js' : 'main.js',
      path: path.resolve(__dirname, 'dist'),
      assetModuleFilename: 'assets/[name].[hash][ext][query]',
      publicPath: '',
      clean: true,
    },
    devtool: isProd ? 'source-map' : 'eval-source-map',
    devServer: {
      static: './dist',
      open: false,
      hot: true,
      port: 8080,
      watchFiles: ['src/**/*'],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: './src/index.html',
        title: 'Alder — Wood-Fired Coastal Kitchen',
      }),
    ],
    module: {
      rules: [
        {
          test: /\.css$/i,
          use: ['style-loader', 'css-loader'],
        },
        {
          test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
          type: 'asset/resource',
        },
        {
          test: /\.(woff|woff2|eot|ttf|otf)$/i,
          type: 'asset/resource',
        },
      ],
    },
  };
};

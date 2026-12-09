const path = require('path');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = (env, argv) => {
  const isProd = argv.mode === 'production';

  return {
    entry: './src/havoc.ts',
    mode: argv.mode,
    devtool: isProd ? 'source-map' : 'eval-source-map',
    output: {
      path: path.resolve(__dirname, 'build'),
      filename: 'havoc.js',
      publicPath: 'auto',
    },
    resolve: {
      extensions: ['.ts', '.js'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },
    module: {
      rules: [
        {
          test: /\.ts$/,
          loader: 'ts-loader',
          exclude: /node_modules/,
        },
      ],
    },
    plugins: [
      new CopyPlugin({
        patterns: [{ from: 'public' }],
      }),
    ],
    devServer: {
      static: [
        { directory: path.resolve(__dirname, 'public') },
        { directory: path.resolve(__dirname, 'build') },
      ],
      open: true,
      port: 8080,
      hot: false,
      liveReload: true,
    },
  };
};

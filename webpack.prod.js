import { merge } from 'webpack-merge';
import common from './webpack.common.js';
import path from 'path';
import ImageMinimizerPlugin from 'image-minimizer-webpack-plugin';

export default merge(common, {
  mode: 'production',

  devtool: false,

  output: {
    path: path.resolve(process.cwd(), 'dist'),
    filename: '[name].[contenthash].js',
    clean: true,
    publicPath: '/',
  },

  optimization: {
    splitChunks: {
      chunks: 'all',
    },
    minimizer: [
      '...',
      new ImageMinimizerPlugin({
        minimizer: {
          implementation: ImageMinimizerPlugin.imageminMinify,
          options: {
            plugins: [
              ['mozjpeg', { quality: 75, progressive: true }],
              ['pngquant', { quality: [0.4, 0.7] }],
              ['gifsicle', { interlaced: true }],
            ],
          },
        },
      }),
    ],
  },
});
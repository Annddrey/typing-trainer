import { merge } from 'webpack-merge';
import common from './webpack.common.js';
import path from 'path';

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
  },
});
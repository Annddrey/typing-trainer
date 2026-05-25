import { merge } from 'webpack-merge';
import common from './webpack.common.js';
import path from 'path';

export default merge(common, {
  mode: 'development',

  devtool: 'eval-source-map',

  devServer: {
    static: {
      directory: path.join(process.cwd(), 'public'),
    },
    historyApiFallback: true,
    hot: true,
    port: 3000,

    proxy: [
      {
        context: ['/api'],
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      }
    ],
  },
});
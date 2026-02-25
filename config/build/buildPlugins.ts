import htmlWebpackPlugin from "html-webpack-plugin";
import path from "path";
import webpack from "webpack";
import {buildOptions} from "./config";
import MiniCssExtractPlugin from "mini-css-extract-plugin";

export const buildPlugins = (options: buildOptions): webpack.WebpackPluginInstance[] => {
    return [
        new htmlWebpackPlugin({
            template: options.path.html,
        }),
        new webpack.ProgressPlugin(),
        new MiniCssExtractPlugin({
            filename: 'css/[name].[contenthash:8].css',
            chunkFilename: 'css/[name].[contenthash:8].css',
        })
    ]
}
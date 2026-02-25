import webpack from "webpack";
import {buildPlugins} from "./buildPlugins";
import {buildLoaders} from "./buildLoaders";
import {buildResolvers} from "./buildResolvers";
import {buildOptions} from "./config";
import {buildDevServer} from "./buildDevServer";

export const buildConfig = (options: buildOptions): webpack.Configuration => {

    const {entry, output} = options.path;

    return {
        mode: options.mode,
        entry: entry,
        output: {
            path: output,
            filename: "[name].[contenthash].js",
            clean: true,
        },
        plugins: buildPlugins(options),
        module: {
            rules: buildLoaders(options)
        },
        resolve: buildResolvers(),
        devtool: options.isDev ? 'inline-source-map': undefined,
        devServer: options.isDev ? buildDevServer(options): undefined,
    }
}
import {buildOptions} from "./config";
import {type Configuration} from 'webpack-dev-server'

export const buildDevServer = (options: buildOptions) : Configuration => {
    return {
        port: options.port,
        open: true,
        historyApiFallback: true,
    }
}
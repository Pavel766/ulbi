import path from 'path'
import webpack from "webpack";
import {buildConfig} from "./config/build/buildConfig";
import {buildEnv} from "./config/build/config";

export default (env: buildEnv) => {
    const mode = env.mode || 'development';
    const isDev = mode === 'development';
    const PORT = env.port || 3000
    const config : webpack.Configuration = buildConfig({
    mode,
    path: {
        entry: path.resolve(__dirname, "src", "index.tsx"),
        output: path.resolve(__dirname, "dist"),
        html: path.resolve(__dirname, "public", "index.html"),
    },
    isDev,
    port: PORT,
})
    return config
}
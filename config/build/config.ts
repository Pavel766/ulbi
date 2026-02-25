export type modeType = 'development' | 'production'

export interface pathTypes {
    entry: string;
    output: string;
    html: string;
}

export interface buildEnv {
    port: number;
    mode: modeType;
}

export interface buildOptions {
    mode: modeType;
    path: pathTypes;
    isDev: boolean;
    port: number;
}
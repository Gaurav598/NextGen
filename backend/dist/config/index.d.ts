interface Config {
    port: number;
    mongoUri: string;
    jwtSecret: string;
    jwtExpiration: string;
    corsOrigin: string;
    openaiApiKey?: string;
    nodeEnv: string;
}
declare const config: Config;
export default config;
//# sourceMappingURL=index.d.ts.map
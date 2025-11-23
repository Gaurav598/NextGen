"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const config_1 = __importDefault(require("./config"));
const mongo_1 = require("./utils/mongo");
const errorHandler_1 = require("./middleware/errorHandler");
const auth_1 = __importDefault(require("./routes/auth"));
const profile_1 = __importDefault(require("./routes/profile"));
const data_1 = __importDefault(require("./routes/data"));
const chat_1 = __importDefault(require("./routes/chat"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
    origin: config_1.default.corsOrigin,
    credentials: true,
}));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.get('/', (req, res) => {
    res.json({
        message: 'NextGen Minds API',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            profile: '/api/profile',
            data: '/api',
            chat: '/chat',
        },
    });
});
app.use('/api/auth', auth_1.default);
app.use('/api/profile', profile_1.default);
app.use('/api', data_1.default);
app.use('/chat', chat_1.default);
app.use(errorHandler_1.errorHandler);
const startServer = async () => {
    try {
        await (0, mongo_1.connectDB)();
        app.listen(config_1.default.port, () => {
            console.log(`
╔══════════════════════════════════════════════╗
║   NextGen Minds Backend API                  ║
║   Server running on port ${config_1.default.port}              ║
║   Environment: ${config_1.default.nodeEnv.padEnd(27)} ║
║   CORS enabled for: ${config_1.default.corsOrigin.padEnd(18)} ║
╚══════════════════════════════════════════════╝
      `);
        });
    }
    catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};
startServer();
//# sourceMappingURL=server.js.map
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongo_1 = require("../utils/mongo");
const Career_1 = __importDefault(require("../models/Career"));
const Scholarship_1 = __importDefault(require("../models/Scholarship"));
const College_1 = __importDefault(require("../models/College"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
const seedDatabase = async () => {
    try {
        await (0, mongo_1.connectDB)();
        console.log('Starting database seed...');
        const dataDir = path.join(__dirname, '../../data');
        const careersPath = path.join(dataDir, 'careers.json');
        if (fs.existsSync(careersPath)) {
            const careersData = JSON.parse(fs.readFileSync(careersPath, 'utf-8'));
            await Career_1.default.deleteMany({});
            await Career_1.default.insertMany(careersData);
            console.log(`✓ Seeded ${careersData.length} careers`);
        }
        else {
            console.log('⚠ careers.json not found. Skipping careers seed.');
        }
        const scholarshipsPath = path.join(dataDir, 'scholarships.json');
        if (fs.existsSync(scholarshipsPath)) {
            const scholarshipsData = JSON.parse(fs.readFileSync(scholarshipsPath, 'utf-8'));
            await Scholarship_1.default.deleteMany({});
            await Scholarship_1.default.insertMany(scholarshipsData);
            console.log(`✓ Seeded ${scholarshipsData.length} scholarships`);
        }
        else {
            console.log('⚠ scholarships.json not found. Skipping scholarships seed.');
        }
        const collegesPath = path.join(dataDir, 'colleges.json');
        if (fs.existsSync(collegesPath)) {
            const collegesData = JSON.parse(fs.readFileSync(collegesPath, 'utf-8'));
            await College_1.default.deleteMany({});
            await College_1.default.insertMany(collegesData);
            console.log(`✓ Seeded ${collegesData.length} colleges`);
        }
        else {
            console.log('⚠ colleges.json not found. Skipping colleges seed.');
        }
        console.log('Database seed completed successfully!');
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
    finally {
        await (0, mongo_1.disconnectDB)();
    }
};
seedDatabase();
//# sourceMappingURL=seed.js.map
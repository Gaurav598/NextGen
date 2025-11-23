"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getColleges = exports.getScholarships = exports.getCareerById = exports.getCareers = void 0;
const Career_1 = __importDefault(require("../models/Career"));
const Scholarship_1 = __importDefault(require("../models/Scholarship"));
const College_1 = __importDefault(require("../models/College"));
const getCareers = async (req, res) => {
    try {
        const { skills, interests } = req.query;
        let query = {};
        if (skills && typeof skills === 'string') {
            const skillsArray = skills.split(',').map((s) => s.trim());
            query.skills = { $in: skillsArray };
        }
        if (interests && typeof interests === 'string') {
            const interestsArray = interests.split(',').map((i) => i.trim());
            query.$or = [
                { title: { $regex: interestsArray.join('|'), $options: 'i' } },
                { description: { $regex: interestsArray.join('|'), $options: 'i' } },
            ];
        }
        const careers = await Career_1.default.find(query).sort({ title: 1 });
        res.status(200).json({
            count: careers.length,
            data: careers,
        });
    }
    catch (error) {
        console.error('Get careers error:', error);
        res.status(500).json({ message: 'Error fetching careers', error: error.message });
    }
};
exports.getCareers = getCareers;
const getCareerById = async (req, res) => {
    try {
        const { id } = req.params;
        const career = await Career_1.default.findOne({ id });
        if (!career) {
            res.status(404).json({ message: 'Career not found' });
            return;
        }
        res.status(200).json(career);
    }
    catch (error) {
        console.error('Get career by id error:', error);
        res.status(500).json({ message: 'Error fetching career', error: error.message });
    }
};
exports.getCareerById = getCareerById;
const getScholarships = async (req, res) => {
    try {
        const scholarships = await Scholarship_1.default.find()
            .sort({ deadline: 1 })
            .limit(100);
        res.status(200).json({
            count: scholarships.length,
            data: scholarships,
        });
    }
    catch (error) {
        console.error('Get scholarships error:', error);
        res.status(500).json({ message: 'Error fetching scholarships', error: error.message });
    }
};
exports.getScholarships = getScholarships;
const getColleges = async (req, res) => {
    try {
        const { location, program } = req.query;
        let query = {};
        if (location && typeof location === 'string') {
            query.location = { $regex: location, $options: 'i' };
        }
        if (program && typeof program === 'string') {
            query.programs = { $regex: program, $options: 'i' };
        }
        const colleges = await College_1.default.find(query).sort({ name: 1 });
        res.status(200).json({
            count: colleges.length,
            data: colleges,
        });
    }
    catch (error) {
        console.error('Get colleges error:', error);
        res.status(500).json({ message: 'Error fetching colleges', error: error.message });
    }
};
exports.getColleges = getColleges;
//# sourceMappingURL=dataController.js.map
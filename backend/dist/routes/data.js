"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const dataController_1 = require("../controllers/dataController");
const router = (0, express_1.Router)();
router.get('/careers', dataController_1.getCareers);
router.get('/careers/:id', dataController_1.getCareerById);
router.get('/scholarships', dataController_1.getScholarships);
router.get('/colleges', dataController_1.getColleges);
exports.default = router;
//# sourceMappingURL=data.js.map
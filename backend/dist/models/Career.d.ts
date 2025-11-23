import mongoose, { Document } from 'mongoose';
export interface ICareer extends Document {
    id: string;
    title: string;
    description: string;
    requirements: string[];
    skills: string[];
    salary: {
        min: number;
        max: number;
    };
    growth: string;
    roadmap: string[];
    createdAt: Date;
    updatedAt: Date;
}
declare const _default: mongoose.Model<ICareer, {}, {}, {}, mongoose.Document<unknown, {}, ICareer, {}, {}> & ICareer & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=Career.d.ts.map
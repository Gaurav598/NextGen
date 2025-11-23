import mongoose, { Document } from 'mongoose';
export interface IScholarship extends Document {
    title: string;
    description: string;
    amount: number;
    eligibility: string;
    deadline: Date;
    createdAt: Date;
    updatedAt: Date;
}
declare const _default: mongoose.Model<IScholarship, {}, {}, {}, mongoose.Document<unknown, {}, IScholarship, {}, {}> & IScholarship & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=Scholarship.d.ts.map
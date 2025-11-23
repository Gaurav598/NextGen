import mongoose, { Document } from 'mongoose';
export interface ICollege extends Document {
    name: string;
    location: string;
    programs: string[];
    admissionRequirements: string[];
    createdAt: Date;
    updatedAt: Date;
}
declare const _default: mongoose.Model<ICollege, {}, {}, {}, mongoose.Document<unknown, {}, ICollege, {}, {}> & ICollege & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=College.d.ts.map
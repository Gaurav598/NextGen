import mongoose, { Document } from 'mongoose';
export interface IUserProfile {
    name: string;
    age?: number;
    education?: string;
    interests: string[];
    skills: string[];
    experience?: string;
    goals: string[];
    location?: string;
}
export interface IUser extends Document {
    email: string;
    password: string;
    profile: IUserProfile;
    createdAt: Date;
    updatedAt: Date;
}
declare const _default: mongoose.Model<IUser, {}, {}, {}, mongoose.Document<unknown, {}, IUser, {}, {}> & IUser & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, any>;
export default _default;
//# sourceMappingURL=User.d.ts.map
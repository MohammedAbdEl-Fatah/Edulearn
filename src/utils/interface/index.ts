import { Types } from "mongoose";
import { CourseStatus, RoleUSER, TypeAssenment } from "../enum";

export interface IUser {
    readonly id: Types.ObjectId;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: RoleUSER;
    dob: Date;
    phone: string;
    isVerified: boolean;
    otp: string;
    otpExpires: Date;
    about?: string;
    createdAt: Date;
    updatedAt: Date;
    subjectCourse?: string[];
}
export interface IEnrollment {
    readonly id: Types.ObjectId;
    studentId: Types.ObjectId;
    courseId: Types.ObjectId;
    completedLessons: Types.ObjectId[];
    progress: number;
    isCompleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface IToken {
    readonly id: Types.ObjectId;
    userId: Types.ObjectId;
    role: RoleUSER;
    token: string;
    expires: Date;
    isRevoked: boolean;
}
export interface ICourseThumbnail {
    url: string;
    publicId: string;
}

export interface ICourse {
    readonly id: Types.ObjectId;
    instructorId: Types.ObjectId;
    title: string;
    description: string;
    thumbnail: ICourseThumbnail;
    //price and discount
    price: number;
    discount: number;
    totalPrice: number;
    discountStartDate?: Date | undefined;
    discountEndDate?: Date | undefined;
    status: CourseStatus;
    sessions: ISession[];
    // duration: number;
    category: string;
    reviews: IReview[];
    createdAt: Date;
    updatedAt: Date;
}
export interface IReview {
    readonly id: Types.ObjectId;
    userId: Types.ObjectId;
    courseId: Types.ObjectId;
    rating: number;
    comment: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface ISession {
    readonly id: Types.ObjectId;
    courseId: Types.ObjectId;
    instructorId: Types.ObjectId;
    title: string;
    videos: IVideo[];
    pdfs: IFile[];
    createdAt: Date;
    updatedAt: Date;
}

export interface IVideo {
    readonly id?: Types.ObjectId;
    sessionId: Types.ObjectId;
    title: string;
    url: string;
    order: number;
    publicId: string;
    resourceType: string;
    format: string;
    size: string;
    duration: number;
    instructorId: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

export interface IFile {
    readonly id: Types.ObjectId;
    sessionId: Types.ObjectId;
    userId: Types.ObjectId;
    presentId?: Types.ObjectId | undefined;
    title: string;
    url: string;
    publicId: string;
    resourceType: string;
    order: number;
    typeAssenment: TypeAssenment;
    grade?: number | undefined;
    feedback?: string | undefined;
    createdAt: Date;
    updatedAt: Date;
}

import { Schema } from "mongoose";
import { ICourse } from "../../utils/interface";
import { ConstentModel } from "../constent";
import { CourseStatus } from "../../utils/enum";

export const courseSchema = new Schema<ICourse>({
    instructorId: { type: Schema.Types.ObjectId, required: true, ref: ConstentModel.USER },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    thumbnail: {
        url: { type: String, required: true },
        publicId: { type: String, required: true },
    },
    price: { type: Number, required: true },
    discount: { type: Number, required: true, default: 0 },
    totalPrice: { type: Number, required: true },
    discountStartDate: { type: Date, required: false },
    discountEndDate: { type: Date, required: false },
    status: { type: String, enum: Object.values(CourseStatus), required: true, default: CourseStatus.DRAFT },
    category: { type: String, required: true, trim: true },
    reviews: [{ type: Schema.Types.ObjectId, ref: ConstentModel.REVIEW }],
    sessions: [{ type: Schema.Types.ObjectId, ref: ConstentModel.SESSION }],

}, {
    timestamps: true,
    versionKey: false,
});
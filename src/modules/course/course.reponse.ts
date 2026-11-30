import { ICourse } from "../../utils/interface";
import { CourseStatus } from "../../utils/enum";
import { calculateTotalPrice } from "./course.factory";

export interface TeacherCourseSummaryInput {
    course: ICourse;
    countStudent: number;
    countLesson: number;
}

class CourseResponse {
    //repsonse of create course
    public createCourseResponse(data: ICourse) {
        return {
            success: true,
            message: "Course created successfully",
            data,
        };
    }
    public editCourseResponse(data: ICourse) {
        return {
            success: true,
            message: "Course updated successfully",
            data,
        };
    }

    public deleteCourseResponse(data: ICourse) {
        return {
            success: true,
            message: "Course deleted successfully",
            data,
        };
    }
    public getCourseResponse(data: Partial<ICourse>, _id: string) {
        const price = Number(data.price) || 0;
        const discount = Number(data.discount) || 0;
        const totalPrice = calculateTotalPrice(price, discount, data.discountStartDate, data.discountEndDate);

        return {
            success: true,
            message: "Course fetched successfully",
            data: {
                _id,
                title: data.title,
                description: data.description,
                price: data.price,
                discount: data.discount,
                totalPrice: totalPrice,
                discountStartDate: data.discountStartDate,
                discountEndDate: data.discountEndDate,
                statusCourse: data.status || CourseStatus.DRAFT,
                category: data.category,
                instructorId: data.instructorId,
                thumbnail: data.thumbnail,
                reviews: data.reviews,
                sessions: data.sessions,
            },
        };
    }
    public getAllCourseResponse(data: ICourse[]) {
        const formattedData = data.map((course) => {
            const courseObj = (course as any).toObject ? (course as any).toObject() : { ...course };
            courseObj.totalPrice = calculateTotalPrice(
                course.price,
                course.discount,
                course.discountStartDate,
                course.discountEndDate
            );
            return courseObj;
        });

        return {
            success: true,
            message: "Courses fetched successfully",
            data: formattedData,
        };
    }

    public getMyCoursesResponse(items: TeacherCourseSummaryInput[]) {
        const formattedData = items.map(({ course, countStudent, countLesson }) => {
            const totalPrice = calculateTotalPrice(
                course.price,
                course.discount,
                course.discountStartDate,
                course.discountEndDate
            );

            return {
                id: (course as any)._id || course.id,
                title: course.title,
                statusCourse: course.status || CourseStatus.DRAFT,
                price: course.price,
                totalPrice,
                countStudent,
                countLesson,
                thumbnail: course.thumbnail,
            };
        });

        return {
            success: true,
            message: "Courses fetched successfully",
            data: formattedData,
        };
    }

    public changeStatusResponse(id: string, status: CourseStatus) {
        return {
            success: true,
            message: `Course status updated to ${status} successfully`,
            data: {
                id,
                statusCourse: status,
            },
        };
    }
}
export default CourseResponse;
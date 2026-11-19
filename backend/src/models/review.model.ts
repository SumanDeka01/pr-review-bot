import mongoose, { Schema, InferSchemaType } from "mongoose";

export const REVIEW_STATUSES = [
    "queued",
    "processing",
    "completed",
    "failed",
    "cancelled"
] as const;

const reviewSchema = new Schema(
    {
        repository: {
            type: Schema.Types.ObjectId,
            ref: "Repository",
            required: true
        },

        pullRequestNumber: {
            type: Number,
            required: true
        },

        title: {
            type: String,
            required: true
        },

        url: {
            type: String,
            required: true
        },

        headSha: {
            type: String,
            required: true
        },

        baseSha: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: REVIEW_STATUSES,
            default: "queued"
        },

        summary: {
            type: String,
            default: ""
        },

        startedAt: {
            type: Date,
            default: null
        },

        completedAt: {
            type: Date,
            default: null
        },

        durationMs: {
            type: Number,
            default: null
        }
    },
    {
        timestamps: true
    }
);


reviewSchema.index(
    {
        repository: 1,
        pullRequestNumber: 1,
        headSha: 1
    },
    {
        unique: true
    }
);

export type Review = InferSchemaType<typeof reviewSchema>;

const ReviewModel = mongoose.model("Review", reviewSchema);

export default ReviewModel;
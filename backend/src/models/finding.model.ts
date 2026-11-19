import mongoose, { Schema, InferSchemaType } from "mongoose";

export const FINDING_SEVERITIES = [
    "critical",
    "high",
    "medium",
    "low",
    "info"
] as const;

export const FINDING_CATEGORIES = [
    "bug",
    "security",
    "performance",
    "maintainability",
    "style"
] as const;

export const FINDING_STATUSES = [
    "open",
    "accepted",
    "rejected",
    "fixed"
] as const;

const findingSchema = new Schema(
    {
        review: {
            type: Schema.Types.ObjectId,
            ref: "Review",
            required: true
        },

        filePath: {
            type: String,
            required: true
        },

        line: {
            type: Number,
            required: true,
            min: 1
        },

        endLine: {
            type: Number,
            default: null
        },

        severity: {
            type: String,
            enum: FINDING_SEVERITIES,
            required: true
        },

        category: {
            type: String,
            enum: FINDING_CATEGORIES,
            required: true
        },

        title: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        suggestion: {
            type: String,
            default: ""
        },

        confidence: {
            type: Number,
            min: 0,
            max: 1,
            default: null
        },

        status: {
            type: String,
            enum: FINDING_STATUSES,
            default: "open"
        }
    },
    {
        timestamps: true
    }
);

findingSchema.index({
    review: 1,
    filePath: 1,
    line: 1
});

export type Finding = InferSchemaType<typeof findingSchema>;

const FindingModel = mongoose.model("Finding", findingSchema);

export default FindingModel;
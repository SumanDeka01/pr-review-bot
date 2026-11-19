import mongoose, { Schema, InferSchemaType } from "mongoose";

const repositorySchema = new Schema(
    {
        githubRepoId: {
            type: Number,
            required: true,
            unique: true
        },

        owner: {
            type: String,
            required: true,
            trim: true
        },

        name: {
            type: String,
            required: true,
            trim: true
        },

        fullName: {
            type: String,
            required: true,
            trim: true
        },

        defaultBranch: {
            type: String,
            default: "main"
        },

        installationId: {
            type: Number,
            default: null
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

export type Repository = InferSchemaType<typeof repositorySchema>;

const RepositoryModel = mongoose.model(
    "Repository",
    repositorySchema
);

export default RepositoryModel;
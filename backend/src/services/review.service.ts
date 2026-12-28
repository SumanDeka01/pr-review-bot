import mongoose from "mongoose";
import ReviewModel from "../models/review.model";
import RepositoryModel from "../models/reposority.model";


export const createReview = async (input: {
    repository: string;
    pullRequestNumber: number;
    title: string;
    url: string;
    headSha: string;
    baseSha: string;
}) => {


    const repository = await RepositoryModel.findById(input.repository);

    if (!repository) {
        throw new Error("Repository not found");
    }


    const review = await ReviewModel.create(input);

    return review;
};



export const getAllReviews = async () => {

    const reviews = await ReviewModel.find()
        .populate("repository", "owner name fullName")
        .sort({ createdAt: -1 });

    return reviews;
};



export const getReviewById = async (id: string) => {

    if (!mongoose.isValidObjectId(id)) {
        throw new Error("Invalid review ID");
    }

    const review = await ReviewModel.findById(id)
        .populate("repository", "owner name fullName");

    if (!review) {
        throw new Error("Review not found");
    }

    return review;
};



export const getReviewsByRepository = async (repositoryId: string) => {

    if (!mongoose.isValidObjectId(repositoryId)) {
        throw new Error("Invalid repository ID");
    }

    const reviews = await ReviewModel.find({
        repository: repositoryId
    }).sort({ createdAt: -1 });

    return reviews;
};



export const updateReviewStatus = async (
    id: string,
    status: "queued" | "processing" | "completed" | "failed" | "cancelled"
) => {

    if (!mongoose.isValidObjectId(id)) {
        throw new Error("Invalid review ID");
    }

    const updateData: {
        status: typeof status;
        startedAt?: Date;
    } = { status };

    if (status === "processing") {
        updateData.startedAt = new Date();
    }

    const review = await ReviewModel.findByIdAndUpdate(
        id,
        updateData,
        {
            new: true,
            runValidators: true
        }
    );

    if (!review) {
        throw new Error("Review not found");
    }

    return review;
};



export const completeReview = async (
    id: string,
    summary: string
) => {

    if (!mongoose.isValidObjectId(id)) {
        throw new Error("Invalid review ID");
    }

    const existingReview = await ReviewModel.findById(id);

    if (!existingReview) {
        throw new Error("Review not found");
    }

    const completedAt = new Date();

    const durationMs = existingReview.startedAt
        ? completedAt.getTime() - existingReview.startedAt.getTime()
        : 0;

    const review = await ReviewModel.findByIdAndUpdate(
        id,
        {
            status: "completed",
            summary,
            completedAt,
            durationMs
        },
        {
            new: true,
            runValidators: true
        }
    );

    return review;
};
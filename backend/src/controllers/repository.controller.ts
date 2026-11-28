import { Request, Response } from "express";

import {
    createRepository,
    getAllRepositories,
    getRepositoryById,
    updateRepository,
    deactivateRepository
} from "../services/repository.service";

export const createRepositoryController = async (
    req: Request,
    res: Response
) => {
    try {
        const repositoryData = req.body;

        const repository = await createRepository(repositoryData);

        return res.status(201).json({
            success: true,
            message: "Repository created successfully",
            data: repository
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong"
        });
    }
};

export const getRepositoriesController = async (
    req: Request,
    res: Response
) => {
    try {
        const repositories = await getAllRepositories();

        return res.status(200).json({
            success: true,
            message: "Repositories fetched successfully",
            data: repositories
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong"
        });
    }
};

export const getRepositoryController = async (
    req: Request,
    res: Response
) => {
    try {
        const { id } = req.params;

        const repository = await getRepositoryById(id);

        return res.status(200).json({
            success: true,
            message: "Repository fetched successfully",
            data: repository
        });

    } catch (error) {
        return res.status(404).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Repository not found"
        });
    }
};

export const updateRepositoryController = async (
    req: Request,
    res: Response
) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const repository = await updateRepository(id, updateData);

        return res.status(200).json({
            success: true,
            message: "Repository updated successfully",
            data: repository
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong"
        });
    }
};

export const deactivateRepositoryController = async (
    req: Request,
    res: Response
) => {
    try {
        const { id } = req.params;

        const repository = await deactivateRepository(id);

        return res.status(200).json({
            success: true,
            message: "Repository deactivated successfully",
            data: repository
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Something went wrong"
        });
    }
};
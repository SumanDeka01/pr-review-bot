import { Router } from "express";

import {
    createRepositoryController,
    getRepositoryController,
    getRepositoriesController,
    updateRepositoryController,
    deactivateRepositoryController
} 
from "../controllers/repository.controller";

const router = Router();


router.post("/", createRepositoryController);

router.get("/", getRepositoriesController);

router.get("/:id", getRepositoryController);

router.patch("/:id", updateRepositoryController);

router.patch("/:id/deactivate", deactivateRepositoryController);

export default router;
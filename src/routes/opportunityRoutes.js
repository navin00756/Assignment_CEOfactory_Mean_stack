import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";

import validationMiddleware from "../middleware/validationMiddleware.js";

import {

    createOpportunity,

    getAllOpportunities,

    getOpportunityById,

    updateOpportunity,

    deleteOpportunity

} from "../controllers/opportunityController.js";

import {

    createOpportunityValidator,

    updateOpportunityValidator

} from "../validators/opportunityValidator.js";

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    createOpportunityValidator,
    validationMiddleware,
    createOpportunity
);

router.get(
    "/",
    authMiddleware,
    getAllOpportunities
);

router.get(
    "/:id",
    authMiddleware,
    getOpportunityById
);

router.put(
    "/:id",
    authMiddleware,
    updateOpportunityValidator,
    validationMiddleware,
    updateOpportunity
);

router.delete(
    "/:id",
    authMiddleware,
    deleteOpportunity
);

export default router;
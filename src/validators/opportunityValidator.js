import { body } from "express-validator";

export const createOpportunityValidator = [

    body("customerName")
        .notEmpty()
        .withMessage("Customer Name is required"),

    body("requirement")
        .notEmpty()
        .withMessage("Requirement is required"),

    body("estimatedValue")
        .optional()
        .isNumeric()
        .withMessage("Estimated value must be numeric"),

    body("stage")
        .optional()
        .isIn([
            "New",
            "Contacted",
            "Qualified",
            "Proposal Sent",
            "Won",
            "Lost"
        ])
        .withMessage("Invalid stage"),

    body("priority")
        .optional()
        .isIn([
            "Low",
            "Medium",
            "High"
        ])
        .withMessage("Invalid priority")

];

export const updateOpportunityValidator = [

    body("customerName").optional(),

    body("requirement").optional(),

    body("estimatedValue")
        .optional()
        .isNumeric(),

    body("stage")
        .optional()
        .isIn([
            "New",
            "Contacted",
            "Qualified",
            "Proposal Sent",
            "Won",
            "Lost"
        ]),

    body("priority")
        .optional()
        .isIn([
            "Low",
            "Medium",
            "High"
        ]),

    body("notes").optional(),

    body("nextFollowUpDate").optional()

];
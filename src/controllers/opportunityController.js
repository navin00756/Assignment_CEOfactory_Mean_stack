import Opportunity from "../models/Opportunity.js";


// Create Opportunity

export const createOpportunity = async (req, res, next) => {

    try {

        const opportunity = await Opportunity.create({

            owner: req.user.id,

            ...req.body

        });

        res.status(201).json({

            success: true,

            data: opportunity

        });

    }

    catch (error) {

        next(error);

    }

};


// Get All Opportunities

export const getAllOpportunities = async (req, res, next) => {

    try {

        const opportunities = await Opportunity.find()

            .populate("owner", "name email")

            .sort({

                createdAt: -1

            });

        res.status(200).json({

            success: true,

            data: opportunities

        });

    }

    catch (error) {

        next(error);

    }

};


// Get Single Opportunity

export const getOpportunityById = async (req, res, next) => {

    try {

        const opportunity = await Opportunity.findById(

            req.params.id

        ).populate(

            "owner",

            "name email"

        );

        if (!opportunity) {

            return res.status(404).json({

                success: false,

                message: "Opportunity not found"

            });

        }

        res.status(200).json({

            success: true,

            data: opportunity

        });

    }

    catch (error) {

        next(error);

    }

};


// Update Opportunity

export const updateOpportunity = async (req, res, next) => {

    try {

        const opportunity = await Opportunity.findById(

            req.params.id

        );

        if (!opportunity) {

            return res.status(404).json({

                success: false,

                message: "Opportunity not found"

            });

        }

        if (

            opportunity.owner.toString() !==

            req.user.id

        ) {

            return res.status(403).json({

                success: false,

                message: "Forbidden"

            });

        }

        Object.assign(

            opportunity,

            req.body

        );

        await opportunity.save();

        res.status(200).json({

            success: true,

            data: opportunity

        });

    }

    catch (error) {

        next(error);

    }

};


// Delete Opportunity

export const deleteOpportunity = async (req, res, next) => {

    try {

        const opportunity = await Opportunity.findById(

            req.params.id

        );

        if (!opportunity) {

            return res.status(404).json({

                success: false,

                message: "Opportunity not found"

            });

        }

        if (

            opportunity.owner.toString() !==

            req.user.id

        ) {

            return res.status(403).json({

                success: false,

                message: "Forbidden"

            });

        }

        await opportunity.deleteOne();

        res.status(200).json({

            success: true,

            message: "Opportunity deleted"

        });

    }

    catch (error) {

        next(error);

    }

};
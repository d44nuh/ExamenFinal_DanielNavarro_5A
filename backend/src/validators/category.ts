import { body } from "express-validator";


export const validateCategory = [
    body("name").isString().trim().notEmpty({ignore_whitespace: true}).withMessage
    ("Name is required").isLength({min: 1, max: 255}).withMessage("Name must have 1 to 255 characters"),
    body("description").isString().notEmpty({ignore_whitespace: true}).withMessage("Description is required")
]
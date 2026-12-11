import { Router } from "express";
import { categoryController } from "../controllers/categories.controller";
import { validateCategory } from "../validators/category";
import { validate } from "../middlewares/validateData";

export class categoryRoutes{
    static get router (): Router{
        const router = Router();
        const CategoryController = new categoryController();
        router.post('/', validateCategory, validate, CategoryController.createCategory);
        router.get('/', CategoryController.getCategories)
        return router;
    }
}

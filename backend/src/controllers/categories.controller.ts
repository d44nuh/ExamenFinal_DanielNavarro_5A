import type { Request, Response } from "express";
import { Category, Product } from "../models";

export class categoryController{
    public async getCategories(req: Request, res: Response){
        try{
            const categories = await Product.findAll({attributes: ["name", "description"]});
            res.status(201).json(categories);
        }catch(error){
            res.status(500).json({ message: "internal server error" });
        }
    }


    public async createCategory(req: Request, res: Response) {
        try{
            const category = await Category.create(req.body);
            res.status(201).json({message: "Product created succesfuly"});
        }catch(error){
            res.status(500).json({ message: "internal server error" });
        }
    }
}
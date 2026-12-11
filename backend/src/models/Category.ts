import { DataType, DataTypes, Model } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection";

const sequelize = sequelizeConnection.getSequelize();

interface ICategory extends Model{
    id: number,
    name: string,
    description: string
}

const Category = sequelize.define<ICategory>(
    "Category",
    {
        id:{
            type: DataTypes.INTEGER,primaryKey: true, autoIncrement: true
        },
        name:{
            type: DataTypes.STRING(255), allowNull: false, unique: true
        },
        description:{
            type: DataTypes.STRING(255), allowNull: false
        }
    }
);

export default Category;
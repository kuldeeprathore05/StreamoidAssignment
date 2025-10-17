import {Sequelize} from "sequelize";
import path from "path";
import { fileURLToPath } from "url";
import ProductModel from "./product.js";
 
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '..', 'db.sqlite'),
  logging: false
});

export const Product = ProductModel(sequelize);
 

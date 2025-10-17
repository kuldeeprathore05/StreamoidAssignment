import express from "express"
import {listProducts,searchProducts}  from "../controllers/productController.js";

const router = express.Router();


router.get('/', listProducts);
router.get('/search', searchProducts);

export default router
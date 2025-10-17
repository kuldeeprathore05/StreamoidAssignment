import { Product } from "../models/index.js";
import { Op } from "sequelize";
import Sequelize from "sequelize";
export const listProducts = async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
    const offset = (page - 1) * limit;


    const { rows, count } = await Product.findAndCountAll({
      limit,
      offset,
      order: [['createdAt', 'DESC']],
    });

    res.json({
      data: rows,
      pagination: {
        page,
        limit,
        total: count,
        pages: Math.ceil(count / limit),
      },
    });
  } 
  catch (err) {
    next(err);
  }
};
 
export const searchProducts = async (req, res, next) => {
  try {

    const { name, brand, color, minPrice, maxPrice } = req.query;
    const where = {};

    if(name) where.name = Sequelize.where(
      Sequelize.fn('LOWER', Sequelize.fn('REPLACE', Sequelize.col('name'), ' ', '')),
      'LIKE',
      `%${name.toLowerCase().replace(/\s+/g, '')}%`
    );
    if(brand) where.brand = Sequelize.where(
      Sequelize.fn('LOWER', Sequelize.fn('REPLACE', Sequelize.col('brand'), ' ', '')),
      'LIKE',
      `%${brand.toLowerCase().replace(/\s+/g, '')}%`
    );
    if(color) where.color = Sequelize.where(
      Sequelize.fn('LOWER', Sequelize.fn('REPLACE', Sequelize.col('color'), ' ', '')),
      'LIKE',
      `%${color.toLowerCase().replace(/\s+/g, '')}%`
    );

    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price[Op.gte] = Number(minPrice);
      if (maxPrice) where.price[Op.lte] = Number(maxPrice);
    }

    const results = await Product.findAll({ where, order: [['price', 'ASC']] });
    res.json(results);

  } 
  catch (err) {
    next(err);
  }
};
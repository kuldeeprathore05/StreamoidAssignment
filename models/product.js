import { DataTypes } from "sequelize";
export default (sequelize) => {
  const Product = sequelize.define('Product', {
    sku: { type: DataTypes.STRING, allowNull: false, unique: true },
    name: { type: DataTypes.STRING, allowNull: false },
    brand: { type: DataTypes.STRING, allowNull: false },
    color: { type: DataTypes.STRING },
    size: { type: DataTypes.STRING },
    mrp: { type: DataTypes.INTEGER, allowNull: false },
    price: { type: DataTypes.INTEGER, allowNull: false },
    quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
  }, {
    timestamps: true,
    tableName: 'products',
    id:false
  });

  return Product;
};

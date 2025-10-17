import express from "express";
import cors from "cors";
import productRoutes from "./routes/productRoute.js";
import  uploadRoutes  from "./routes/uploadRoute.js";
import { sequelize } from "./models/index.js";

const app = express();
const PORT = process.env.PORT || 8000; 
app.use(cors());
app.use(express.json()); 
app.use("/upload", uploadRoutes);
app.use("/products", productRoutes); 
app.get("/", (req, res) => {
  res.json({ message: "running" });
});
 
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || "internal server error" });
});
 
sequelize
  .sync({ alter: true }) 
  .then(() => {
    console.log("Database synchronized");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Database sync failed:", err);
    process.exit(1);
  });

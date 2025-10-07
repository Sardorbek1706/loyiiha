import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import brandRoutes from "./routes/brandroutes.js";
import modelRoutes from "./routes/modelRoutes.js";
import phoneRoutes from "./routes/phoneRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/brands", brandRoutes);
app.use("/api/models", modelRoutes);
app.use("/api/phones", phoneRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/orders", orderRoutes);

app.use((req, res) => res.status(404).json({ success: false, error: "Not Found" }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

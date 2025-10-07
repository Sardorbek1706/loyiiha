import express from "express";
import { body, param } from "express-validator";
import { handleValidation } from "../middleware/validator.js";
import {
  getAllModels,
  getModel,
  getModelsByBrand,
  createModel,
  updateModel,
  deleteModel
} from "../controllers/modelController.js";

const router = express.Router();

router.get("/", getAllModels);
router.get("/:id", param("id").isInt(), handleValidation, getModel);
router.get("/brand/:brand_id", param("brand_id").isInt(), handleValidation, getModelsByBrand);
router.post("/", body("brand_id").isInt(), body("name").notEmpty(), handleValidation, createModel);
router.put("/:id", param("id").isInt(), body("brand_id").isInt(), body("name").notEmpty(), handleValidation, updateModel);
router.delete("/:id", param("id").isInt(), handleValidation, deleteModel);

export default router;

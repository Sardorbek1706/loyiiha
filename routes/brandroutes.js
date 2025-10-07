import express from "express";
import { body, param } from "express-validator";
import { handleValidation } from "../middleware/validator.js";
import {
  getAllBrands,
  getBrand,
  createBrand,
  updateBrand,
  deleteBrand
} from "../controllers/brandController.js";

const router = express.Router();

router.get("/", getAllBrands);
router.get("/:id", param("id").isInt().withMessage("Invalid id"), handleValidation, getBrand);
router.post("/", body("name").notEmpty().withMessage("name is required"), handleValidation, createBrand);
router.put("/:id", param("id").isInt(), body("name").notEmpty(), handleValidation, updateBrand);
router.delete("/:id", param("id").isInt(), handleValidation, deleteBrand);

export default router;

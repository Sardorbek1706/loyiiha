import express from "express";
import { body, param } from "express-validator";
import { handleValidation } from "../middleware/validator.js";
import {
  getAllPhones,
  getPhone,
  getPhonesByModel,
  createPhone,
  updatePhone,
  deletePhone
} from "../controllers/phoneController.js";

const router = express.Router();

router.get("/", getAllPhones);
router.get("/:id", param("id").isInt(), handleValidation, getPhone);
router.get("/model/:model_id", param("model_id").isInt(), handleValidation, getPhonesByModel);
router.post("/", 
  body("name").notEmpty(),
  body("price").isFloat({ gt: 0 }),
  body("brand_id").isInt(),
  body("model_id").isInt(),
  handleValidation,
  createPhone
);
router.put("/:id",
  param("id").isInt(),
  body("price").optional().isFloat({ gt: 0 }),
  handleValidation,
  updatePhone
);
router.delete("/:id", param("id").isInt(), handleValidation, deletePhone);

export default router;

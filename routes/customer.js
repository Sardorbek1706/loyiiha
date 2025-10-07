import express from "express";
import { body, param } from "express-validator";
import { handleValidation } from "../middleware/validator.js";
import {
  getAllCustomers,
  getCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer
} from "../controllers/customerController.js";

const router = express.Router();

router.get("/", getAllCustomers);
router.get("/:id", param("id").isInt(), handleValidation, getCustomer);
router.post("/", body("name").notEmpty(), body("phone_number").notEmpty().isMobilePhone("any"), handleValidation, createCustomer);
router.put("/:id", param("id").isInt(), body("name").optional().notEmpty(), body("phone_number").optional().isMobilePhone("any"), handleValidation, updateCustomer);
router.delete("/:id", param("id").isInt(), handleValidation, deleteCustomer);

export default router;

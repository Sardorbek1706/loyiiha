import express from "express";
import { body, param } from "express-validator";
import { handleValidation } from "../middleware/validator.js";
import {
  getAllOrders,
  getOrder,
  getOrdersByCustomer,
  createOrder,
  updateOrder,
  updateOrderStatus,
  deleteOrder
} from "../controllers/orderController.js";

const router = express.Router();

router.get("/", getAllOrders);
router.get("/:id", param("id").isInt(), handleValidation, getOrder);
router.get("/customer/:customer_id", param("customer_id").isInt(), handleValidation, getOrdersByCustomer);

router.post("/",
  body("customer_id").isInt(),
  body("order_date").isISO8601(),
  body("order_items").isArray({ min: 1 }),
  body("order_items.*.phone_id").isInt(),
  body("order_items.*.quantity").isInt({ gt: 0 }),
  handleValidation,
  createOrder
);

router.put("/:id", param("id").isInt(), handleValidation, updateOrder);
router.patch("/:id/status", param("id").isInt(), body("order_status").isIn(['pending','processing','shipped','completed','cancelled']), handleValidation, updateOrderStatus);
router.delete("/:id", param("id").isInt(), handleValidation, deleteOrder);

export default router;

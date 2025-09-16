import express from "express"
import authMiddleware from "../middleware/auth.js"
import { placeOrder, listOrders, getUserOrders, cancelOrder } from "../controllers/orderController.js"

const orderRouter = express.Router();

orderRouter.post("/place",authMiddleware,placeOrder);
orderRouter.get("/list",listOrders);
orderRouter.post("/userorders",authMiddleware,getUserOrders);
orderRouter.post("/cancel",authMiddleware,cancelOrder);




export default orderRouter;
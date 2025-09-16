import orderModel from "../models/orderModel.js";
import userModel from '../models/userModel.js'


//placing user order for frontend (Cash on Delivery)
const placeOrder = async (req,res) =>{
    try{
        const { userId, items, amount, address } = req.body;
        if (userId == null || !Array.isArray(items) || items.length === 0 || amount == null || !address) {
            return res.json({success:false,message:"Missing required fields"});
        }

        const newOrder = new orderModel({
            userId,
            items,
            amount,
            address,
            payment: false,
            status: "Food Processing"
        });
        await newOrder.save();

        // clear user cart after placing order
        await userModel.findByIdAndUpdate(userId,{ cartData:{} });

        return res.json({success:true,message:"Order placed with Cash on Delivery", data: newOrder});
    } catch(error){
        console.log(error);
        return res.json({success:false,message:"Error placing order"});
    }
}

// list all orders (admin)
const listOrders = async (req,res) => {
    try{
        const orders = await orderModel.find({}).sort({ date: -1 });
        return res.json({ success:true, data: orders });
    } catch(error){
        console.log(error);
        return res.json({ success:false, message:"Error fetching orders" });
    }
}

// get orders for the logged-in user
const getUserOrders = async (req,res) => {
    try{
        const { userId } = req.body;
        const orders = await orderModel.find({ userId }).sort({ date: -1 });
        return res.json({ success:true, data: orders });
    } catch(error){
        console.log(error);
        return res.json({ success:false, message:"Error fetching user orders" });
    }
}

// cancel and remove an order if owned by user and not delivered
const cancelOrder = async (req,res) => {
    try{
        const { userId, orderId } = req.body;
        if(!orderId){
            return res.json({ success:false, message:"orderId is required" })
        }
        const order = await orderModel.findById(orderId)
        if(!order){
            return res.json({ success:false, message:"Order not found" })
        }
        if(String(order.userId) !== String(userId)){
            return res.json({ success:false, message:"Not authorized to cancel this order" })
        }
        if(order.status === 'Delivered'){
            return res.json({ success:false, message:"Delivered orders cannot be cancelled" })
        }
        await orderModel.findByIdAndDelete(orderId)
        return res.json({ success:true, message:"Order cancelled and removed" })
    } catch(error){
        console.log(error)
        return res.json({ success:false, message:"Error cancelling order" })
    }
}

export {placeOrder, listOrders, getUserOrders, cancelOrder}

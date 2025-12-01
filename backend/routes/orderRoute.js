import { Router } from 'express';

import { allOrders, placeOrder, placeOrderRazorpay, placeOrderStripe, updateStatus, userOrders, verifyStripe } from "./../controller/orderController.js";
import adminAuth from '../middleware/adnubAuth.js';
import authUser from '../middleware/auth.js';


const orderRouter = Router();

// admin feature
orderRouter.post('/status', adminAuth, updateStatus);
orderRouter.post('/list', adminAuth, allOrders);

// payment feature
orderRouter.post('/place', authUser, placeOrder);
orderRouter.post('/stripe', authUser, placeOrderStripe);
orderRouter.post('/razorpay', authUser, placeOrderRazorpay);


// user feature
orderRouter.post('/user/order', authUser, userOrders);


// verify Payment
orderRouter.post('/verifyStripe', authUser, verifyStripe);

export default orderRouter;
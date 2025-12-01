import { Router } from 'express';

import { addToCart, getUserCart, updateCart } from "./../controller/cartController.js";
import authUser from '../middleware/auth.js';

const cartRoute = Router();


cartRoute.post('/get', authUser, getUserCart);
cartRoute.post('/add', authUser, addToCart);
cartRoute.post('/update', authUser, updateCart);


export default cartRoute;
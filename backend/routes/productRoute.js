import { Router } from 'express';

import { addProduct, listProducts, removeProduct, singleProduct } from "./../controller/productController.js";
import upload from '../middleware/multer.js';
import adminAuth from '../middleware/adnubAuth.js';


const productRouter = Router();

// productRouter.post('/add', upload.array('images', 10), addProduct);
productRouter.post('/add', adminAuth, upload.fields([{ name: "image1", maxCount: 1 },
{ name: "image2", maxCount: 1 },
{ name: "image3", maxCount: 1 },
{ name: "image4", maxCount: 1 },
]), addProduct);
// productRouter.delete('/remove', removeProduct);
productRouter.post('/remove', adminAuth, removeProduct);
// productRouter.get('/single', singleProduct);
productRouter.post('/single', adminAuth, singleProduct);
productRouter.get('/list', listProducts);

export default productRouter;
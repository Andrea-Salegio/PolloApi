import express from 'express';
import productsRoutes from "/src/models/products";


const router = express.Router();

router.route('/')
.get(ProductsController.getProducts())
.post(ProductsController.insertProducts())

router.route('/:id')
.put(ProductsController.updateProducts())
.delete(ProductsController.deleteProducts())

export default router;
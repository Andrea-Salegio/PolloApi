const productsController = {};

import productsModel from '../models/products';


productsController.getProducts = async (req, res) => {
    const products = await productsModel.find();
    res.json(products);
}

productsController.insertProduct = async (req, res) => {
    const { name, description,price, stock } = req.body;
    const newProduct = new productsModel({
        name,
        description,
        price,
        stock
    });
    await newProduct.save();
    res.json({message: 'Product save'});
}

productsController.updateProducts= async (req, res) => {
    const{name, description, price, stock} = req.body;
    await productsModel.findByIdAndUpdate(req.params.id, {
        name,
        description,
        price,
        stock
    }, {new: true});
    res.json({message: 'Product update'});

}

productsController.deleteProducts = async (req, res) =>{
    await productsModel .findByIdAndDelete(req.params.id)
    res.json({message: 'Product deleted'});
}
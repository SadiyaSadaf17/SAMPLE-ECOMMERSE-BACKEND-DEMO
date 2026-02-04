import exp from "express";
import {ProductModel} from "../models/productModel.js";
export const productRouter=exp.Router(); 

// Add Product
productRouter.post("/products",async(req,res)=>{
    let newProduct=req.body;
    let newProductDoc=new ProductModel(newProduct);
    await newProductDoc.save();
    res.status(201).send({message:"Product added successfully"});

}) 

productRouter.get("/products",async(req,res)=>{
    let productsList=await ProductModel.find();
    res.status(200).json({message:"Products fetched successfully",payload:productsList});
})
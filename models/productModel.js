import { Schema,model } from "mongoose";

const productSchema=new Schema({
    productName:{
        type:String,
        required:[true,"Product name is required"]
    },
    productPrice:{
        type:Number,
        required:[true,"Product price is required"]
    },
    productBrand:{
        type:String,
        required:[true,"Product brand is required"]
    }
},
{
    strict:"throw",
    timestamps:true,
    virsionKey:false
})

export const ProductModel=model("product",productSchema);
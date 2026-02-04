import exp from "express";
import {UserModel} from "../models/userModel.js";
import {ProductModel} from "../models/productModel.js";
import {hash} from "bcryptjs";
export const userRouter=exp.Router(); 

// create user 
userRouter.post("/users",async(req,res)=>{
    let newUser=req.body;
    //run validator
    await UserModel(newUser).validate();
    let hashedPassword=await hash(newUser.password,10);
    // replace plain password with hashed password
    newUser.password=hashedPassword;
    // create user document
    let newUserDoc=new UserModel(newUser);
    await newUserDoc.save({validateBeforeSave:false});
    res.status(201).send({message:"User created successfully"});
})
//get all users
userRouter.get("/users",async(req,res)=>{
    let usersList=await UserModel.find({},{password:0,__v:0});
    res.status(200).json({message:"Users fetched successfully",payload:usersList});
})   


//add product to user cart
/*userRouter.put("/user-cart/user-id/:uid/product-id/:pid",async(req,res)=>{
    //read uid and pid from req.params
    let {uid,pid}=req.params;//{uig:"",pid:""}
    //check user exists or not
    let user=await UserModel.findById(uid);
    if(!user){
        return res.status(401).json({message:"User not found"});
    }
    //check product already in cart 
    let product=await ProductModel.findById(pid);
    if(!product){
        return res.status(401).json({message:"Product not found"});
    }
    //perform update 
    let modifiedUser=await UserModel.findByIdAndUpdate(uid,
        {$push:{cart:{product:pid}}},
        {new:true}).populate("cart.product");
    res.status(200).json({message:"Product added to cart",payload:modifiedUser});

})*/
userRouter.put("/user-cart/user-id/:uid/product-id/:pid", async (req, res) => {
    let { uid, pid } = req.params;
    // check user
    let user = await UserModel.findById(uid);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    // check product
    let product = await ProductModel.findById(pid);
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }
    // check if product already in cart
    let isProductInCart = user.cart.find(
        item => item.product.toString() === pid
    );
    // if exists → increase quantity
    if (isProductInCart) {
        isProductInCart.quantity += 1;
        await user.save();
        let modifiedUser = await UserModel
            .findById(uid)
            .populate("cart.product");
        return res.status(200).json({
            message: "Product quantity updated in cart",
            payload: modifiedUser
        });
    }

    // else → add product
    let modifiedUser = await UserModel.findByIdAndUpdate(
        uid,
        { $push: { cart: { product: pid, quantity: 1 } } },
        { new: true }
    ).populate("cart.product");

    res.status(200).json({
        message: "Product added to cart",
        payload: modifiedUser
    });
});


//read user by id
userRouter.get("/users/:id",async(req,res)=>{
    let userId=req.params.id;
    let user=await UserModel.findById(userId,{password:0,__v:0}).populate("cart.product","productName productPrice");
    if(!user){
        return res.status(404).json({message:"User not found"});
    }
    res.status(200).json({message:"User fetched successfully",payload:user});
})
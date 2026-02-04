import exp from "express";
import {connect} from "mongoose"; 
import {productRouter} from "./APIs/productAPI.js";
import {userRouter} from "./APIs/userAPI.js";

const app=exp();
const port=3000; 

async function connectDB(){
    try
    {
        await connect("mongodb://localhost:27017/ecommerseDB");
        console.log("Connected to database successfully");
        app.listen(port,()=>{
            console.log(`Server is running on port ${port}`);
        })
    
    }
    catch(err)
    {
        console.log("Error connecting to database",err);
    }
}   

connectDB();

app.use(exp.json());

app.use((err,req,res,next)=>{
    res.status(500).send({message:err.message});
})
app.use("/user-api",userRouter);
app.use("/product-api",productRouter);
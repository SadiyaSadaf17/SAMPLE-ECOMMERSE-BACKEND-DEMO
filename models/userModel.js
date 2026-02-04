import {Schema,model} from 'mongoose';

//create cart schema
/*export const cartSchema=new Schema({
    product:{
    type:Schema.Types.ObjectId,
    ref:"product"
}
});*/
export const cartSchema=new Schema({
    product:{
    type:Schema.Types.ObjectId,
    ref:"product"
},quantity: {
        type: Number,
        default: 1,
        min: [1, "Quantity cannot be less than 1"]
    }
});

//user schema
const userSchema=new Schema({
    name:{
        type:String,
        required:[true,"Name is required"]
    },
    email:{
      type:String,
      required:[true,"email is required"],
      unique:true //it will create another index so for this search performance increSED
      //it is not a validator .its option
    },
    password:{
        type:String,
        required:[true,"pasword is required"],
        //pattern

    },
    //user want to create cart for products only 
    cart:{
    type:[cartSchema]
    }
},
{
    strict:"throw",
    timestamps:true,
    versionKey:false
})
//create model
export const UserModel=model("user",userSchema);
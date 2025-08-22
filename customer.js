const express=require('express');
const mongoose=require('mongoose');
const dotenv=require('dotenv');
const app=express();
app.use(express.json());
dotenv.config();
const port=process.env.port


app.get('/',function(req,res){
    res.send('the server is started')
})

async function connection(){
    await mongoose.connect('mongodb://localhost:27017/ecommerce_simple')
}

connection();
console.log("db is connected");

const customerSchema=new mongoose.Schema({
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    phone:{type:String,required:true},
    address:{type:String,required:true},
    createdAt:{type:Date,default: Date.now}
}) ;
const cust=mongoose.model('cust', customerSchema);

const orderSchema=new mongoose.Schema({
    customerEmail: {type:String, required:true},
    productName: {type:String, required:true},
    quantity :{type:Number, required:true},
    price :{type:Number, required:true},
    status :{type:String, enum: ['pending', 'completed'], default: 'pending'},
    createdAt: {type:Date, default: Date.now}
     });
 const order=mongoose.model('order', orderSchema);

app.listen(port,async function(){
    console.log(`the server is runnuing on ${port}`)
 })
 
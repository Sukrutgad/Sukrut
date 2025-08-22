const express=require('express');
const mongoose=require('mongoose');
const dotenv=require('dotenv');
const app=express();
app.use(express.json());

const port=5000
app.get('/',function(req,res){
    res.send('the server is started')
})

async function connection(){
    await mongoose.connect('mongodb://localhost:27017/ecommerce_simple')
}
connection();
console.log("db is connected");


app.listen(port,async function(){
    console.log(`the server is runnuing on ${port}`)
 })
 
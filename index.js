const express=require("express")
const routes=require("./Router/router")
const mongoose=require("mongoose")


const app= express()

app.use(express.json())

// database connecting 
const connectDB= async()=>{
    try{
        await  mongoose.connect("mongodb+srv://shahadashazz9_db_user:gd1gKXR3GiVJMvI6@cluster0.y86ayie.mongodb.net/expenseDB")
        console.log("database is connected");
        
    }catch(error){
        console.log("connecting of database is error" ,error.message);
        
    }
    
}
connectDB()

app.use('/expense',routes)




app.get('/',(req,res)=>{
    res.send("api is running")
})

 const PORT=5000
app.listen(PORT,()=>{
    console.log(`Server started on port ${PORT}`);
    
})






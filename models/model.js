
const mongoose= require("mongoose")


const expenSchema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    amount:{
        type:Number,
        
    },
     date:{
        type:Date,
        
        
    },
     category:{
        type:String
        
    }
})


const Expense= mongoose.model("Expense",expenSchema)

module.exports=Expense
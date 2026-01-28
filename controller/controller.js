const Expense = require("../models/model")




exports.createExpense=async(req,res)=>{
    try{
        const {title,amount,date,category}=req.body

        const newExpense= new Expense({
            title,amount,date,category
        })

        await newExpense.save()

        res.status(201).json({
            message:"expense added succesfully"
        })

    }

    catch(error){
        res.status(500).json({
            message:"exoense adding error",
            error:error.message
        })

    }
}

exports.getAllExpense=async(req,res)=>{
    try{
        
        const exp=await Expense.find()

        res.status(201).json({
            message:"all expense fetched succesfully",
             data:exp  
        })

    }catch(error){
        res.status(500).json({
        message:"all expense fetching error",
        error:error.message
        })
    }
}
exports.getone=async(req,res)=>{
    try{
        const id= req.params.id
        const exp=await Expense.findById(id)

        res.status(201).json({
            message:"feched one expense by using id",
            data:exp
        })
    }catch(error){
        res.status(500).json({
            message:"fetching error",
            error:error.message
        })
    }
}

exports.updateExpen=async(req,res)=>{
    try{

        const id=req.params.id
        const updatedata=req.body
        const update=await Expense.findByIdAndUpdate(
            id,
            updatedata,
            {new:true}
        )


        res.status(201).json({
            message:"cant fetch data for update",
            data:update
        })

    }catch(error){
        res.status(500).json({
            message:"fetching error",
            error:error.message
        })
    }
}

exports.deleteExp=async(req,res)=>{
    try{
        const id= req.params.id
        const deleteExpo=await Expense.findByIdAndDelete(id)


        res.status(200).json({
            message:"cant fetch data to delete",
            data:deleteExpo
        })

    }catch(error){
        res.status(500).json({
            message:"fetching error",
            error:error.message
        })
    }
}


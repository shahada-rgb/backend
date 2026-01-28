const express=require("express")
const router=express.Router()

const {createExpense,
    getAllExpense,
    getone,
    updateExpen,
    deleteExp
}=require("../controller/controller")


router.post('/',createExpense)
router.get('/',getAllExpense)
router.get('/:id',getone)
router.put('/:id',updateExpen)
router.delete('/:id',deleteExp)

module.exports=router
const express=require("express")
const user=require("../controlles/userControlles")
const router=express.Router()

router.post("/",user.insert)

router.get("/",user.find)
router.get("/search",user.Search)

router.get("/:id",user.findOne)



router.patch("/:id",user.findandupdate)

router.delete("/:id",user.findandremove)



module.exports=router
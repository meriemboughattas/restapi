const User=require("../models/user")

exports.insert=async(req,res)=>{
    try {
        const user= new User(req.body)
      const result= await user.save()
    return res.status(201).send({msg:"insert with success"})
    } catch (error) {
       return res.status(503).send({msg:error.msg})
    }
}



exports.find=async(req,res)=>{
    try {
        const result= await User.find()
    return res.status(200).json(result)
    } catch (error) {
        return res.status(503).send({msg:error.msg})
    }
}


exports.findOne=async(req,res)=>{
    try {
        const result= await User.findById(req.params.id)
        return res.status(200).json(result)
    } catch (error) {
        return res.status(503).send({msg:error.msg})
    }
}



exports.findandupdate=async(req,res)=>{
    try {
        const result= await User.findOneAndUpdate({_id:req.params.id},req.body,{new:true})
    
        return res.status(202).send({msg:"user updated"})
    } catch (error) {
        return res.status(503).send({msg:error.msg})
    }
}



exports.findandremove=async(req,res)=>{
    try {
        const result= await User.deleteOne({_id:req.params.id})
        if(result.deletedCount==0){
  
            return res.status(301).send({msg:"user not deleted"})
        }
        return res.status(202).send({msg:"user removed"})
    } catch (error) {
        return res.status(503).send({msg:error.msg})
    }
}


exports.Search=async(req,res)=>{
    try {
     
        const result= await User.find({favoriteFoods:req.query.food})

         return res.status(200).send(result)

    } catch (error) {
        return res.status(503).send({msg:error})
    }
}
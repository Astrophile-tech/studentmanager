const express=require("express");

const router=express.Router();

const userModel = require("../models/userModel");


//API for fetching or reading the data for db
router.get('/', async (req, res)=>{
    const users = await userModel.find();
    console.log(users);
    res.json(users);
});

//API for fetching a single student
router.get('/singlestudent/:id', async(req, res)=>{
    try{
        const users = await userModel.findById(req.params.id)
        res.json(users)
    }
    catch(err){
        console.log(err)
    }
    
})

//API for posting the new document in the collection
router.post('/newstudent', async (req, res)=>{
    var item=req.body; //extract the data from the request object
    console.log(item)
    const datasave=new userModel(item);
    const savedata=await datasave.save(); //save data  to collection
    res.send("Post Successfull");
})

//API for deletion
router.delete('/studentremoval/:id', async(req, res)=>{
    try{
        await userModel.findByIdAndDelete(req.params.id);
        res.send("Deleted successfully");
    }
    catch(error){
        console.log("Error in deletion");
    }
})

//API for updation
router.put('/studentupdation/:id', async(req, res)=>{
    try{
        const data=await userModel.findByIdAndUpdate(req.params.id, req.body);
        res.send('Updated successfully')
    }
    catch(error){
        console.log(error)
    }
})

module.exports = router;
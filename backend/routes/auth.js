const express=require("express")
const {Text}=require('../models/User')
const { model } = require("mongoose")

const router=express.Router()

router.post("/uploading",async(req,res)=>{
    const description=req.body
    const newtext=new Text(description)
    await newtext.save()
    res.status(201).json("description saved successfully")
})

router.get("/gettext",async(req,res)=>{
    const text=await Text.find()
    res.status(201).json(text)
})

module.exports=router
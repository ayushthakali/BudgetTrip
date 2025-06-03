import express from "express";
import connectDB from "../db.js";

const router = express.Router();

router.get('/',async(req,res)=>{
  try{
    const db = await connectDB();
    const destination = await db.all('SELECT * FROM destination');
    res.json(destination);
  } catch(error){
    res.status(500).json({error:error.message});
  }
});

router.post('/',async(req,res)=>{
    try{
        const {name,location, mapLink, contactNo, packageCost}=req.body;
        const db = await connectDB();

        const result = await db.run(
            `INSERT INTO destination (name,location, mapLink, contactNo, packageCost) VALUES (?,?,?,?,?)`,
            [name,location, mapLink, contactNo, packageCost]
        );
        res.status(201).json({id:result.lastID , message:'Destination added successfully'});
    }
    catch(error){
        res.status(500).json({error:error.message});
    }
});

export default router;
import express from "express";
import formdata from "../Database/data-base.js";
const router = express.Router();
import session from 'express-session'
import multer from "multer";
import path from "path";
import passport from '../Auth/google.js'
import csrf from 'csurf';
import CookieParser from 'cookie-parser';
import puppeteer from 'puppeteer';

// CSRF TOKEN
router.use(CookieParser());
const csrfProtection = csrf({cookie:true});

router.get('/csrftoken', csrfProtection,(req,res)=>{
    res.json({csrfToken: req.csrfToken()});
})

//MULTER
const storage = multer.diskStorage({
    destination:(req,file,cb)=>{
       cb(null,'downloads');
    },
    filename:(req,file,cb)=>{
     const filename = Date.now() + path.extname(file.originalname);
     cb(null,filename);
    }
})

function filefilter(req,file,cb){
    if (file.mimetype === 'image/jpg' || file.mimetype === 'image/png' || file.mimetype === 'image/jpeg'){
        cb(null,true)
    }
    else{
        cb(null, false)
    }
}
const upload = multer({
    storage:storage,
    fileFilter: filefilter,
    limits:{fileSize:
        1024*1024*2
    }
})

// PAGINATION
//ROUTE FOR GET THE WHOLE DATA
router.get('/', async (req, res) => {
    try {
            let { page, limit } = req.query;

            page = parseInt(page) || 1;   // Default page = 1
            limit = parseInt(limit) || 5; // Default limit = 5
            const skip = (page - 1) * limit;

            const data = await formdata.find().skip(skip).limit(limit);
            const totalDocs = await formdata.countDocuments();

            res.json({
                totalPages: Math.ceil(totalDocs / limit),
                currentPage: page,
                data
            });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ROUTE FOR GET SINGLE DATA
router.get('/get/:id', async (req,res)=>{
    try {
        let data = await formdata.findById(req.params.id,req.body);
        res.json(data);
    }
    catch (err) {
        res.send(err);
    }
  })

// ROUTE FOR ADD DATA
router.post('/add', csrfProtection, upload.single('filename'), async (req,res)=>{
    try{
        const { firstname, lastname, rollno, department, cgpa} = req.body;
        let data = await formdata.findOne({ rollno: rollno });
        if (data) {
            return res.send("Roll Number Is Already Registered");
        }
        let newData = new formdata({
            firstname,
            lastname,
            rollno,
            department,
            cgpa,
            filename: req.file ? req.file.filename : null,
        });
        await newData.save();
        res.json(newData);
    }
    catch (err) {
        res.send(err);
    }
})

// ROUTE FOR UPDATE DATA
router.put('/update/:id', upload.single('filename'), async (req,res)=>{
    try{
        let data = await formdata.findByIdAndUpdate(req.params.id,req.body);
        res.json(data);
    }
    catch (err) {
        res.send(err);
    }
})

// ROUTE FOR DELETE DATA
router.delete('/delete/:id', async (req,res)=>{
    try{
        let data = await formdata.findByIdAndDelete(req.params.id,req.body);
        res.json("Successfully Deleted");
    }
    catch (err) {
        res.send(err);
    }
})
export default router;
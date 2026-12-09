import pageModel from "../models/pageModels.js"
import cookieParser from "cookie-parser";
import jwt from "jsonwebtoken";
import dostenv from "dotenv";
// import app from "../app.js"
import authModel from "../models/authModels.js"
import upload from "../service/StorageSevice.js"

dostenv.config();


async function all_pages(req, res){
    const pages=await pageModel.find();
    res.status(200).json({
        pages:pages
    })
}

async function create(req,res) {
    const {title}= req.body;
    const {description}= req.body;
    const token = req.cookies?.jwt_token;
    const decodeDetails = jwt.verify(token, process.env.secretKey);
      const file= req.file;
      const result=await upload(file.buffer.toString("base64"));
    const page= await pageModel.create({
        title,
        description,
        file: result.url,
        authId:decodeDetails.id
    })
    if(page){
        res.status(200).json({
            page
        })
    }
}

async function update(req,res){
    const {id, ...updateddetails}=req.body;
    // console.log(id);
  
    
    const token = req.cookies?.jwt_token;
    // console.log(token);
    
    if(!token){
        res.json({
                message:"please login/signup",
                error:"Token not found"
        })
    }
     const pagedetail=await pageModel.findById(id);
    //  console.log(String(pagedetail.authId))
    try{
        const decodeDetails=jwt.verify(token,process.env.secretKey);
        // res.json({
        //     id:decodeDetails.id
        // })
        // console.log(decodeDetails);
        
        const authid=decodeDetails.id;
        const details = await authModel.findById(
            authid
        );
        // res.json({
        //     details
        // })
        // console.log(details);
        
        if (details.id === String(pagedetail.authId)) {
        //   res.json({
        //     message: "Authorized",
        //   });
            const updatedBlog = await pageModel.findByIdAndUpdate(
              id,

              { $set: updateddetails },
              {
                returnDocument: "after",
                runValidators: true,
              },
            );
            res.status(200).json({
              message: "Blog Updated sucessfully",
            });
        } else {
          res.json({ 
            message: "Unauthorized",
          });
        }

    }
    catch(error){

    }
}

async function deletePage(req,res) {
    const {id}= req.body;
    const deletedPage= await pageModel.findByIdAndDelete(id);
    res.status(200).json({
       message: "done"
    })
    console.log(deletePage);
    
}

async function getPageDetails(req, res) {
    const { id } = req.params;
    const page = await pageModel.findById(id);
    if (!page) {
        return res.status(404).json({
            message: "Page not found",
        });
    }
    res.status(200).json({
        page,
    });
}
export default { all_pages, update, create, deletePage, getPageDetails };
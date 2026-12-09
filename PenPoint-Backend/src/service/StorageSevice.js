import ImageKit from "@imagekit/nodejs";
import dotenv from "dotenv";
dotenv.config();

const ImagekitClient = new ImageKit({
  privateKey: process.env.ImageKit_private_key,
});

async function upload(file){
    const result= await ImagekitClient.files.upload({
        file,
        fileName: "_image"+Date.now(),
        folder: "PenPoint-backend/Images"
    })
    return result;
}

export default upload;
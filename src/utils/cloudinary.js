import { v2 as cloudinary } from 'cloudinary';
import { log } from 'console';
import fs from 'fs'


cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUDE_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});


const uploadOnCloudinary = async (localFilePath) => {
  try {
    if (!localFilePath) return null

    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    })
    // file upload successfull
    console.log("file uploaded in cloudinary");
    console.log(response);
    console.log(response.url);

    return response

  } catch (error) {
    fs.unlinkSync(localFilePath) //remove the locally saved tempory file as the upload operation got failed
    return null
  }
}



export { uploadOnCloudinary }

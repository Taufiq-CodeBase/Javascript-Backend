import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js"
import { User } from "../models/user.model.js"
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import { ApiResponse } from "../utils/ApiResponse.js";

const registerUser = asyncHandler(async (req, res) => {
  // res.status(200).json({
  //   message: "chaiaurcode-ok"
  // })

  // register user
  // get user details from frontend
  // see user model for reference
  // set validation (is all empty, is email correct etc, all types)
  // check if user already exist (by email or userName)
  // check for images, check for avatar
  // if all available (set checks), upload to cloudinary
  // create user object - create entry in db
  // remove password and refresh token from response because response contains all
  // check for user creation if null or not
  // return response

  const { fullName, email, username, password } = req.body
  console.log("email: ", email);

  // if (fullName==="") {
  //   throw new ApiError(400, "Full name is requires") 
  // }

  //way - 2
  if (
    [fullName, email, username, password].some((feild) => feild?.trim() === "")
  ) {
    throw new ApiError(400, "Full name is required")
  }

  // add vaidation here

  const existedUser =  User.findOne({
    $or: [{ username }, { email }]
  })

  if (existedUser) {
    throw new ApiError(409, "User already exist") 
  }

})


const avatarLocalPath =  req.files?.avatar[0]?.path;
const coverImageLocalPath = req.files?.coverImage[0]?.path;


if (!avatarLocalPath) {
  throw new ApiError(400, "Avatar image is required")
}


const avatar =  await uploadOnCloudinary(avatarLocalPath)
const coverImage =  await uploadOnCloudinary(coverImageLocalPath)

if(!avatar){
  throw new ApiError(400, "Avatar image is required")
}

const user = await User.create({
  fullName,
  avatar: avatar.url,
  coverImag: coverImage?.url || "",
  email,
  password,
  username
})

const createdUser = await User.findById(user._id).select("-password -refreshToken")

if (!createdUser) {
  throw new ApiError(500, "Something went wrong while registering user")
}


return res.status(201).json(new ApiResponse(200, createdUser, "User registered successfully"))


export { registerUser }
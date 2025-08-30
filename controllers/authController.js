const jwt=require("jsonwebtoken");
const User = require("../models/user");
const bcrypt = require("bcryptjs");
//create token 
const signToken=(payload)=>{
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "7d" });
}
/**
 * @desc    Register new user
 * @route   POST /api/auth/register
 * @access  Public
 */
exports.registerUser=async(req,res)=>{
    try{
        const{name,email,password,role}=req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "name, email, password required" });
        }
        const exist=await User.findOne({email})
        console.log(exist)
        if(exist){
            return res.status(400).json({message:"email already exist"})
        }
        const salt = await bcrypt.genSalt(10);
        const hashed = await bcrypt.hash(password, salt);
        const user = await User.create({
        name,
        email,
        password: hashed,
        role: role || "user",
        });
        const token = signToken({ id: user._id, role: user.role });
        return res.status(201).json({
        message: "Account Created Successfully",
        token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
    }catch(error){
        console.error("Register error:", error);
        return res.status(500).json({ message: "error during connecting server" });
    }
}
/**
 * @desc    Login user
 * @route   POST /api/auth/login
 * @access  Public
 */
exports.loginUser=async(req,res)=>{
    try{
        const { email, password } = req.body;
         if (!email || !password) {
          return res.status(400).json({ message: "email و password required" });
          
    }
     const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "invalid inputs" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "invalid inputs" });

    const token = signToken({ id: user._id, role: user.role });

   
    return res.json({
      message: "login success",
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
     }catch(error){
        console.log(error)
        return res.status(500).json({ message: "error during connecting server" });
    }
}
/**
 * @desc    Get current user profile (requires auth)
 * @route   GET /api/auth/me
 * @access  Private
 */
exports.getMe = async (req, res) => {
  try {
    
    const user = await User.findById(req.user.id).select("-password");
    return res.json({ user });
  } catch (err) {
    console.error("Me error:", err);
    return res.status(500).json({ message: "error during connecting server" });
  }
};
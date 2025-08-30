const jwt=require("jsonwebtoken")
exports.protect=(req,res,next)=>{
    try{
        const auth = req.headers.authorization || "";
    const token = auth.startsWith("Bearer ") ? auth.split(" ")[1] : null;
    if (!token) {
      return res.status(401).json({ message: "Not Allowed ,there is no token" });
    }
     const decoded = jwt.verify(token, process.env.JWT_SECRET);
   
    req.user = { id: decoded.id, role: decoded.role,name:decoded.name };
    return next();
    }catch(error){
        return res.status(401).json({ message: "Invalid Token" });
    }
}
exports.restrictTo=(...roles)=>(req,res,next)=>{
    try{
        if(!req.user||!roles.includes(req.user.role)){
             return res.status(403).json({ message: "Not allowed" });
        }
        return next()
    }catch(error){
        return res.status(403).json({ message: "Forbidden" });
    }
}

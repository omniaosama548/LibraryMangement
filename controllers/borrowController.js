const Book=require("../models/Book");
const Borrow=require("../models/Borrow")
//borrow book
exports.borrowBook=async(req,res)=>{
    try{
      const {BookId}=req.params
      const book=await Book.findById(BookId);
      if (!book) return res.status(404).json({ message: "Book not found" });
     const borrowBook=await Borrow.create({
        userId:req.user.id,
        bookId:BookId,
        borrowDate:new Date(),
        status:"borrowed"
     })
      return res.status(201).json(borrowBook);
    }catch(error){
        res.status(500).json({ message: "Error borrowing book", error: error.message });
    }
}
//return book
exports.returnBook=async (req,res)=>{
try{
const {Id}=req.params;
const borrow = await Borrow.findById(Id);
 if (!borrow) return res.status(404).json({ message: "Borrow record not found" });
 if(borrow.userId.toString()!==req.user.id.toString()){
     return res.status(401).json({ message: "Not authorized" });
    }
     borrow.status= "returned";
    borrow.returnDate = new Date()
    await borrow.save();
    res.json(borrow);
}catch(error){
 res.status(500).json({ message: "Error returning book", error: error.message });
}
}
// Get borrows for current user
exports.getUserBorrows=async (req,res)=>{
    try{
const borrows=await Borrow.find({userId:req.user.id})
.populate("bookId","title author cover")
return res.json(borrows)
    }catch(error){
 res.status(500).json({ message: "Error fetching borrows", error: error.message });
    }
}
// Get all borrows (admin use case)
exports.getAllBorrows = async (req, res) => {
  try {
    const borrows = await Borrow.find()
      .populate("userId", "name email")
      .populate("bookId", "title author cover");
    res.json(borrows);
  } catch (error) {
    res.status(500).json({ message: "Error fetching all borrows", error: error.message });
  }
};

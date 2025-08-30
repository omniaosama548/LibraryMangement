const Book=require("../models/Book");
//add new book
exports.addBook=async(req, res)=>{
    try{
        const { title, description, author } = req.body;
        if(!title || !description || !author){
           return res.status(400).json({message:"please fill all fields"})
        }
        const newBook=await Book.create({
            title,
            description,
            author,
            cover: req.file ? req.file.filename : null,
            userId: req.user.id,
        })
        return res.status(201).json({message:"book is added successfully",book:newBook})
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}
//get all user books
exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find({ userId: req.user.id });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//get one book
exports.getBookById = async (req, res) => {
  try {
    const book = await Book.findOne({ _id: req.params.id, userId: req.user.id });
    if (!book) return res.status(404).json({ message: "Book is not found" });
    res.json(book);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
//update book
exports.updateBook = async (req, res) => {
  try {
    const { title, description, author } = req.body;

    const updatedBook = await Book.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      {
        title,
        description,
        author,
        cover: req.file ? req.file.filename : undefined,
      },
      { new: true }
    );

    if (!updatedBook) return res.status(404).json({ message: "Book is not found" });
    res.json(updatedBook);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// delete 
exports.deleteBook = async (req, res) => {
  try {
    const deletedBook = await Book.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!deletedBook) return res.status(404).json({ message: "Book is not found" });
    res.json({ message: "Book deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
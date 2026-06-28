import express from "express"
import Todo from "../models/Todo.model.js"
const router = express.Router();

// Get all todo
router.get('/',async(req,resp)=>{
  try{
      const todos = await Todo.find();
      resp.json(todos);
  }catch(error){
        resp.status(500).json({message:error.message})
  }
})

// Add todos
router.post('/', async (req, resp) => {
  const todo = new Todo({
    text: req.body.text
  });

  try {
    const newTodo = await todo.save();

    resp.status(201).json({
      message: "added successful",
      todo: newTodo
    });

  } catch (error) {
    resp.status(400).json({ message: error.message });
  }
});
 // update todo

router.patch("/:id", async (req, res) => {
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

 // Delete todo
 router.delete("/:id",async(req,resp)=>{
    try{
      await Todo.findByIdAndDelete(req.params.id);
      resp.json({message:"Todo deleted"});
    }catch(error){
       resp.status(500).json({message:error.message});
    }
 })
 export default router;
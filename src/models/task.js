import mongoose from "mongoose"

// Todo: add required
const taskSchema = mongoose.Schema({
  taskId: { type: String },
  title: { type: String },
  description: { type: String },
  order: { type: Number },
  todos: [{ type: String }],
})

export default taskSchema

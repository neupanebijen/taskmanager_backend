import mongoose from "mongoose"

// Todo: add required
const taskSchema = mongoose.Schema({
  taskId: { type: String },
  title: { type: String },
  description: { type: String },
  status: { type: String },
  dueDate: { type: String },
  todos: [{ type: String }],
})

const taskModel = mongoose.model("Task", taskSchema)

export default taskModel

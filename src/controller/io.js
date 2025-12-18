import mongoose from "mongoose"
import Task from "../models/task.js"

// Expert advice needed: Do i add a msg to successsful rs

// Get All Tasks
export const getAllTasks = async (req, res) => {
  try {
    const result = await Task.find({})
    res.json({ success: true, result: result })
  } catch (e) {
    console.error("Error in getAllTasks: ", e.toString())
    res.json({ succes: false, msg: e.toString() })
  }
}

// Check if data is empty
const checkData = (data) => {
  const dataType = typeof data

  // Check if null/ undefined
  if (!dataType) return { success: "false", msg: "empty/undefined value" }

  // Check if it is function
  if (dataType === "function")
    return { success: "false", msg: "You sent a function " }

  // Check if it is an object
  if (dataType === "object") {
    let status = true
    let err = ""

    Object.entries(data).forEach(([key, values]) => {
      if (!values)
        return { success: "false", msg: `Error in the object key : ${key}` }
    })

    return { success: "true" }
  }

  // Check the remaining data types: number, string and boolean
  if (!data) return { success: "false", msg: "Empty data" }

  // If all checks passed return true
  return { success: "true" }
}

// Should I also create a functions that updates multiple tasks at once?
export const postATask = async (req, res) => {
  const { taskData } = req.body

  // Check the data for any empty data
  const dataCheck = checkData(taskData)
  if (!dataCheck.success) {
    res.json({ success: "false", error: dataCheck.msg })
  }

  try {
    const result = await Task.create(taskData)
    res.json({ success: "true", result: result })
  } catch (e) {
    console.error("Error in postATask ", e.toString())
    res.json({ success: false, error: e.toString() })
  }
}

// Get a task using taks id
export const getATask = async (req, res) => {
  console.log(req.body)
  const { taskId } = req.body
  console.log("Task id: ", taskId)

  // Check if the taskId is empty
  if (!taskId) {
    res.json({ success: false, error: "Empty taskId" })
  }

  try {
    const result = await Task.find({ taskId: taskId })
    res.json({ success: true, result: result })
  } catch (e) {
    console.error("Error in getATask ", e.toString())
    res.json({ success: false, error: e.toString() })
  }
}

// Delete a task
export const deleteATask = async (req, res) => {
  const { taskId } = req.body
  if (!taskId) {
    res.json({ success: false, error: "Empty taskId" })
  }

  try {
    const result = await Task.remove({ taskId: taskId })
    res.json({ success: true, result: result })
  } catch (e) {
    console.error("Error in deleteATask ", e.toString())
    res.json({ success: false, error: e.toString })
  }
}

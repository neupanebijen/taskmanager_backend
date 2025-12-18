import express from "express"
import {
  deleteATask,
  getAllTasks,
  getATask,
  postATask,
} from "../controller/io.js"

const router = express.Router()

// Api test
router.get("/", (req, res) => {
  res.json({ success: "true" })
})

router.get("/getAllTasks", getAllTasks)
router.post("/postATask", postATask)
router.post("/getATask", getATask)
router.post("/deleteATask", deleteATask)

export default router

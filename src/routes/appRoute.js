import express from "express"

const router = express.Router()

// Api test
router.get("/", (req, res) => {
  res.json({ success: "true" })
})

export default router

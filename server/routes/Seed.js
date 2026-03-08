const express = require("express")
const router = express.Router()
const { seedData } = require("../controllers/Seed")
router.get("/", seedData)
module.exports = router

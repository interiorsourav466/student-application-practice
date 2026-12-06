const express = require("express");
const {
    createStudent,
  getAllStudent,
  getStudentById,
  getDelete,
  getUpdate
} = require("../controller/studentController");
const authMiddleware = require("../middleware/auth.middleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const router = express.Router();

router.post("/",authMiddleware,roleMiddleware("admin"),createStudent)
router.get("/", authMiddleware,roleMiddleware("admin"),getAllStudent);
router.get("/:id",authMiddleware,roleMiddleware("admin","student"), getStudentById);
router.put("/:id",authMiddleware,roleMiddleware("admin","student"), getUpdate);
router.delete("/:id",authMiddleware,roleMiddleware("admin"), getDelete);

module.exports=router

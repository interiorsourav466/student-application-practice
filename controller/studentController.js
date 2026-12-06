const User = require("../models/userModel");
const Student = require("../models/studentModel");

const createStudent = async (req, res) => {
  try {
    const { name, email, mobile, age } = req.body;
    if (!name || !email || !mobile ) {
      return res.status(400).json({
        success: false,
        msg: "All fields are required",
      });
    }
    const normalizedEmail= email.trim().toLowerCase()
    const user = await User.findOne({ email:normalizedEmail });
    if (!user) {
      return res.status(404).json({
        success: false,
        msg: "User not found, Please register first",
      });
    }
    if(user.role !=="student"){
      return res.status(400).json({
        success: false,
        msg: "The account is not a student account",
      });
    }
    const existingUser=await Student.findOne({
      $or:[
        {email:normalizedEmail},
        {user:user._id}
      ]
    })
    if(existingUser){
      return res.status(409).json({
        success: false,
        msg: "The account is already exit",
      });
    }
    const student = await Student.create({
      name,
      email:normalizedEmail,
      mobile,
      age,
      user: user._id,
    });
    return res.status(201).json({
      success: true,
      msg: "Student created successfully",
      data: student,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      msg: error.message,
    });
  }
};
const getAllStudent = async (req, res) => {
  try {
    const student = await Student.find().populate("user", "name email role");

    return res.status(200).json({
      success: true,
      total: student.length,
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate(
      "user",
      "name email role",
    );
    if (!student) {
      return res.status(404).json({
        msg: "Student not found",
      });
    }
    return res.status(200).json({
      success: true,
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
const getUpdate = async (req, res) => {
  try {
    const updateData={}
    const {name,mobile,age}=req.body;
    if(name !==undefined)updateData.name=name;
    if(mobile !==undefined)updateData.mobile=mobile;
    if(age !==undefined)updateData.age=age;

    if(Object.keys(updateData).length===0){
      return res.status(401).json({
        success:false,
        msg:"Please provide at least one field to upadate"
      })
    }
    const student = await Student.findByIdAndUpdate(req.params.id,updateData, {
      new: true,
      runValidators: true,
    });
    if (!student) {
      return res.status(404).json({
        msg: "Student not found",
      });
    }
    return res.status(200).json({
      success: true,
      msg: "student update successfully",
      data: student,
    });
  } catch (error) {
    res.status(409).json({
      success: false,
      message: error.message,
    });
  }
};
const getDelete = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
     if (!student) {
      return res.status(404).json({
        msg: "Student not found",
      });
    }
    return res.status(200).json({
      success: true,
      msg: "student delete successfully",
      data: student,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
module.exports = {
  createStudent,
  getAllStudent,
  getStudentById,
  getDelete,
  getUpdate
}

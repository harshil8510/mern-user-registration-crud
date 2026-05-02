const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");

const {
  registerUser,
  getUsers,
  updateUser,
  deleteUser

} = require("../controllers/userController");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/register", (req, res, next) => {
  console.log("Register route hit");
  next();
}, upload.single("image"), registerUser);

router.post("/register", upload.single("image"), registerUser);
router.get("/all", getUsers);
router.put("/update/:id", upload.single("image"), updateUser);
router.delete("/delete/:id", deleteUser);

module.exports = router;



const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Register
router.post("/register", async (req, res) => {

    const { name, email, password } = req.body;

    const exist = await User.findOne({ email });

    if (exist)
        return res.json({ message: "User Already Exists" });

    const hash = await bcrypt.hash(password, 10);

    const user = new User({
        name,
        email,
        password: hash
    });

    await user.save();

    res.json({ message: "Registration Successful" });

});

// Login
router.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user)
        return res.json({ message: "User Not Found" });

    const valid = await bcrypt.compare(password, user.password);

    if (!valid)
        return res.json({ message: "Wrong Password" });

    const token = jwt.sign(
        { id: user._id },
        "secretkey"
    );

    res.json({
        message: "Login Successful",
        token
    });

});

module.exports = router;
const express = require("express");

const router = express.Router();

const bcrypt =
  require("bcryptjs");

const User =
  require("../models/User");

// REGISTER

router.post(
  "/register",
  async (req, res) => {

    try {

      const {
        name,
        email,
        password,
      } = req.body;

      // CHECK EXISTING USER

      const existingUser =
        await User.findOne({
          email,
        });

      if (existingUser) {

        return res.status(400)
          .json({
            message:
              "User already exists",
          });
      }

      // HASH PASSWORD

      const salt =
        await bcrypt.genSalt(10);

      const hashedPassword =
        await bcrypt.hash(
          password,
          salt
        );

      // CREATE USER

      const newUser =
        new User({
          name,
          email,
          password:
            hashedPassword,
        });

      await newUser.save();

      res.json({
        message:
          "Registration Successful",
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);

// LOGIN

router.post(
  "/login",
  async (req, res) => {

    try {

      const {
        email,
        password,
      } = req.body;

      // FIND USER

      const user =
        await User.findOne({
          email,
        });

      if (!user) {

        return res.status(400)
          .json({
            message:
              "User not found",
          });
      }

      // CHECK PASSWORD

      const isMatch =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!isMatch) {

        return res.status(400)
          .json({
            message:
              "Invalid password",
          });
      }

      res.json({
        message:
          "Login Successful",

        user: {
          email:
            user.email,
        },
      });

    } catch (error) {

      console.log(error);

      res.status(500).json({
        message:
          "Server Error",
      });
    }
  }
);

module.exports = router;
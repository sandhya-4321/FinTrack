
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendResetEmail = require("../config/emailService");

// User Registration
const registerUser = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase()
        });

        if (existingUser) {
            return res.status(400).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            fullName,
            email: email.toLowerCase(),
            password: hashedPassword
        });

        res.status(201).json({
            message: "Registration successful",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Registration Error:", error.message);

        res.status(500).json({
            message: "Registration failed"
        });
    }
};

// User Login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please enter email and password"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login Error:", error.message);

        res.status(500).json({
            message: "Login failed"
        });
    }
};

// Forgot Password
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                message: "Please enter your email address"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase()
        });

        const responseMessage =
            "If an account exists with this email, a password reset link will be sent.";

        if (!user) {
            return res.status(200).json({
                message: responseMessage
            });
        }

        const resetToken = crypto.randomBytes(32).toString("hex");

        user.resetPasswordToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");

        user.resetPasswordExpiry =
            new Date(Date.now() + 15 * 60 * 1000);

        await user.save();

        const resetLink =
            `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

        try {
            await sendResetEmail(user.email, resetLink);
        } catch (emailError) {
            user.resetPasswordToken = null;
            user.resetPasswordExpiry = null;

            await user.save();

            console.error("Email Error:", emailError.message);

            return res.status(500).json({
                message: "Unable to send reset email. Please try again later."
            });
        }

        res.status(200).json({
            message: responseMessage
        });

    } catch (error) {
        console.error("Forgot Password Error:", error.message);

        res.status(500).json({
            message: "Password reset request failed"
        });
    }
};

// Reset Password
const resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({
                message: "Please enter your new password"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must be at least 8 characters long"
            });
        }

        const hashedToken = crypto
            .createHash("sha256")
            .update(token)
            .digest("hex");

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpiry: { $gt: new Date() }
        });

        if (!user) {
            return res.status(400).json({
                message: "Invalid or expired password reset link"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        user.password = hashedPassword;
        user.resetPasswordToken = null;
        user.resetPasswordExpiry = null;

        await user.save();

        res.status(200).json({
            message: "Password reset successful. Please login with your new password."
        });

    } catch (error) {
        console.error("Reset Password Error:", error.message);

        res.status(500).json({
            message: "Password reset failed"
        });
    }
};

// Update User Profile
const updateProfile = async (req, res) => {
    try {
        const { fullName } = req.body;

        if (!fullName || !fullName.trim()) {
            return res.status(400).json({
                message: "Please enter your full name"
            });
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
            { fullName: fullName.trim() },
            { new: true, runValidators: true }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json({
            message: "Profile updated successfully",
            user: {
                id: user._id,
                fullName: user.fullName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Update Profile Error:", error.message);

        res.status(500).json({
            message: "Profile update failed"
        });
    }
};

// Export all controller functions
module.exports = {
    registerUser,
    loginUser,
    forgotPassword,
    resetPassword,
    updateProfile
};

import userModel from "./../models/userModel.js";
import bcrypt from "bcrypt";
import validator from "validator";
import jwt from "jsonwebtoken";


// create token
const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET);
}

// router for user login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const emailLowerCase = email.toLowerCase();


        const user = await userModel.findOne({ email: emailLowerCase });


        if (!user) {
            return res.json({ success: false, message: "User doesn't exists" })
        };

        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            const token = createToken(user._id);
            res.json({ success: true, token });
        } else {
            res.json({ success: false, message: "Invalid credentials" });
        }

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}


// Route for user register
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const emailLowerCase = email.toLowerCase();


        // Checking user already exists or not.
        const exists = await userModel.findOne({ email: emailLowerCase });

        if (exists) {
            return res.json({ success: false, mssage: "User already exists" });
        }
        // Validating email format & strong password
        if (!validator.isEmail(emailLowerCase)) {
            return res.json({ success: false, mssage: "Please enter a valid email" });
        }
        if (password.lenght < 8) {
            return res.json({ success: false, message: "Please enter a strong password" });
        }

        //  hashing user password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({
            name,
            email: emailLowerCase,
            password: hashedPassword
        })

        const user = await newUser.save();

        const token = createToken(user._id);

        res.json({ success: true, token });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

// Rute for admin login
const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign(email + password, process.env.JWT_SECRET);
            res.json({ success: true, token });
        } else {
            res.json({ success: false, message: "Invalid credentials" })
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

export { loginUser, registerUser, adminLogin }
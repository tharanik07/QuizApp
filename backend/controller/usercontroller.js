const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../models/db');
const userModel = require('../models/userModel');

exports.createUser = async (req, res) => {
    const {name,email,password} = req.body;
    // console.log("Creating user with name:", name, "email:", email, "password:", password);
    try{
        const [checkemail] = await userModel.getUserByEmail(email);
        if(checkemail){
            return res.status(400).json({error:"user already exists"});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const result = await userModel.createUser(name, email, hashedPassword);
        if(result.affectedRows === 0){
            return res.status(500).json({error:"Failed to create user"});
        }
        return res.status(201).json({message:"user created successfully"});
    }
    catch(err){
        console.error("Error creating user:", err);
        res.status(500).json({error:"Internal Server Error"});
    }
}

exports.loginUser = async (req, res) => {
    const {email, password} = req.body;
    try {
        const [user] = await userModel.getUserByEmail(email);
        if (!user) {
            return res.status(401).json({error: "Invalid email or password"});
        }
        
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).json({error: "Invalid email or password"});
        }
        
        // Create JWT token
        const token = jwt.sign(
            { userId: user.id, email: user.email, name: user.name },
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '24h' }
        );
        
        res.status(200).json({
            message: "Login successful",
            token: token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    } catch (err) {
        console.error("Error logging in user:", err);
        res.status(500).json({error: "Internal Server Error"});
    }
}




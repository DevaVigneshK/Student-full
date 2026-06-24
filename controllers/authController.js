const User = require("../models/User");

const register  = async (req, res) => {
    const {username, email, password} = req.body;

    try {
        const user = new User({username, email, password});
        await user.save();
        res.status(201).json({message: "User registered successfully"});
    } catch (error) {
        res.status(500).json({message: "Error registering user", error: error.message});
    }
};

const login = async (req, res) => {
    const {email, password} = req.body;

    try{
        const user = await User.findOne({email, password});
        if(!user){
            return res.status(400).json({message: "Invalid email or password"});
        }
    } catch (error) {
        res.status(500).json({message: "Error logging in", error: error.message});
    }
};

module.exports  = {
    register,
    login
};
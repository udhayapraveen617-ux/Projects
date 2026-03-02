import User from "../models/user.model.js"; 
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Transaction from "../models/transaction.model.js";
import mongoose from "mongoose";
 
 //signup
 export const signUp =  async (req, res) => {
    const { name, phone, password,email} = req.body; 
    try {
        const existingUser = await User.findOne({ phone:req.body.phone });             
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }
        const hashPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ 
          user_id: new mongoose.Types.ObjectId(),  
          name,
             phone,
             email,
              password: hashPassword
            });
       const savedUser =  await newUser.save(); 
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
};

//login

export const loginUser = async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !password) {
      return res.status(400).json({ message: "All fields required" });
    }

    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }   
    const token = jwt.sign(
      { id: user._id },
      "yourSecretKey",
      { expiresIn: "10d" }
    );

    return res.status(200).json({
      message: "Login successful",
      token
    });

  } catch (error) {
    console.log(error);   
    return res.status(500).json({ message:error.message });
  }
};

//balance check
 export const checkBalance = async (req, res) => {
  const { phone,password } = req.body;
  try {
      if (!phone || !password) {
      return res.status(400).json({ message: "All fields required" });
      }
    const user = await User.findOne({ phone, });
    if (!user) {
      return res.status(404).json({ message: "user not found"});  
    }
     const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid password" });
    }
    return res.status(200).json({
      message: "Balance retrieved successfully",
      name: user.name,
      phone: user.phone,
      balance: user.balance
    });

    }catch(error){
     return res.status(500).json({ message:error.message });
    }
 }

 //deposit
export const AmountDeposit = async (req, res) => {
    try {
        const { phone, amount  } = req.body;
       if (!phone || !amount ) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
         if (!amount || amount <= 0) {
            return res.status(400).json({ message: "Invalid amount" });
        }
        const user = await User.findOne({  phone   });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        user.balance += Number(amount);
       await user.save();
       const transaction = new Transaction({
            user_id: user._id,
            phone: user.phone,
            type: "Deposit",
            balance: amount
        });
        await transaction.save();
        res.status(200).json({
            message: "Deposit successful",
            balance: user.balance
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// withdrawal

export const AmountWithdraw = async (req, res) => {
    try {
        const { phone, amount } = req.body;

        if (!phone || !amount ) {
            return res.status(400).json({ message: "Invalid credentials" });
        }
         if ( amount <= 0) {
            return res.status(400).json({ message: "Invalid amount" });
        }

        const user = await User.findOne({ phone });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.balance -= Number(amount);

        await user.save();
       const transaction = new Transaction({
         phone: user.phone,   
        user_id: user._id,           
            type: "Withdraw",
            balance: amount
        });
        await transaction.save();
        res.status(200).json({
            message: "Withdrawal successful",
            balance: user.balance
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};




// change pin 
export const changePin = async (req, res) => {
  try {
    const { phone, password, newPassword } = req.body;
   
    if (!phone || !password || !newPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }
  
    const user = await User.findOne({ phone });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
   
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Old password is incorrect" });
    }
    const isSame = await bcrypt.compare(newPassword, user.password);
    if (isSame) {
      return res.status(400).json({ message: "New password cannot be the same as old password" });
    }
    
    const salt = await bcrypt.genSalt(10);
    const hashedPin = await bcrypt.hash(newPassword, salt);
   
    user.password = hashedPin;
    await user.save();

    res.status(200).json({ message: "Pin changed successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



//mini statement


export const miniStatement = async (req, res) => {
  try {
    const { phone } = req.body;

    
    if (!phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

      const user = await User.findOne({ phone });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }   
    // Get last 5 transactions
    const transaction = await Transaction
     .find({ phone: user.phone })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      balance: user.balance,
       transaction
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// exit
const logout = []
export const exitATM = async (req, res) => {
  try {
     const Home =  req.headers.authorization;
     if (!Home) {
      return res.status(400).json({ message: "Authorization token missing" });
    }
    const token = Home.split(" ")[1];
   logout.push(token);
    return res.status(200).json({
      message: "Thank you for the Visit."
    });
  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
};
//get profile
export const getProfile = async (req, res) => {
  try {
    
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authorization token missing" });
    }

    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, "yourSecretKey");
     const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const transaction = await Transaction
     .find({ phone: user.phone })
      .sort({ createdAt: -1 })
      .limit(5);

    res.status(200).json({
      name: user.name,
      phone: user.phone,  
      email: user.email,
      balance: user.balance,
      transaction 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }   
};




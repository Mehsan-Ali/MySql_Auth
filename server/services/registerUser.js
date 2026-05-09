import pool from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
export const registerUser = async (user) => {
  console.log("Register User");
  try {
    const hashedPassword = await bcrypt.hash(user.password, 10);
    const q = `INSERT INTO users(name,email,mobile,password) values (?,?,?,?)`;
    const values = [user.name, user.email, user.mobile, hashedPassword];
    const [rows] = await pool.query(q, values);
    console.log(rows);
    return { success: true, message: "User registered successfully" };
  } catch (error) {
    console.log(error);
    return { success: false, message: "Internal server error" };
  }
};

export const loginUser = async (email, password) => {
  console.log("Login User");
  try {
    const q = `SELECT * FROM users WHERE email=?`;
    const values = [email];
    const [rows] = await pool.query(q, values);
    if (rows.length === 0) {
      return {
        success: false,
        message: "User is not registered",
      };
    }
    const isMatch = await bcrypt.compare(password, rows[0].password);
    if (!isMatch) {
      return { success: false, message: "Invalid credentials" };
    }
    const token = jwt.sign(
      { id: rows[0].id, email: rows[0].email },
      JWT_SECRET,
      { expiresIn: "1h" },
    );

    return {
      success: true,
      message: "User Login successfully",
      token,
    };
  } catch (error) {
    console.log(error);
    return { status: 500, success: false, message: "Internal server error" };
  }
};

export const getUserFromToken = async (token) => {
  try {
    const decodedToken = await jwt.verify(token, JWT_SECRET);
    console.log(decodedToken.email);
    const q = `SELECT id,name,email,mobile FROM users WHERE id=?`;
    const [rows] = await pool.query(q, [decodedToken.id]);
    if (rows.length === 0) {
      return {
        success: false,
        message: "User is not registered",
      };
    }
    return {
      success: true,
      data: rows[0],
    };
  } catch (error) {
    console.log(error);
    return { success: false, message: "Invalid Token" };
  }
};

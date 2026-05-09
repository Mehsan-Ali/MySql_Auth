import pool from "../config/db.js";

const userTableQuery = `CREATE TABLE IF NOT EXISTS users(
            id int primary key auto_increment,
            name varchar(100) not null,
            email varchar(100) not null unique,
            mobile varchar(15) ,
            password varchar(255) not null,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`;
const postTableQuery = `CREATE TABLE IF NOT EXISTS post(
            id int primary key auto_increment,
            userId int not null,
            title varchar(255) not null,
            content text not null,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`;

const createTable = async (tableName, query) => {
  try {
    const [rows] = await pool.execute(query);
    console.log(`${tableName} table created or already exists`);
  } catch (error) {
    console.error(`Error creating ${tableName}:`, error);
  }
};

export const createAllTable = async () => {
  try {
    await createTable("Users", userTableQuery);
    await createTable("Posts", postTableQuery);
  } catch (error) {
    console.log("Error creating tables", error);
    throw error;
  }
};

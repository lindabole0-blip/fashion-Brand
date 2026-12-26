require("dotenv").config();
const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const PORT = process.env.PORT || 3000;

//middleware
app.use(express.json());

//MySQL connection pool
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});

//Homepage test
app.get("/", (req, res) => {
    res.send("ONDITI Fashion House backend is running!");
});

//Database connection test
app.get("/api/test-db", async (req, res) => {
    try{
        const [results] = await db.query(
            "SELECT DATABASE() AS databaseName"
        );
        res.json({
            success: true,
            message: "Connected to ONDITI MySQL database!",
            database: results[0].databaseName
        });
    }catch (error){
        console.error("Database error:", error.message);
        res.status(500).json({
            success: false,
            message: "Database connection failed."
        });
    }
});
//start server
app.listen(PORT, () => {
    console.log(`ONDITI server running at http://localhost:${PORT}`);
});
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "YOUR_PASSWORD", 
    database: "hotel_db"
});

db.connect(err => {
    if (err) {
        console.error("❌ MySQL Connection Error:", err);
        return;
    }
    console.log("✅ Connected to MySQL");
});

// ============================
// ✅ ADD CUSTOMER
// ============================
app.post("/addCustomer", (req, res) => {
    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const sql = "INSERT INTO Customers (name, email, phone) VALUES (?, ?, ?)";

    db.query(sql, [name, email, phone], (err, result) => {
        if (err) {
            console.error("❌ DB Error:", err);
            return res.status(500).json({ error: err.message });
        }

        res.json({
            message: "Customer Added",
            id: result.insertId
        });
    });
});

// ============================
// ✅ GET ALL CUSTOMERS
// ============================
app.get("/customers", (req, res) => {
    db.query("SELECT * FROM Customers", (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: err.message });
        }
        res.json(result);
    });
});

// ============================
// ✅ ADD BOOKING
// ============================
app.post("/addBooking", (req, res) => {
    const { customer_id, room_id, check_in, check_out } = req.body;

    if (!customer_id || !room_id || !check_in || !check_out) {
        return res.status(400).json({ error: "All fields required" });
    }

    const sql = `
        INSERT INTO Bookings (customer_id, room_id, check_in, check_out)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [customer_id, room_id, check_in, check_out], (err) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: err.message });
        }

        res.json({ message: "Booking Created" });
    });
});

// ============================
// ✅ GET ALL BOOKINGS (JOIN)
// ============================
app.get("/bookings", (req, res) => {
    const sql = `
        SELECT c.customer_id, c.name, r.room_type, b.check_in, b.check_out
        FROM Bookings b
        JOIN Customers c ON b.customer_id = c.customer_id
        JOIN Rooms r ON b.room_id = r.room_id
    `;

    db.query(sql, (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: err.message });
        }

        res.json(result);
    });
});

// ============================
// 🔥 GET BOOKINGS BY CUSTOMER ID
// ============================
app.get("/booking/:id", (req, res) => {
    const id = req.params.id;

    const sql = `
        SELECT c.name, r.room_type, b.check_in, b.check_out
        FROM Bookings b
        JOIN Customers c ON b.customer_id = c.customer_id
        JOIN Rooms r ON b.room_id = r.room_id
        WHERE c.customer_id = ?
    `;

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: err.message });
        }

        res.json(result);
    });
});

// ============================
// 🚀 START SERVER
// ============================
app.listen(3000, () => {
    console.log("🚀 Server running on http://localhost:3000");
});
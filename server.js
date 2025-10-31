const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const Contact = require("./models/Contact");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // Serve frontend files

// ✅ Connect to MongoDB
mongoose
    .connect("mongodb://127.0.0.1:27017/contact_manager", {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => console.log("✅ MongoDB Connected"))
    .catch((err) => console.error(err));

// ➕ Add new contact
app.post("/api/contacts", async (req, res) => {
    try {
        const contact = new Contact(req.body);
        await contact.save();
        res.status(201).json(contact);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 📋 Get all contacts
app.get("/api/contacts", async (req, res) => {
    const contacts = await Contact.find();
    res.json(contacts);
});

// ✏️ Update contact
app.put("/api/contacts/:id", async (req, res) => {
    try {
        const updated = await Contact.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 🗑️ Delete contact
app.delete("/api/contacts/:id", async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);
        res.json({ message: "Contact deleted" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 🌐 Start server
const PORT = 5500;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

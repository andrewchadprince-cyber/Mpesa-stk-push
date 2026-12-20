const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
res.send("M-Pesa STK Push Server is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
console.log("Server running on port ${PORT}");
});

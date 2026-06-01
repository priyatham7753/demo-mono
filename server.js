const express = require("express");

const app = express();

app.use(express.static("public"));

app.get("/health", (req, res) => {
    res.send("Application Healthy");
});

app.get("/api/users", (req, res) => {
    res.json([
        {
            id: 1,
            name: "Priyatham Sai"
        },
        {
            id: 2,
            name: "AWS Engineer"
        },
        {
            id: 3,
            name: "Auto Scaling Demo User"
        }
    ]);
});

app.listen(80, () => {
    console.log("Application running on Port 80");
});
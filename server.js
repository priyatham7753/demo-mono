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


app.get("/stress", (req, res) => {

    let count = 0;

    for (let i = 0; i < 1000000000; i++) {
        count += i;
    }

    res.send("CPU Load Generated");
});

app.listen(80, () => {
    console.log("Application running on Port 80");
});



//temp testing
import express from 'express';

const app = express();

app.get("/health", (req, res) => {
    res.json({ status: "OK" });
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>CI/CD Dashboard</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    text-align: center;
                    margin-top: 100px;
                    background: #f4f6f8;
                }

                .container {
                    background: white;
                    padding: 40px;
                    margin: auto;
                    width: 500px;
                    border-radius: 10px;
                    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
                }

                h1 {
                    color: #2c3e50;
                }

                .success {
                    color: green;
                    font-weight: bold;
                }
            </style>
        </head>

        <body>
            <div class="container">
                <h1>CI/CD Dashboard</h1>
                <p class="success">Application deployed successfully!</p>
                <p>Jenkins + GitHub Actions</p>
                <p>Build → Test → Deploy</p>
            </div>
        </body>
        </html>
    `);
});

app.get("/health", (req, res) => {
    res.json({
        status: "healthy",
        message: "Application is running"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

module.exports = app;
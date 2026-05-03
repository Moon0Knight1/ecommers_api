require("dotenv").config();

const express = require("express");
const AppDataSource = require("./db");

const app = express();

app.use(express.json());

const userRoutes = require("./routes/userRoutes");
app.use(userRoutes);

// Only start server if NOT running tests
if (process.env.NODE_ENV !== "test") {

    AppDataSource.initialize()
    .then(() => {

        console.log("Database Connected");

        app.listen(process.env.PORT, () => {
            console.log(`Server Running On Port ${process.env.PORT}`);
        });

    })
    .catch((err) => {
        console.log(err);
    });
}

module.exports = app;
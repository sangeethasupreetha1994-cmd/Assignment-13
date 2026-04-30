const express = require("express");
const app = express();
require("dotenv").config();
const dbConnection = require("./config/dbConnection");
const itemRoutes = require("./routes/itemRoutes");

app.use(express.json());
app.use("/items", itemRoutes);

dbConnection();
app.listen(process.env.PORT, () => {
    console.log(`Server up and running ${process.env.PORT}`)
});
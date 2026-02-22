require("dotenv").config();

const express = require("express");
const cors = require("cors");
require("./config/mongo");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/characters", require("./routes/characters"));

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});
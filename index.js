require("dotenv").config({ path: require("path").join(__dirname, ".env") });

const express = require("express");
const app = express();
const cors = require("cors");

const { UserModel } = require("./db");

app.use(cors());
app.use(express.json());

const rootRouter = require("./routes/index");

app.use("/api/v1", rootRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`backend running on port ${PORT}`));

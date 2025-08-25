const express = require("express");
require("dotenv").config();
const route = require("./routes/index_routes");

const PORT = process.env.PORT ?? 3030;

const app = express();
app.use(express.json());
app.use("/", route);

app.listen(PORT, () =>
  console.log(`Server started at: http://localhost:${PORT}`)
);

const express = require("express");
require("dotenv").config();
const indexRouter = require("./routes/index_routes");
const app = express();
app.use(express.json());

const PORT = process.env.PORT ?? 3030;


app.use("/api", indexRouter);

app.listen(PORT, () =>
  console.log(`Server started at: http://localhost:${PORT}`)
);

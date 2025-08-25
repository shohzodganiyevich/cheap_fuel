const db = require("./../config/db.config");

const createFuelType = (req, res) => {
  const { name } = req.body;
  db.query(
    `INSERT INTO fuel_types (name) VALUES(?)`,
    [name],
    (error, result) => {
      if (error) {
        console.log("Yangi yoqilg'i turini qo'shishda xatolik");
        return res.status(500).json({
          message: "Error adding new Fuel Type",
          error: "Internal Server Error",
        });
      }
      console.log(result);
      res.status(201).json({
        message: "New Fuel Type added",
        id: result.insertId,
      });
    }
  );
};

module.exports = { createFuelType };

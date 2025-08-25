const db = require("../config/db.config");

const createGasStation = (req, res) => {
  const { name } = req.body;
  db.query(
    `INSERT INTO gas_station (name) VALUES (?)`,
    [name],
    (error, results) => {
      if (error) {
        console.log("Yangi yoqilg'i turini qo'shishda xatolik");
        return res.status(500).json({
          message: "Error adding new Fuel Type",
          error: "Internal Server Error",
        });
      }
      console.log(results);
      res.status(201).json({
        message: "New Fuel Type added",
        id: results.insertId,
      });
    }
  );
};

const getAllGasStation = (req, res) => {
  db.query(`SELECT * FROM gas_station`, (error, results) => {
    if (error) {
      console.log("Barcha yoqilg'i turini olishda xatolik");
      return res.status(500).json({
        message: "Error getting all Fuel Types",
        error: "Internal Server Error",
      });
    }
    res.status(201).json({
      message: "Success",
      data: results,
    });
  });
};

const getGasStationById = (req, res) => {
  const { id } = req.params;
  db.query(`SELECT * FROM fuel_types WHERE id=?`, [id], (error, result) => {
    if (error) {
      console.log("Yoqilg'i turini olishda xatolik");
      return res.status(500).json({
        message: "Error getting Fuel Type",
        error: "Internal Server Error",
      });
    }
    res.status(201).json({
      message: "Success",
      data: result,
    });
  });
};

const updateGasStationById = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  db.query(
    `UPDATE fuel_types set name=? WHERE id=?`,
    [name, id],
    (error, result) => {
      if (error) {
        console.log("Yoqilg'i turini yangilashda xatolik");
        return res.status(500).json({
          message: "Error updating Fuel Type",
          error: "Internal Server Error",
        });
      }
      res.status(201).json({
        message: "Fuel Type updated Successfully",
        id,
      });
    }
  );
};

const deleteGasStationById = (req, res) => {
  const { id } = req.params;
  db.query(`DELETE FROM fuel_types WHERE id=?`, [id], (error, result) => {
    if (error) {
      console.log("Yoqilg'i turini yangilashda xatolik");
      return res.status(500).json({
        message: "Error updating Fuel Type",
        error: "Internal Server Error",
      });
    }
    res.status(201).json({
      message: "Fuel Type deleted Successfully",
      id,
    });
  });
};

const findGasStationByAny = (req, res) => {
  const { id } = req.query;
  const searchTerm = `%${name}%`;
  db.query(
    `SELECT * FROM gas_station_branch gsb LEFT JOIN gas_station gs on gs.id=gsb.gas_station_id WHERE gs.name like ?`,
    [searchTerm],
    (error, result) => {
      if (error) {
        console.log("Yoqilg'i turini qidirishda xatolik");
        return res.status(500).json({
          message: "Error finding Fuel Type",
          error: "Internal Server Error",
        });
      }
      res.status(201).json(result);
    }
  );
};


module.exports = { createGasStation, findGasStationByAny, getAllGasStation };

const db = require("../config/db.config");

const createGasStationBranch = (req, res) => {
  const { name, address, location, phone_number } = req.body;
  db.query(
    `INSERT INTO gas_station_branch (name) VALUES (?,?,?,?)`,
    [name, address, location, phone_number],
    (error, results) => {
      if (error) {
        console.log("Gas Station turini qo'shishda xatolik");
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

const getAllGasStationBranch = (req, res) => {
  db.query(`SELECT * FROM fuel_types`, (error, results) => {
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

const getGasStationBranchById = (req, res) => {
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

const updateGasStationBranchById = (req, res) => {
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

const deleteGasStationBranchById = (req, res) => {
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

const findGasStationBranchByAny = (req, res) => {
  const { name, address, location, phone_number } = req.query;
  let where = "true";
  if (name) {
    where += ` and name like '%${name}%'`;
  }
  if (address) {
    where += ` and name like '%${name}%'`;
  }
  if (location) {
    where += ` and name like '%${name}%'`;
  }
  if (phone_number) {
    where += ` and name like '%${name}%'`;
  }
  if (where == "true") {
    return res.status(400).json({
      message: "Qidiruv parametrini kiriting",
    });
  }
  db.query(
    `SELECT * FROM gas_station_branch WHERE name like ? `,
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

const findGasStationBranchByGasStation = (req, res) => {
  const { id } = req.query;
  const searchTerm = `%${id}%`;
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

module.exports = { createGasStationBranch, findGasStationBranchByGasStation };

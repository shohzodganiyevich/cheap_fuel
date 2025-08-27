const db = require("../config/db.config");

const getGasStationBranch = (req, res) => {
  db.query(`SELECT * FROM gas_station_branch`, (error, result) => {
    if (error) {
      return res.status(400).json({
        message: "Malumot olishda xatolik!",
        error: error,
      });
    }
    res.status(201).json({
      message: "Malumot olindi!",
      result: result,
    });
  });
};

const createGasStationBranch = (req, res) => {
  const { name, gas_station_id, address, location, phone_number } = req.body;
  db.query(
    `INSERT INTO gas_station_branch(gas_station_id,name,address,location,phone_number) VALUES (?,?,?,?,?)`,
    [gas_station_id, name, address, location, phone_number],
    (error, result) => {
      if (error) {
        return res.status(401).json({
          message: "Malumot qo'shishda xatolik",
          error: error,
        });
      }
      console.log(result);
      res.status(201).json({
        message: "Yangi malumot qo'shildi!",
        id: result.insertId,
      });
    }
  );
};

const updateGasStationBranch = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  db.query(
    `UPDATE gas_station_branch SET name=? WHERE id=?`,
    [name, id],
    (error, result) => {
      if (error) {
        return res.status(401).json({
          message: "Ma'lumot o'zartrishda xatolik!",
          error: error,
        });
      }
      res.status(201).json({
        message: "Ma'lumot o'zgartrildi!",
      });
    }
  );
};

const deleteGasStationBranch = (req, res) => {
  const { id } = req.params;
  db.query(
    `DELETE FROM gas_station_branch WHERE id=?`,
    [id],
    (error, result) => {
      if (error) {
        return res
          .status(401)
          .json({ message: "Malumotlarni o'chirishda xatolik!", error: error });
      }
      res.status(201).json({ message: "Malumot o'chirildi!", result: result });
    }
  );
};

module.exports = {
  getGasStationBranch,
  createGasStationBranch,
  updateGasStationBranch,
  deleteGasStationBranch,
};

const db = require("./../config/db.config");

const getGasStationFuelType = (req, res) => {
  db.query(`SELECT * FROM gas_station_fuel_type`, (error, result) => {
    if (error) {
      return res.status(401).json({
        message: "Malumot olishda xatolik!",
        error: error,
      });
    }
    res.status(201).json({
      message: "Ma'lumot olindi!",
      result,
    });
  });
};

const createGasStationFuelType = (req, res) => {
  const { gas_station_branch_id, fuel_type_id, price, is_exists } = req.body;
  db.query(
    `INSERT INTO gas_station_fuel_type(gas_station_branch_id,fuel_type_id,price,is_exists) VALUES(?,?,?,?)`,
    [gas_station_branch_id, fuel_type_id, price, is_exists],
    (error, result) => {
      if (error) {
        return res
          .status(401)
          .json({ message: "Ma'lumot qo'shishda xatolik!", error });
      }
      res
        .status(201)
        .json({ message: "Ma'lumot qo'shildi!", result: result.insertId });
    }
  );
};

const updateGasStationFuelType = (req, res) => {
  const { id } = req.params;
  const { price } = req.body;
  db.query(
    `UPDATE gas_station_fuel_type SET price=? WHERE id=?`,
    [price, id],
    (error, result) => {
      if (error) {
        return res
          .status(401)
          .json({ message: "Ma'lumot o'zgartrishda xatolik!", error });
      }
      res.status(201).json({ message: "Ma'lumot o'zartrildi!", result });
    }
  );
};

const deleteGasStationFuelType = (req, res) => {
  const { id } = req.params;
  db.query(
    `DELETE FROM gas_station_fuel_type WHERE id=?`,
    [id],
    (error, result) => {
      if (error) {
        return res
          .status(401)
          .json({ message: "Ma'lumot o'chirishda xatolik!", error });
      }
      res.status(201).json({ message: "Malumot o'chirildi!", result });
    }
  );
};
module.exports = {
  getGasStationFuelType,
  createGasStationFuelType,
  updateGasStationFuelType,
  deleteGasStationFuelType,
};

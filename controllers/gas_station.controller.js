const db = require("./../config/db.config");

const getGasStation = (req, res) => {
  db.query(`SELECT * FROM gas_station`, (error, result) => {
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

const createGasStation = (req, res) => {
  const { name } = req.body;
  db.query(
    `INSERT INTO gas_station(name) VALUES(?)`,
    [name],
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

const updateGasStation = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  db.query(
    `UPDATE gas_station SET name=? WHERE id=?`,
    [name, id],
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

const deleteGasStation = (req, res) => {
  const { id } = req.params;
  db.query(`DELETE FROM gas_station WHERE id=?`, [id], (error, result) => {
    if (error) {
      return res
        .status(401)
        .json({ message: "Ma'lumot o'chirishda xatolik!", error });
    }
    res.status(201).json({ message: "Malumot o'chirildi!", result });
  });
};
module.exports = {
  getGasStation,
  createGasStation,
  updateGasStation,
  deleteGasStation,
};

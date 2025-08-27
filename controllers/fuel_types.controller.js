const db = require("../config/db.config");

const getFuelTypes = (req, res) => {
  db.query(`SELECT * FROM fuel_types`, (error, result) => {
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

const createFuelTypes = (req, res) => {
  const { name } = req.body;
  db.query(
    `INSERT INTO fuel_types(name) VALUES (?)`,
    [name],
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

const updateFuelTypes = (req, res) => {
  const { id } = req.params;
  const { name } = req.body;
  db.query(
    `UPDATE fuel_types SET name=? WHERE id=?`,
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

const deleteFuelTypes = (req, res) => {
  const { id } = req.params;
  db.query(`DELETE FROM fuel_types WHERE id=?`, [id], (error, result) => {
    if (error) {
      return res
        .status(401)
        .json({ message: "Malumotlarni o'chirishda xatolik!", error: error });
    }
    res.status(201).json({ message: "Malumot o'chirildi!", result: result });
  });
};

module.exports = {
  getFuelTypes,
  createFuelTypes,
  updateFuelTypes,
  deleteFuelTypes,
};

const router = require("express").Router();

const {
  getGasStation,
  createGasStation,
  updateGasStation,
  deleteGasStation,
} = require("./../controllers/gas_station.controller");

router.get("/", getGasStation);
router.post("/", createGasStation);
router.patch("/:id", updateGasStation);
router.delete("/:id", deleteGasStation);

module.exports = router;

const router = require("express").Router();
const {
  getGasStationFuelType,
  createGasStationFuelType,
  updateGasStationFuelType,
  deleteGasStationFuelType,
} = require("./../controllers/gas_station_fuel_type.controller");

router.get("/", getGasStationFuelType);
router.post("/", createGasStationFuelType);
router.patch("/:id", updateGasStationFuelType);
router.delete("/:id", deleteGasStationFuelType);

module.exports = router;

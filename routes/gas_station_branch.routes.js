const router = require("express").Router();
const {
  getGasStationBranch,
  createGasStationBranch,
  updateGasStationBranch,
  deleteGasStationBranch,
} = require("./../controllers/gas_station_branch.controller");

router.get("/", getGasStationBranch);
router.post("/", createGasStationBranch);
router.patch("/:id", updateGasStationBranch);
router.delete("/:id", deleteGasStationBranch);

module.exports = router;

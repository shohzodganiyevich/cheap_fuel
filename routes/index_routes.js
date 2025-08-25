const { createFuelType , findFuelTypeByAny} = require("./fuel_types.routes");
const { createGasStation, getAllGasStation } = require("./gas_station.routes");
const { createGasStationBranch, findGasStationBranchByAny, findGasStationBranchByGasStation } = require("./gas_station_branch_routes");

const route = require("express").Router();

route.post("/fueltypes", createFuelType);
route.get("/fueltypes/find", findFuelTypeByAny);
route.post("/gasstationbranch/", createGasStationBranch);
route.get("/gasstationbranch/findByStation", findGasStationBranchByGasStation);
route.post("/gasstation", createGasStation);
route.get("/gasstation", getAllGasStation);

module.exports = route;

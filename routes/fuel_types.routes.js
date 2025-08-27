const router = require("express").Router();
const {
  getFuelTypes,
  createFuelTypes,
  updateFuelTypes,
  deleteFuelTypes,
} = require("./../controllers/fuel_types.controller");

router.get("/", getFuelTypes);
router.post("/", createFuelTypes);
router.patch("/:id", updateFuelTypes);
router.delete("/:id", deleteFuelTypes);

module.exports = router;

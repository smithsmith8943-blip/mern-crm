const express = require("express");
const { protect } = require("../middleware/Auth");
const { validateCustomer } = require("../middleware/validate");
const {
  getCustomers, addCustomer, updateCustomer, deleteCustomer,
} = require("../controllers/CustomerController");

const router = express.Router();

router.use(protect);
router.get("/", getCustomers);
router.post("/", validateCustomer, addCustomer);
router.put("/:id", validateCustomer, updateCustomer);
router.delete("/:id", deleteCustomer);

module.exports = router;
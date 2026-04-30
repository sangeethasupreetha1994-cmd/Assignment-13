const express = require("express");

const router = express.Router();

const itemController = require("../controllers/itemController");

// INSERT ONE
// POST http://localhost:8080/items/create
router.post("/create", itemController.createItem);

// INSERT MANY
// POST http://localhost:8080/items/createMany
router.post("/createMany", itemController.createManyItems);

// FIND ALL
// GET http://localhost:8080/items
router.get("/", itemController.getAllItems);

// FIND ONE
// GET http://localhost:8080/items/Laptop
router.get("/:name", itemController.getOneItem);

// UPDATE ONE
// PUT http://localhost:8080/items/Laptop
router.put("/:name", itemController.updateOneItem);

// UPDATE MANY
// PUT http://localhost:8080/items/category/Electronics
router.put("/category/:category", itemController.updateManyItems);

// DELETE ONE
// DELETE http://localhost:8080/items/Laptop
router.delete("/:name", itemController.deleteOneItem);

// DELETE MANY
// DELETE http://localhost:8080/items/category/Electronics
router.delete("/category/:category", itemController.deleteManyItems);

module.exports = router;
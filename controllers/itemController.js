const itemModel = require("../models/itemModel");

// 1 INSERT ONE
const createItem = async (req, res) => {
  try {
    const item = await itemModel.create(req.body);

    return res.status(201).json(item);
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

// 2 INSERT MANY
const createManyItems = async (req, res) => {
  try {
    const items = await itemModel.insertMany(req.body);

    return res.status(201).json(items);
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

// 3 FIND ALL
const getAllItems = async (req, res) => {
  try {
    const items = await itemModel.find();

    return res.status(200).json(items);
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

// 4 FIND ONE
const getOneItem = async (req, res) => {
  try {
    const item = await itemModel.findOne({
      name: req.params.name
    });

    if (!item) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    return res.status(200).json(item);
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

// 5 UPDATE ONE
const updateOneItem = async (req, res) => {
  try {
    const item = await itemModel.updateOne(
      { name: req.params.name },
      { $set: req.body }
    );

    return res.status(200).json(item);
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

// 6 UPDATE MANY
const updateManyItems = async (req, res) => {
  try {
    const items = await itemModel.updateMany(
      { category: req.params.category },
      { $set: req.body }
    );

    return res.status(200).json(items);
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

// 7 DELETE ONE
const deleteOneItem = async (req, res) => {
  try {
    const item = await itemModel.deleteOne({
      name: req.params.name
    });

    return res.status(200).json(item);
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

// 8 DELETE MANY
const deleteManyItems = async (req, res) => {
  try {
    const items = await itemModel.deleteMany({
      category: req.params.category
    });

    return res.status(200).json(items);
  } catch (err) {
    return res.status(500).json({
      message: "Internal Server Error"
    });
  }
};

module.exports = {
  createItem,
  createManyItems,
  getAllItems,
  getOneItem,
  updateOneItem,
  updateManyItems,
  deleteOneItem,
  deleteManyItems
};
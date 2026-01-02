const express = require("express");
const User = require("../models/User");
const router = express.Router();

<<<<<<< HEAD
=======
// CREATE
router.post("/create", async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});

// READ
>>>>>>> a23b2dd8653e7531d4b42c542f552cc5e7985b93
router.get("/", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

<<<<<<< HEAD
router.post("/", async (req, res) => {
  const user = await User.create(req.body);
  res.json(user);
});
// UPDATE user
router.put("/:id", async (req, res) => {
  const updatedUser = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updatedUser);
});


router.delete("/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;

=======
// UPDATE
router.put("/update/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body);
  res.json(user);
});

// DELETE
router.delete("/delete/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User Deleted" });
});

module.exports = router;
>>>>>>> a23b2dd8653e7531d4b42c542f552cc5e7985b93

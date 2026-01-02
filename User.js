const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
<<<<<<< HEAD
=======
  email: String,
>>>>>>> a23b2dd8653e7531d4b42c542f552cc5e7985b93
  age: Number
});

module.exports = mongoose.model("User", UserSchema);

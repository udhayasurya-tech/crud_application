const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
<<<<<<< HEAD
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"));

app.use("/api/users", userRoutes);

=======

// ✅ ADD THIS LINE (IMPORT ROUTES)
const userRoutes = require("./routes/userRoutes");

const app = express();

// ✅ MIDDLEWARE
app.use(cors());
app.use(express.json());

// ✅ CONNECT ROUTES HERE
app.use("/users", userRoutes);

// ✅ MONGODB CONNECTION
mongoose
  .connect("mongodb://127.0.0.1:27017/merncrud")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ✅ START SERVER
>>>>>>> a23b2dd8653e7531d4b42c542f552cc5e7985b93
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

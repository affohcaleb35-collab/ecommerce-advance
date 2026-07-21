const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const FILE = "./products.json";

// READ PRODUCTS
app.get("/products", (req, res) => {
  const data = JSON.parse(fs.readFileSync(FILE));
  res.json(data);
});

// ADD PRODUCT
app.post("/products", (req, res) => {
  const products = JSON.parse(fs.readFileSync(FILE));
  products.push(req.body);
  fs.writeFileSync(FILE, JSON.stringify(products, null, 2));
  res.json({ message: "Product added" });
});

// DELETE PRODUCT
app.delete("/products/:id", (req, res) => {
  let products = JSON.parse(fs.readFileSync(FILE));
  products = products.filter(p => p.id != req.params.id);
  fs.writeFileSync(FILE, JSON.stringify(products, null, 2));
  res.json({ message: "Deleted" });
});

// LOGIN
const ADMIN = {
  username: "admin",
  password: "1234"
};

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN.username && password === ADMIN.password) {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

// PORT FIX FOR RENDER
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running"));
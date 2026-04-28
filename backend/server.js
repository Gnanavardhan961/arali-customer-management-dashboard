const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let customers = [];
let currentId = 1;

// Add customer
app.post("/customers", (req, res) => {
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newCustomer = {
    id: currentId++,
    name,
    email,
    phone,
  };

  customers.push(newCustomer);

  res.status(201).json(newCustomer);
});

// Get all customers
app.get("/customers", (req, res) => {
  res.json(customers);
});

// Delete customer
app.delete("/customers/:id", (req, res) => {
  const id = parseInt(req.params.id);

  customers = customers.filter((customer) => customer.id !== id);

  res.json({ message: "Customer deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
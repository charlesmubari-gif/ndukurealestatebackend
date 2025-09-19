import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Dummy data
let properties = [
  { id: 1, name: "Kileleshwa Apartment", status: "For Rent", price: "KES 90,000" },
  { id: 2, name: "Karen Mansion", status: "For Sale", price: "KES 85M" },
];

let leads = [
  { id: 1, name: "John Doe", inquiry: "Interested in Kileleshwa Apartment" },
  { id: 2, name: "Mary Wanjiku", inquiry: "Asking about Karen Mansion" },
];

// Routes
app.get("/api/properties", (req, res) => res.json(properties));

app.post("/api/properties", (req, res) => {
  const newProp = { id: properties.length + 1, ...req.body };
  properties.push(newProp);
  res.json(newProp);
});

app.get("/api/leads", (req, res) => res.json(leads));

app.post("/api/leads", (req, res) => {
  const newLead = { id: leads.length + 1, ...req.body };
  leads.push(newLead);
  res.json(newLead);
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on port ${PORT}`));

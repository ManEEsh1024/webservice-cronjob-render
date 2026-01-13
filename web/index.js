require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
app.use(cors());
app.use(express.json());

/**
 * Health endpoint (cron hits this)
 */
app.get("/health", (req, res) => {
  res.json({ status: "alive", time: new Date() });
});

/**
 * Fake payment order
 */
app.post("/create-order", (req, res) => {
  const { amount } = req.body;

  res.json({
    orderId: `order_${uuidv4()}`,
    amount,
    status: "created"
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Web service running on ${PORT}`)
);

// routes/paymentRoutes.js
const express = require("express");
const router = express.Router();
const sendEmail = require("../utils/sendEmail");

router.post("/payment", async (req, res) => {
  const { name, product, phoneNumber, paymentMethod, amount } = req.body;

  try {
    // Validate required fields
    if (!name || !product || !phoneNumber || !paymentMethod || !amount) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // Send order confirmation email asynchronously (non-blocking)
    sendEmail(
      process.env.EMAIL_USER, // send to admin (you)
      "New Order Received",
      `Name: ${name}\nProduct: ${product}\nPhone: ${phoneNumber}\nPayment Method: ${paymentMethod}\nAmount: Rs ${amount}`
    ).catch(err => {
      console.error("Email sending failed (non-critical):", err);
    });

    res.json({ success: true, message: "Order received" });
  } catch (error) {
    console.error("Order error:", error);
    res.status(500).json({ success: false, message: "Order failed", error: error.message });
  }
});

module.exports = router;

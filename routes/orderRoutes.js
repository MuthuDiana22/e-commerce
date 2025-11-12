const express = require('express');
const router = express.Router();

// temporary order route
router.get('/', (req, res) => {
  res.send("Order routes working ✅");
});

module.exports = router;

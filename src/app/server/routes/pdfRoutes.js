// server/routes/pdfRoutes.js
const express = require('express');
const router = express.Router();
const path = require('path');

router.get('/pdfs/:filename', (req, res) => {
  const filename = req.params.filename;
  const filePath = path.join(__dirname, '../../assets/', filename);
  
  res.sendFile(filePath, (err) => {
    if (err) {
      console.error(err);
      res.status(404).send('File not found.');
    }
  });
});

module.exports = router;
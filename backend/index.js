const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();
const app = express();

app.use(cors());
app.use(express.json());

// Get all products
app.get('/api/products', async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// Validate a coupon
app.post('/api/coupon/validate', async (req, res) => {
  const { code } = req.body;
  try {
    const coupon = await prisma.coupon.findUnique({
      where: { code },
    });
    if (coupon && coupon.isActive) {
      res.json({ valid: true, discountPercent: coupon.discountPercent });
    } else {
      res.json({ valid: false, error: 'Invalid or expired coupon' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to validate coupon' });
  }
});

// Get recent letters/conversations
app.get('/api/letters', async (req, res) => {
  try {
    const letters = await prisma.letter.findMany({
      orderBy: { createdAt: 'desc' },
      take: 20
    });
    res.json(letters);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch letters' });
  }
});

// Post a new letter
app.post('/api/letters', async (req, res) => {
  const { sender, content } = req.body;
  try {
    const newLetter = await prisma.letter.create({
      data: { sender, content },
    });
    res.status(201).json(newLetter);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create letter' });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

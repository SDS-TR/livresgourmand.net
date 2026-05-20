require('dotenv').config();
const express = require('express');
const cors = require('cors');
const paymentController = require('./controllers/paymentController');

const app = express();

app.use(cors());

app.post(
  '/api/payments/webhook',
  express.raw({ type: 'application/json' }),
  paymentController.webhook
);

app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/ouvrages', require('./routes/productRoutes'));
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/avis', require('./routes/avisRoutes'));
app.use('/api/commentaires', require('./routes/commentaireRoutes'));
app.use('/api/listes-cadeaux', require('./routes/giftListRoutes'));
app.use('/api/payments', require('./routes/paymentRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));

app.listen(process.env.PORT, () => {
  console.log(`Serveur lancé sur port ${process.env.PORT}`);
});

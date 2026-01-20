const express = require('express');
const cors = require('cors');
const path = require('path');

const userService = require('./api/userService');
const orderService = require('./api/orderService');
const analyticsService = require('./api/analyticsService');
const settings = require('./config/settings');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// API Routes
app.get('/api/settings', (req, res) => {
  res.json(settings);
});

app.get('/api/dashboard', (req, res) => {
  const data = analyticsService.getDashboardData();
  res.json(data);
});

app.get('/api/users', (req, res) => {
  res.json(userService.getAllUsers());
});

app.post('/api/users/validate', (req, res) => {
  const result = userService.validateUserRegistration(req.body);
  res.json(result);
});

app.get('/api/orders', (req, res) => {
  res.json(orderService.getAllOrders());
});

app.post('/api/orders/:id/discount', (req, res) => {
  const { discountCode } = req.body;
  const order = orderService.getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ error: 'Order not found' });
  }
  const result = orderService.applyDiscount(order, discountCode);
  res.json(result);
});

app.get('/api/analytics/clv/:customerId', (req, res) => {
  const orders = orderService.getAllOrders();
  const clv = analyticsService.calculateCustomerLifetimeValue(
    req.params.customerId,
    orders,
    settings
  );
  res.json(clv);
});

app.listen(PORT, () => {
  console.log(`
  ╔═══════════════════════════════════════════════════════════╗
  ║                                                           ║
  ║   🚀 InsightHub Dashboard is running!                     ║
  ║                                                           ║
  ║   Local:  http://localhost:${PORT}                          ║
  ║                                                           ║
  ║   ${settings.demoConfig ? `Presented to: ${settings.demoConfig.presentedTo}` : 'Ready for Copilot demo'}
  ║                                                           ║
  ╚═══════════════════════════════════════════════════════════╝
  `);
});

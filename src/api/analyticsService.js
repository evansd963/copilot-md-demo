// Analytics service for InsightHub
// Provides business intelligence calculations and dashboard data

function calculateCustomerLifetimeValue(customerId, orders, config) {
  const customerOrders = orders.filter(o => o.customerId === customerId);
  if (customerOrders.length === 0) return { clv: 0, confidence: 'none' };
  
  const orderValues = customerOrders.map(o => o.items.reduce((sum, i) => sum + (i.price * i.quantity), 0));
  const avgOrderValue = orderValues.reduce((a, b) => a + b, 0) / orderValues.length;
  
  const orderDates = customerOrders.map(o => new Date(o.date)).sort((a, b) => a - b);
  const daysBetweenOrders = orderDates.slice(1).map((d, i) => (d - orderDates[i]) / (1000 * 60 * 60 * 24));
  const avgDaysBetween = daysBetweenOrders.length > 0 
    ? daysBetweenOrders.reduce((a, b) => a + b, 0) / daysBetweenOrders.length 
    : 365;
  
  const purchaseFrequency = 365 / avgDaysBetween;
  const projectedLifespanYears = config.avgCustomerLifespanYears || 3;
  const clv = avgOrderValue * purchaseFrequency * projectedLifespanYears;
  
  const confidence = customerOrders.length >= 10 ? 'high' : customerOrders.length >= 3 ? 'medium' : 'low';
  
  return { clv: Math.round(clv * 100) / 100, confidence, ordersAnalysed: customerOrders.length };
}

function getDashboardData() {
  const orderService = require('./orderService');
  const userService = require('./userService');
  
  const orders = orderService.getAllOrders();
  const users = userService.getAllUsers();
  
  const totalRevenue = orders
    .filter(o => o.status === 'completed')
    .reduce((sum, o) => sum + o.total, 0);
  
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  
  const avgOrderValue = totalRevenue / completedOrders;
  
  const revenueByMonth = {};
  orders.forEach(order => {
    const month = order.date.substring(0, 7);
    revenueByMonth[month] = (revenueByMonth[month] || 0) + order.total;
  });
  
  return {
    kpis: {
      totalRevenue: totalRevenue,
      totalUsers: users.length,
      pendingOrders: pendingOrders,
      completedOrders: completedOrders,
      avgOrderValue: Math.round(avgOrderValue * 100) / 100
    },
    revenueByMonth: revenueByMonth,
    recentOrders: orders.slice(-5).reverse()
  };
}

function calculateGrowthRate(current, previous) {
  // TODO: Implement growth rate calculation
}

function predictNextMonthRevenue(historicalData) {
  // TODO: Implement simple prediction
}

module.exports = {
  calculateCustomerLifetimeValue,
  getDashboardData,
  calculateGrowthRate,
  predictNextMonthRevenue
};

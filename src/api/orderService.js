// Order processing service for InsightHub
// Handles order management, discounts, and calculations

const orders = [
  {
    id: 'ORD001',
    customerId: 'USR001',
    date: '2024-01-15',
    items: [
      { name: 'Analytics Pro License', price: 299, quantity: 1 },
      { name: 'Support Package', price: 99, quantity: 1 }
    ],
    total: 398,
    status: 'completed'
  },
  {
    id: 'ORD002',
    customerId: 'USR001',
    date: '2024-03-20',
    items: [
      { name: 'Analytics Pro License', price: 299, quantity: 2 },
      { name: 'Training Workshop', price: 450, quantity: 1 }
    ],
    total: 1048,
    status: 'completed'
  },
  {
    id: 'ORD003',
    customerId: 'USR002',
    date: '2024-02-10',
    items: [
      { name: 'Basic Dashboard', price: 149, quantity: 1 }
    ],
    total: 149,
    status: 'completed'
  },
  {
    id: 'ORD004',
    customerId: 'USR003',
    date: '2024-04-05',
    items: [
      { name: 'Analytics Pro License', price: 299, quantity: 1 },
      { name: 'Custom Integration', price: 850, quantity: 1 }
    ],
    total: 1149,
    status: 'pending'
  },
  {
    id: 'ORD005',
    customerId: 'USR001',
    date: '2024-05-12',
    items: [
      { name: 'Enterprise Upgrade', price: 999, quantity: 1 }
    ],
    total: 999,
    status: 'completed'
  }
];

function getAllOrders() {
  return orders;
}

function getOrderById(id) {
  return orders.find(o => o.id === id);
}

function getOrdersByCustomer(customerId) {
  return orders.filter(o => o.customerId === customerId);
}

// IMPORTANT: This function has a bug - see if Copilot can find it!
function applyDiscount(order, discountCode) {
  const discounts = {
    'SUMMER20': { type: 'percentage', value: 20 },
    'FLAT50': { type: 'fixed', value: 50 },
    'VIP': { type: 'percentage', value: 15 },
    'WELCOME10': { type: 'percentage', value: 10 }
  };
  
  const discount = discounts[discountCode];
  if (!discount) return order;
  
  let newTotal;
  if (discount.type === 'percentage') {
    newTotal = order.total * (discount.value / 100);  // BUG: Should subtract from 1!
  } else {
    newTotal = order.total - discount.value;
  }
  
  return { ...order, total: newTotal, discountApplied: discountCode };
}

function calculateOrderTotal(items) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    total = total + items[i].price * items[i].quantity;
  }
  return total;
}

module.exports = {
  getAllOrders,
  getOrderById,
  getOrdersByCustomer,
  applyDiscount,
  calculateOrderTotal
};

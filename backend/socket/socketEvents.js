let ioInstance = null;

exports.attachIO = (io) => {
  ioInstance = io;
};

exports.emitNewOrder = (order) => {
  if (!ioInstance) return;
  ioInstance.emit('newOrder', {
    id: order._id.toString(),
    customer: order.user?.name || 'Customer',
    total: order.total,
    status: order.status,
    date: order.createdAt,
    items: order.items?.length || 0,
    productName: order.items?.[0]?.product?.name || 'Bundle',
  });
};

exports.emitOrderStatus = (order) => {
  if (!ioInstance) return;
  ioInstance.emit('orderStatusUpdate', {
    orderId: order._id.toString(),
    status: order.status,
  });
  ioInstance.emit('orderUpdate', {
    orderId: order._id.toString(),
    status: order.status,
  });
};


const Order = require('../models/Order');
const Product = require('../models/Product');
const { emitNewOrder, emitOrderStatus } = require('../socket/socketEvents');

const formatOrder = (orderDoc) => {
  const order = orderDoc.toObject ? orderDoc.toObject() : orderDoc;
  return {
    ...order,
    orderId: order._id,
    totalAmount: order.total,
    timestamp: order.createdAt,
    customer: order.user?.name || '',
    customerEmail: order.user?.email || '',
    items: (order.items || []).map((item) => ({
      ...item,
      productId: item.product?._id || item.product,
      name: item.product?.name || 'Product',
      image: item.product?.image || '',
      price: item.product?.price || 0,
    })),
  };
};

exports.createOrder = async (req, res) => {
  try {
    const { items, address, phone, notes, paymentMethod, customerInfo, totalAmount, total } = req.body;
    const finalTotal = totalAmount || total || 0;
    console.log('Order request data:', { items, address, phone, paymentMethod, customerInfo, finalTotal });
    
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    let calculatedTotal = 0;
    const processedItems = [];
    
    for (const item of items) {
      console.log('Processing item:', item);
      let product;
      try {
        // First try to find by MongoDB ID
        product = await Product.findById(item.productId || item.product);
        console.log('Found by _id:', product ? product.name : 'not found');
        
        // If not found, try to find by hardcoded ID (1-40)
        if (!product) {
          product = await Product.findOne({ id: item.productId || item.product });
          console.log('Found by id:', product ? product.name : 'not found');
        }
      } catch (error) {
        console.error('Error finding product:', error);
      }
      
      if (!product) {
        // Create fallback product if not found in database
        console.log('Creating fallback product for ID:', item.productId || item.product);
        
        // Fallback product data based on hardcoded ID
        const fallbackProducts = {
          1: { name: 'Classic Leather Tote', price: 299, category: 'Bags', stock: 50 },
          2: { name: 'Signature Crossbody', price: 699, category: 'Bags', stock: 30 },
          3: { name: 'Leather Weekender', price: 899, category: 'Bags', stock: 25 },
          4: { name: 'Executive Briefcase', price: 499, category: 'Bags', stock: 20 },
          5: { name: 'Canvas Messenger Bag', price: 899, category: 'Bags', stock: 35 },
          6: { name: 'Minimalist Wallet', price: 899, category: 'Wallets', stock: 40 },
          7: { name: 'Bifold Leather Wallet', price: 1299, category: 'Wallets', stock: 30 },
          8: { name: 'Trifold Wallet', price: 199, category: 'Wallets', stock: 45 },
          9: { name: 'Card Holder Slim', price: 599, category: 'Wallets', stock: 50 },
          10: { name: 'Zip Around Wallet', price: 149, category: 'Wallets', stock: 25 },
          11: { name: 'Leather Oxford Shoes', price: 2499, category: 'Shoes', stock: 20 },
          12: { name: 'Leather Loafers', price: 1999, category: 'Shoes', stock: 25 },
          13: { name: 'Leather Boots', price: 2999, category: 'Shoes', stock: 15 },
          14: { name: 'Leather Dress Shoes', price: 2299, category: 'Shoes', stock: 20 },
          15: { name: 'Leather Sneakers', price: 1799, category: 'Shoes', stock: 30 },
          16: { name: 'Classic Leather Belt', price: 899, category: 'Belts', stock: 40 },
          17: { name: 'Braided Leather Belt', price: 1199, category: 'Belts', stock: 25 },
          18: { name: 'Canvas Web Belt', price: 599, category: 'Belts', stock: 35 },
          19: { name: 'Reversible Leather Belt', price: 1499, category: 'Belts', stock: 20 },
          20: { name: 'Dress Belt Leather', price: 999, category: 'Belts', stock: 30 },
          21: { name: 'Midnight Rose Perfume', price: 1299, category: 'Perfumes', stock: 25 },
          22: { name: 'Oud & Leather Scent', price: 1899, category: 'Perfumes', stock: 20 },
          23: { name: 'Vanilla & Amber', price: 999, category: 'Perfumes', stock: 30 },
          24: { name: 'Sandalwood Musk', price: 1499, category: 'Perfumes', stock: 25 },
          25: { name: 'Jasmine & White Tea', price: 1199, category: 'Perfumes', stock: 35 },
          26: { name: 'Insulated Stainless Steel Bottle', price: 799, category: 'Accessories', stock: 40 },
          27: { name: 'Glass Water Bottle', price: 599, category: 'Accessories', stock: 30 },
          28: { name: 'Copper Vacuum Insulated Bottle', price: 999, category: 'Accessories', stock: 25 },
          29: { name: 'BPA Free Plastic Bottle', price: 399, category: 'Accessories', stock: 50 },
          30: { name: 'Collapsible Water Bottle', price: 699, category: 'Accessories', stock: 35 },
          31: { name: 'Elegant Clutch', price: 1599, category: 'Evening Bags', stock: 20 },
          32: { name: 'Evening Envelope Clutch', price: 1299, category: 'Evening Bags', stock: 25 },
          33: { name: 'Beaded Evening Bag', price: 1899, category: 'Evening Bags', stock: 15 },
          34: { name: 'Leather Wristlet', price: 999, category: 'Evening Bags', stock: 30 },
          35: { name: 'Metallic Frame Clutch', price: 1399, category: 'Evening Bags', stock: 20 }
        };
        
        const productId = parseInt(item.productId || item.product);
        const fallbackData = fallbackProducts[productId];
        
        if (fallbackData) {
          product = await Product.create({
            id: productId,
            ...fallbackData,
            description: `${fallbackData.name} - Premium quality leather product`
          });
          console.log(`✅ Created fallback product: ${product.name}`);
        } else {
          return res.status(400).json({ 
            message: `Product not found: ${item.productId || item.product}. Invalid product ID.` 
          });
        }
      }
      
      if (product.stock < item.quantity) {
        return res.status(400).json({ message: `Insufficient stock for ${product.name}. Available: ${product.stock}` });
      }
      
      calculatedTotal += product.price * item.quantity;
      product.stock -= item.quantity;
      await product.save();
      
      processedItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
        name: product.name
      });
    }

    // Use frontend total if provided, otherwise calculate from items
    const orderTotal = finalTotal > 0 ? finalTotal : calculatedTotal;

    const order = await Order.create({
      user: req.user?._id || null,
      items: processedItems,
      total: orderTotal,
      address,
      phone,
      notes,
      paymentMethod: paymentMethod || 'COD',
      customerInfo: customerInfo || {
        name: req.user?.name || customerInfo?.name || 'Customer',
        email: req.user?.email || customerInfo?.email || '',
        phone: phone || '',
        address: address || '',
        city: '',
        pincode: ''
      }
    });

    console.log('Order created successfully:', order._id);
    emitNewOrder(order);
    const populated = await order.populate('items.product');
    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: formatOrder(populated)
    });
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to create order: ' + error.message 
    });
  }
};

exports.myOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('items.product')
      .sort({ createdAt: -1 });
    res.json(orders.map(formatOrder));
  } catch (_err) {
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};

exports.adminListOrders = async (_req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name email')
      .populate('items.product')
      .sort({ createdAt: -1 });
    res.json(orders.map(formatOrder));
  } catch (_err) {
    res.status(500).json({ message: 'Failed to fetch orders' });
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowedStatuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid order status' });
    }
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    const populated = await order.populate(['items.product', { path: 'user', select: 'name email' }]);
    emitOrderStatus(populated);
    res.json(formatOrder(populated));
  } catch (_err) {
    res.status(500).json({ message: 'Failed to update order' });
  }
};

exports.getOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).select('status user');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const isOwner = order.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';
    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    res.json({ status: order.status });
  } catch (_err) {
    res.status(500).json({ message: 'Failed to fetch order status' });
  }
};


const Order = require("../models/Order");
const Product = require("../models/Product");

// CREATE ORDER
exports.createOrder = async (req, res) => {
  try {
    const { products, paymentMethod, customerInfo } = req.body;

    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ message: "No products in order" });
    }

    if (!paymentMethod || !["Cash", "Online"].includes(paymentMethod)) {
      return res.status(400).json({ message: "Invalid payment method" });
    }

    let totalPrice = 0;
    const orderProducts = [];

    for (const item of products) {
      if (!item.product || !item.quantity || item.quantity < 1) {
        return res.status(400).json({
          message: "Each item must have product and valid quantity",
        });
      }

      const product = await Product.findById(item.product).populate("seller");

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (!product.seller) {
        return res.status(400).json({
          message: `Seller not found for product ${product.name}`,
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Not enough stock for ${product.name}`,
        });
      }

      totalPrice += product.price * item.quantity;

      orderProducts.push({
        product: product._id,
        seller: product.seller._id,
        quantity: item.quantity,
        price: product.price,
      });
    }

    for (const item of products) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    const order = await Order.create({
      customer: req.user.id,
      customerInfo: {
        name: customerInfo?.name || "",
        email: customerInfo?.email || "",
        phone: customerInfo?.phone || "",
      },
      products: orderProducts,
      totalPrice,
      paymentMethod,
      status: paymentMethod === "Online" ? "Paid" : "Pending",
    });

    res.status(201).json({
      message: "Order created successfully",
      order,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


exports.payOrder = async (req, res) => {
  try {
    const { orderId, paymentMethod, name, email, phone } = req.body;

    if (!orderId) {
      return res.status(400).json({ message: "Order ID is required" });
    }

    if (!paymentMethod || !["Cash", "Online"].includes(paymentMethod)) {
      return res.status(400).json({ message: "Invalid payment method" });
    }

    if (!name || !email || !phone) {
      return res.status(400).json({
        message: "Name, email and phone are required",
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.customer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not authorized to pay this order",
      });
    }

    if (order.status !== "Pending") {
      return res.status(400).json({
        message: "Order already processed",
      });
    }

    order.paymentMethod = paymentMethod;
    order.status = paymentMethod === "Online" ? "Paid" : "Pending";
    order.customerInfo = { name, email, phone };

    await order.save();

    res.json({
      message:
        paymentMethod === "Online"
          ? "Payment successful"
          : "Order placed with cash payment",
      order,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET CUSTOMER ORDERS
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user.id })
      .populate("customer", "name email")
      .populate("products.product", "name price category images")
      .populate("products.seller", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET SELLER ORDERS
exports.getSellerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ "products.seller": req.user.id })
      .populate("customer", "name email")
      .populate("products.product", "name price category images")
      .populate("products.seller", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL ORDERS
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("customer", "name email role")
      .populate("products.product", "name price category images")
      .populate("products.seller", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// UPDATE ORDER STATUS
exports.updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatus = [
      "Pending",
      "Paid",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!validStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (req.user.role === "SELLER") {
      const hasProduct = order.products.some(
        (item) => item.seller.toString() === req.user.id
      );

      if (!hasProduct) {
        return res.status(403).json({ message: "Not authorized" });
      }
    }

    order.status = status;
    await order.save();

    res.json({
      message: "Order status updated successfully",
      order,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const Order = require("../models/Order");

exports.payOrder = async (req, res) => {
    try {
        const { orderId, paymentMethod } = req.body;

        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        if (order.status !== "Pending") {
            return res.status(400).json({ message: "Order already processed" });
        }

        //simulate payment
        order.paymentMethod = paymentMethod;
        order.status = "Paid";

        await order.save();

        res.json({
            message: "Payment successful",
            order
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
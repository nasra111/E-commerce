module.exports = (req, res, next) => {
  const { name, price, stock } = req.body;

  if (!name || !price || stock == null) {
    return res.status(400).json({
      message: "Name, price, and stock are required"
    });
  }

  if (price <= 0) {
    return res.status(400).json({
      message: "Price must be greater than 0"
    });
  }

  if (stock < 0) {
    return res.status(400).json({
      message: "Stock cannot be negative"
    });
  }

  next();
};
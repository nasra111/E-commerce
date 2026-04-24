const role = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      
      if (!req.user) {
        return res.status(401).json({
          message: "Not authenticated"
        });
      }

      
      if (!req.user.role) {
        return res.status(403).json({
          message: "User role not found"
        });
      }

      
      if (!allowedRoles.includes(req.user.role)) {
        return res.status(403).json({
          message: "Access denied (role not allowed)"
        });
      }

      next();
    } catch (err) {
      return res.status(500).json({
        message: err.message
      });
    }
  };
};

module.exports = role;
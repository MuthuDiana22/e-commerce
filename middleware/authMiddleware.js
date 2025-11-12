import jwt from "jsonwebtoken";

// Verify user authentication
export const authMiddleware = (req, res, next) => {
  try {
    const token = req.cookies.token; // Token stored in httpOnly cookie
    if (!token) {
      return res.status(401).json({ message: "Unauthorized — No token provided" });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "mySuperSecretKey");

    // Attach decoded user info (like id and role) to request object
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid or expired token" });
  }
};

// Allow only admin users
export const adminMiddleware = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Access denied — Admins only" });
  }
};

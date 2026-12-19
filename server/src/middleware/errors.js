export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, _req, res, _next) {
  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid resource ID" });
  }
  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: "Validation failed",
      errors: Object.values(error.errors).map((item) => item.message)
    });
  }
  console.error(error);
  res.status(error.status || 500).json({ message: error.message || "Internal server error" });
}

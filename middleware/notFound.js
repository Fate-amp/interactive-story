export function notFoundHandler(req, res, next) {
  res.status(404).json({
    error: `Route Not Found: ${req.method} ${req.originalUrl}`,
  });
}

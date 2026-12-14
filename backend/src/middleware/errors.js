export function notFound(req, res, next) {
  const e = new Error(`Route not found: ${req.method} ${req.originalUrl}`); e.statusCode = 404; next(e);
}
export function errorHandler(err, req, res, next) {
  const status = err.statusCode || (err.name === 'ValidationError' ? 400 : 500);
  if (process.env.NODE_ENV !== 'production') console.error(err);
  res.status(status).json({ success: false, message: err.message || 'Server error',
    ...(err.name === 'ValidationError' ? { details: Object.values(err.errors).map(x => x.message) } : {}) });
}

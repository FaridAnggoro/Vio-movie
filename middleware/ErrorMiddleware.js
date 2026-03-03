exports.notFound = (req, res, next) => {
  const error = new Error(`Not Found = ${req.originalUrl}`);
  res.status(404);
  next(error);
};

exports.errorHandler = (err, req, res, next) => {
  // 1. Jika headers sudah terkirim, jangan kirim lagi, teruskan ke default error handler
  if (res.headersSent) {
    return next(err);
  }

  // jika statusCode tidak dimasukan di handler
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  let message = err.message;

  if (err.errors || err.name === "SequelizeValidationError") {
    const errorList = err.errors.map((err) => {
      let obj = {};
      obj[err.path] = err.message;
      return obj;
    });
    message = errorList;
    statusCode = 400;
  }

  res.status(statusCode).json({
    status: "Fail",
    message,
    stack: err.stack,
  });
};

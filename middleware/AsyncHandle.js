const AsyncHandle = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next).catch(next));
};

module.exports = AsyncHandle;

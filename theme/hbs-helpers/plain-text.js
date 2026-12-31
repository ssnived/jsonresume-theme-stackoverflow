// Drops the **bold** markers that paragraphSplit renders, for use in meta tags
module.exports = {
  plainText: (str = '') => str.replace(/\*\*/g, ''),
};

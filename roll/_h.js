exports.k = (q, m, ...at) => ({ q, m, at });
exports.s = (src, q, m, ...at) => ({ q, src, m, at });
exports.g = (q, m) => ({ goal: true, q, m });

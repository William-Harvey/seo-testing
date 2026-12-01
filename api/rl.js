// Rendering-limits study (protocol 1.0.0) endpoint: /rl/* is rewritten here by vercel.json. See api/_rl/core.js.
const core = require('./_rl/core.js');
module.exports = (req, res) => core.handle(req, res, (o) => console.log(JSON.stringify(o)));

// Lance Chromium : PW_CHROMIUM=/chemin/vers/chromium pour utiliser un navigateur precis (sinon celui de Playwright).
const { chromium } = require('playwright');
// args : réglages de Chromium en plus.
module.exports = (args = []) => chromium.launch({ args, ...(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {}) });

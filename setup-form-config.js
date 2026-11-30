'use strict';

const fs = require('fs');
const path = require('path');

const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
if (!accessKey || !accessKey.trim()) {
  console.error('Set the WEB3FORMS_ACCESS_KEY environment variable before generating form-config.js.');
  process.exit(1);
}

const config = `window.InternAbroadFormConfig = Object.freeze({ web3formsAccessKey: ${JSON.stringify(accessKey.trim())} });\n`;
fs.writeFileSync(path.join(__dirname, 'form-config.js'), config, { encoding: 'utf8' });
console.log('Generated form-config.js. Deploy it with the site files; do not commit it.');

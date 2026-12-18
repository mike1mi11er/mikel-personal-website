// Package the two board faces as data URLs so local file previews can use them
// as WebGL textures without relying on file-origin image permissions.
const fs = require('fs');
const path = require('path');
for (const board of ['tree', 'tjcu']) {
  const images = {};
  for (const side of ['front', 'back']) {
    const filename = `${board}-${side}.png`;
    images[filename] = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, filename)).toString('base64');
  }
  fs.writeFileSync(path.join(__dirname, `${board}-textures.js`), 'window.PCB_TEXTURES = ' + JSON.stringify(images) + ';\n');
}

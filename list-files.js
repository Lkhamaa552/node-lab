// Exercise 3: print every file in the current folder with its size
// run it: node list-files.js
const fsp = require('fs/promises');
const path = require('path');

async function listFiles(folder) {
  const names = await fsp.readdir(folder);

  for (const name of names) {
    const stats = await fsp.stat(path.join(folder, name));
    if (stats.isFile()) {
      const kb = (stats.size / 1024).toFixed(1);
      console.log(`${name.padEnd(34)} ${kb} KB`);
    }
  }
}

listFiles(process.cwd()).catch((err) => {
  console.error('Could not list files:', err.message);
});
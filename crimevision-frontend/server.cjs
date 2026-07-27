const fs = require('fs');
const path = require('path');
const cp = require('child_process');
try {
  require.resolve('express');
} catch(e) {
  console.log('[STARTUP] Installing express dynamically...');
  if (!fs.existsSync('/tmp/node_deps')) fs.mkdirSync('/tmp/node_deps');
  cp.execSync('npm install --prefix /tmp/node_deps express', { stdio: 'inherit' });
  module.paths.unshift('/tmp/node_deps/node_modules');
}
const express = require('express');
const app = express();
const port = parseInt(process.env.X_CATALYST_PORT || process.env.PORT || '9000', 10);
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));
app.get('/healthz', (req, res) => res.status(200).json({ status: 'ok' }));
app.get('*', (req, res) => {
  const indexPath = path.join(distPath, 'index.html');
  if (fs.existsSync(indexPath)) res.sendFile(indexPath);
  else res.status(200).send('App is still building or dist missing.');
});
app.listen(port, '0.0.0.0', () => console.log([STARTUP] Frontend running on port ));

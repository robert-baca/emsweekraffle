// Cloudflare Worker entry: runs the existing Express app (api/index.js) on Workers' built-in
// node:http server support. Files in public/ are served by Cloudflare directly before the
// Worker runs, so express.static and sendFile are only a fallback.
import { httpServerHandler } from 'cloudflare:node';
import app from '../api/index.js';

const PORT = 8080;
app.listen(PORT);

export default httpServerHandler({ port: PORT });

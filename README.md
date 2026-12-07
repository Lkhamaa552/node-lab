# node-lab

Week 14 (Fri) lab for Web Programming: a simple HTTP server built with Node.js.

## Run it
1. `npm install`
2. Copy `.env.example` to `.env` (sets `PORT`)
3. `npm start` and open http://localhost:3000

## Routes
| Route | Answer |
|---|---|
| `GET /` | 200, "Welcome to my Node.js server!" |
| `GET /time` | 200, `{ "time": "..." }` |
| `GET /data` | 200, contents of `data/projects.json` (read with `fs`) |
| anything else | 404 Not Found |

Built with the `http`, `fs` and `path` modules and `dotenv`.
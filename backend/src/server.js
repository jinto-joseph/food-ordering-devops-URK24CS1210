import 'express-async-errors';
import http from 'node:http';
import app from './app.js';
import {connectDatabase} from './config/db.js';
import {env} from './config/env.js';
import {initSocket} from './socket/index.js';
const server=http.createServer(app);
connectDatabase().then(()=>{initSocket(server);server.listen(env.port,()=>console.log(`FoodRush API listening on ${env.port}`));})
.catch(error=>{console.error('FoodRush startup failed:',error);process.exit(1);});

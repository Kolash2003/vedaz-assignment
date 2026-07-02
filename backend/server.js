import 'dotenv/config';
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import apiRoutes from './routes/apiRoutes.js';
import { handleSocketConnection } from './controllers/socketController.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', apiRoutes);

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    status: err.status || 'error',
    message: err.message
  });
});

const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 5000;

io.on('connection', (socket) => {
  handleSocketConnection(io, socket);
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

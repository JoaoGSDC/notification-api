import express from 'express';
import cors from 'cors';
import notificationRoutes from './routes/notification.route';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', notificationRoutes);

app.use(errorHandler);

export default app;

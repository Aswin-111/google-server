import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/db.js';
import { errorHandler } from './middleware/errorHandler.js';

import authRoutes from './routes/auth.routes.js';
import businessRoutes from './routes/business.routes.js';
import locationRoutes from './routes/location.routes.js';
import publicRoutes from './routes/public.routes.js';
import adminRoutes from './routes/admin.routes.js';

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const limiter = rateLimit({ windowMs: 60 * 1000, max: 120 });
app.use(limiter);

app.get('/', (_req, res) => res.json({ ok: true, name: 'Review SaaS API' }));

app.use('/auth', authRoutes);
app.use('/businesses', businessRoutes);
app.use('/locations', locationRoutes);
app.use('/p', publicRoutes);       // public funnel endpoints
app.use('/admin', adminRoutes);    // super admin

app.use(errorHandler);

const PORT = process.env.PORT || 7000;
const URI = process.env.MONGO_URI;

connectDB(URI).then(() => {
    app.listen(PORT, () => console.log(`🚀 API running at http://localhost:${PORT}`));
});

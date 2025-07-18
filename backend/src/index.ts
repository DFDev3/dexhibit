import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import projectRoutes from './routes/projectRoutes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Dexhibit API!' });
});


app.use('/api', projectRoutes);

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});

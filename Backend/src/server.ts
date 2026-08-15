import 'dotenv/config';
import { app } from '.';
import connectDB from './config/database';

connectDB();

app.listen(process.env.PORT, () => {
    console.log(`server running at port ${process.env.PORT}`);
});
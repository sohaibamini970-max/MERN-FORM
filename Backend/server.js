import express from 'express';
import routes from './Routes/Routes.js'
import cors from 'cors';
import { connectdb } from "./Database/data-base.js";

const app = express();
app.use(cors({
    origin: "http://localhost:3000", // React app URL
    credentials: true
}));
app.use(express.json());
app.use("/downloads", express.static("downloads"));
app.use(express.urlencoded({ extended: true }));
connectdb();
app.use(routes);
app.use('/api/data',routes);

app.listen(5000);
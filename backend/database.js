import mongoose from 'mongoose';
import { config } from './config';

mongoose.connect(config.db.URI);

const connection = mongoose.connection;
connection.once('open', () => {
    console.log("Db is connected");


})

connection.on("disconnected", () => {
    console.log("Db is disconnected");
})

connection.on("error", (error) => {
    console.log("error found: "+rror);
})
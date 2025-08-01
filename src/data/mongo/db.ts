import mongoose from "mongoose";
import colors from 'colors';

interface ConnectionOptions {
    mongoUrl: string;
    dbName: string
}

export class MongoDatabase {
    static async connect(options: ConnectionOptions) {
        const {mongoUrl, dbName} = options;

        try {
            await mongoose.connect(mongoUrl, {
                dbName: dbName
            });
            console.log( colors.cyan.bold('Mongo connected!'))
        } catch (error) {
            console.log(colors.red(`Mongo connection ${error}`));
            throw error;
        }
    }
}
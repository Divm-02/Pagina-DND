const mongoose = require("mongoose");

class MongoSingleton {
    constructor() {
        if (!MongoSingleton.instance) {
            this.connect();
            MongoSingleton.instance = this;
        }
        return MongoSingleton.instance;
    }

    async connect() {
        try {
            await mongoose.connect(process.env.MONGO_URI);
            console.log("MongoDB conectado correctamente");
        } catch (error) {
            console.error("Error conectando a MongoDB:", error);
            process.exit(1);
        }
    }
}

module.exports = new MongoSingleton();
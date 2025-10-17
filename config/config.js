const connectMongoDB = require('./db/mongodb');
const connectMySqlDB = require('./db/mysql');
const passportConfig = require('./passport');
const config = (app) => {
  //   MongoDB Connectnpm
    connectMongoDB();
    // Mysql Connect
    //connectMySqlDB();

    passportConfig(app);
};
module.exports = config;
const session = require('express-session');
const passport = require('passport');
const initializePassport = require('./passportConfig');


const passportConfig = (app) =>{
    app.use(session({
        secret: "secretkey",
        resave: false,
        saveUninitialized: false,
    }));
    app.use(passport.initialize());
    app.use(passport.session());

    initializePassport(passport);
}

module.exports = passportConfig;
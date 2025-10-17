const express = require("express");
const userRouter = require('./userRouter');
const apiRouter = require('./apiRouter');
const router = express.Router();

router.use('/users', userRouter);
router.use('/api', apiRouter);

module.exports = router;
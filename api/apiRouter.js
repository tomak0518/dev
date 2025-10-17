const express = require("express");
const passport = require("passport");
const router = express.Router();

router.get('/', (req,res)=>{
    res.send('asdf');
})

module.exports = router;
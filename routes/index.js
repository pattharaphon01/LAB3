<<<<<<< HEAD
const express = require("express");
const router = express.Router();
router.get("/", function (req, res, next) {
  res.locals.pageData = {
    title: "Suntiphap hemkong"
  };
  res.render("pages/index");
});
module.exports = router;
=======
const express = require('express')
const router = express.Router()
router.get('/', function(req, res, next) {
res.locals.pageData = {
title:'Pattharaphon Homsombat 6872'
}
res.render('pages/index')
})
module.exports = router
>>>>>>> e7b3934ad60e95565e509743f12c1405fb911213

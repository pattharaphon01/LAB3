const express = require('express')
const router = express.Router()
router.route('/')
.get((req, res, next) => {
res.locals.pageData = {
title:'Dashboard Page'
}
res.render('pages/dashboard')
})
router.route('/logout')
.get((req, res, next) => {
res.redirect('/login')
})
<<<<<<< HEAD
module.exports = router
=======
module.exports = router
>>>>>>> e7b3934ad60e95565e509743f12c1405fb911213

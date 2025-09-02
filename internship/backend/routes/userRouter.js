const express = require('express');
const router = express.Router();
const user = require('../controllers/userController');

router.post('/add_user', user.add_user);
router.get('/user_list', user.user_list);
router.post('/user_list_byID', user.user_list_byID);
router.post('/user_update', user.user_update);
router.post('/user_delete', user.user_delete);
router.post('/user_login', user.user_login);


module.exports = router;
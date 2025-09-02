const express = require('express');
const router = express.Router();
const city = require('../controllers/cityController');

router.post('/add_city', city.add_city);
router.get('/city_list', city.city_list);
router.post('/city_list_byID', city.city_list_byID);
router.post('/city_update', city.city_update);
router.post('/city_delete', city.city_delete);

module.exports = router;
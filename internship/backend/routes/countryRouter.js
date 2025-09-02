const express = require('express');
const router = express.Router();
const country = require('../controllers/countryController');

router.post('/add_country', country.add_country);
router.get('/country_list', country.country_list);
router.post('/country_list_byID', country.country_list_byID);
router.post('/country_update', country.country_update);
router.post('/country_delete', country.country_delete);

module.exports = router;
const express = require('express');
const router = express.Router();
const state = require('../controllers/stateController');

router.post('/add_state', state.add_state);
router.get('/state_list', state.state_list);
router.post('/state_list_byID', state.state_list_byID);
router.post('/state_update', state.state_update);
router.post('/state_delete', state.state_delete);

router.get('/state_list_by_country/:country_id', state.state_list_by_country);

module.exports = router;
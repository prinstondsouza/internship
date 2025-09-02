const express = require('express');
const router = express.Router();
const image = require('../controllers/imageController');
const imageUpload = require('../controllers/imageUploadController');

router.post('/add_image', imageUpload.single('img'), image.add_image);
router.get('/image_list', image.image_list);
router.post('/image_list_byID', image.image_list_byID);
router.post('/image_edit', imageUpload.single('img'), image.image_edit);
router.post('/image_delete', image.image_delete);

module.exports = router;
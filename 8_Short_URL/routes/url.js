const express = require('express');

const {
    HandleGenrateNEwShortURL,
    HandleRedirectURL,
    HandleGetAnalytics
} = require('../controllers/url');

const router = express.Router();

router.post('/', HandleGenrateNEwShortURL);

router.get('/:shortId', HandleGetAnalytics);

router.get('/redirect/:shortId', HandleRedirectURL);

module.exports = router;
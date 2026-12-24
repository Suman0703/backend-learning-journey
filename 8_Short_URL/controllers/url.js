
const shortid = require("shortid");
const URL = require('../models/url');

async function HandleGenrateNEwShortURL(req, res) {

    const body = req.body;
    if (!body.url) return res.status(400).json({ error: 'URL is required' });

    const shortId = shortid();

    await URL.create({
        shortId: shortId,
        redirectURL: body.url,
        visitHistory: [],
    });

    return res.json({ id: shortId });
}


async function HandleRedirectURL(req, res) {

    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now()
                }
            }
        }
    );

    if (!entry) {
        return res.status(404).json({ error: 'Short URL not found' });
    }

    return res.redirect(entry.redirectURL);
}


async function HandleGetAnalytics(req, res) {

    const shortId = req.params.shortId;

    const result = await URL.findOne({ shortId });

    if (!result) {
        return res.status(404).json({ error: 'Short URL not found' });
    }

    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory
    });
}

module.exports = {
    HandleGenrateNEwShortURL,
    HandleRedirectURL,
    HandleGetAnalytics
};

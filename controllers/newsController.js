const { fetchNews } = require('../services/newsService');

const getNews = async (req, res) => {
    try {

        const preferences = req.user.preferences;

        const news = await fetchNews(preferences);

        return res.status(200).json({
            news
        });

    } catch (error) {

        console.error(
            'News API Error:',
            error.response?.data || error.message
        );

        return res.status(500).json({
            message: 'Failed to fetch news'
        });
    }
};

module.exports = {
    getNews
};
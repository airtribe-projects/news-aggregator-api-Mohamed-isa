const axios = require('axios');

const fetchNews = async (preferences) => {

    let query = 'latest news';

    if (Array.isArray(preferences) && preferences.length > 0) {
        query = preferences.join(' OR ');
    }

    const response = await axios.get(
        'https://newsapi.org/v2/everything',
        {
            params: {
                q: query,
                language: 'en',
                sortBy: 'publishedAt',
                pageSize: 20,
                apiKey: process.env.NEWS_API_KEY //I used NewsAPI here
            }
        }
    );

    return response.data.articles;
};

module.exports = {
    fetchNews
};
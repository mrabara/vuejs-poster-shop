const request = require('supertest');
const nock = require('nock');
const app = require('../index.js');

describe('GET /search/:query', () => {
    it('should return a 500 error when the Imgur API call fails', (done) => {
        nock('https://api.imgur.com')
            .get('/3/gallery/search/top/0/?q=cats')
            .reply(500);

        request(app)
            .get('/search/cats')
            .expect(500, done);
    });
});

const request = require('supertest')
const app = require('../server')

describe('Express App Routes', () => {
  test('GET / returns 200 OK', async () => {
    const res = await request(app).get('/')
    expect(res.statusCode).toBe(200)
  })

  test('GET /info returns system info page', async () => {
    const res = await request(app).get('/info')
    expect(res.statusCode).toBe(200)
  })

  test('GET /monitor returns monitoring page', async () => {
    const res = await request(app).get('/monitor')
    expect(res.statusCode).toBe(200)
  })
})

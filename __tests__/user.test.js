const request = require('supertest');
const app = require('../src/app'); // Adjust path if necessary
const { sequelize } = require('../src/models'); // Adjust path if necessary

describe('User API', () => {
  beforeAll(async () => {
    // Ensure the database is synced before running tests
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    // Close the database connection after all tests are done
    await sequelize.close();
  });

  it('should register a new user', async () => {
    const res = await request(app)
      .post('/users/register')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        role: 'student'
      });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
    expect(res.body.email).toEqual('test@example.com');
  });

  let adminToken;

  it('should register an admin user and log in', async () => {
    // Register admin user
    await request(app)
      .post('/users/register')
      .send({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'adminpassword',
        role: 'admin'
      });

    // Log in admin user to get token
    const loginRes = await request(app)
      .post('/users/login')
      .send({
        email: 'admin@example.com',
        password: 'adminpassword'
      });
    expect(loginRes.statusCode).toEqual(200);
    expect(loginRes.body).toHaveProperty('token');
    adminToken = loginRes.body.token;
  });

  it('should get all users as admin', async () => {
    const res = await request(app)
      .get('/users')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.statusCode).toEqual(200);
    expect(Array.isArray(res.body)).toBeTruthy();
    expect(res.body.length).toBeGreaterThan(0);
  });
});

import request from 'supertest';
import app from '../app.js';
import { generateOTP } from '../utils/otp.js';

test('generateOTP returns 6 digit numeric string', () => {
  const otp = generateOTP();
  expect(otp).toMatch(/^\d{6}$/);
});

test('register validation rejects invalid payload', async () => {
  const res = await request(app).post('/api/auth/register').send({
    name: '',
    email: 'invalid-email',
    password: '123',
  });

  expect(res.status).toBe(400);
  expect(res.body.success).toBe(false);
});

test('health endpoint responds successfully', async () => {
  const res = await request(app).get('/api/health');
  expect(res.status).toBe(200);
  expect(res.body.success).toBe(true);
});

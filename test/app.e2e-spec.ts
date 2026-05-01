import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET / - Root endpoint', () => {
    it('should return welcome message', () => {
      return request(app.getHttpServer())
        .get('/')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('message');
          expect(res.body).toHaveProperty('version');
        });
    });
  });

  describe('Episodes Endpoints', () => {
    it('GET /episodes - should return all episodes', () => {
      return request(app.getHttpServer())
        .get('/episodes')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          if (res.body.length > 0) {
            expect(res.body[0]).toHaveProperty('id');
            expect(res.body[0]).toHaveProperty('name');
          }
        });
    });

    it('GET /episodes/featured - should return featured episodes', () => {
      return request(app.getHttpServer())
        .get('/episodes/featured')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
        });
    });

    it('GET /episodes/:id - should return episode by id', () => {
      return request(app.getHttpServer())
        .get('/episodes/1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.id).toBe('1');
        });
    });

    it('GET /episodes/:id - should return 404 for invalid id', () => {
      return request(app.getHttpServer())
        .get('/episodes/invalid')
        .expect(404);
    });

    it('POST /episodes - should require admin header', () => {
      return request(app.getHttpServer())
        .post('/episodes')
        .send({
          name: 'Test Episode',
          description: 'Test',
          duration: 30,
          topicId: '1',
        })
        .expect(403);
    });

    it('POST /episodes - should create episode with admin header', () => {
      return request(app.getHttpServer())
        .post('/episodes')
        .set('x-admin', 'true')
        .send({
          name: 'Test Episode',
          description: 'Test Description',
          duration: 30,
          topicId: '1',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.name).toBe('Test Episode');
        });
    });
  });

  describe('Topics Endpoints', () => {
    it('GET /topics - should return all topics', () => {
      return request(app.getHttpServer())
        .get('/topics')
        .expect(200)
        .expect((res) => {
          expect(Array.isArray(res.body)).toBe(true);
          if (res.body.length > 0) {
            expect(res.body[0]).toHaveProperty('id');
            expect(res.body[0]).toHaveProperty('title');
          }
        });
    });

    it('GET /topics/:id - should return topic by id', () => {
      return request(app.getHttpServer())
        .get('/topics/1')
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.id).toBe('1');
        });
    });

    it('GET /topics/:id - should return 404 for invalid id', () => {
      return request(app.getHttpServer())
        .get('/topics/invalid')
        .expect(404);
    });

    it('POST /topics - should require admin header', () => {
      return request(app.getHttpServer())
        .post('/topics')
        .send({
          title: 'Test Topic',
          description: 'Test',
          difficulty: 'beginner',
        })
        .expect(403);
    });

    it('POST /topics - should create topic with admin header', () => {
      return request(app.getHttpServer())
        .post('/topics')
        .set('x-admin', 'true')
        .send({
          title: 'Test Topic',
          description: 'Test Description',
          difficulty: 'beginner',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.title).toBe('Test Topic');
        });
    });
  });
});

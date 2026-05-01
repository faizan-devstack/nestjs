import { Test, TestingModule } from '@nestjs/testing';
import { TopicsService } from './topics.service';
import { NotFoundException } from '../common/exceptions/not-found.exception';

describe('TopicsService', () => {
  let service: TopicsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TopicsService],
    }).compile();

    service = module.get<TopicsService>(TopicsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return array of topics', async () => {
      const topics = await service.findAll();
      expect(Array.isArray(topics)).toBe(true);
      expect(topics.length).toBeGreaterThan(0);
    });
  });

  describe('findById', () => {
    it('should return topic by id', async () => {
      const topic = await service.findById('1');
      expect(topic).toBeDefined();
      expect(topic.id).toBe('1');
    });

    it('should throw NotFoundException for invalid id', () => {
      expect(() => service.findById('invalid-id')).toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should create a new topic', async () => {
      const createDto = {
        title: 'Test Topic',
        description: 'Test description',
        difficulty: 'beginner' as const,
      };

      const topic = await service.create(createDto);
      expect(topic).toBeDefined();
      expect(topic.title).toBe('Test Topic');
      expect(topic.id).toBeDefined();
    });
  });

  describe('update', () => {
    it('should update topic', async () => {
      const updateDto = { title: 'Updated Title' };
      const updated = await service.update('1', updateDto);
      expect(updated.title).toBe('Updated Title');
    });

    it('should throw NotFoundException for invalid id', () => {
      expect(() => service.update('invalid-id', {})).toThrow(NotFoundException);
    });
  });

  describe('delete', () => {
    it('should delete topic', async () => {
      // Get initial count
      const initialCount = (await service.findAll()).length;
      // Create a new topic
      const topic = await service.create({
        title: 'Temp Topic',
        description: 'Temporary',
        difficulty: 'beginner' as const,
      });
      // Verify it was added
      expect((await service.findAll()).length).toBe(initialCount + 1);
      // Delete it
      await service.delete(topic.id);
      // Verify it was removed
      expect((await service.findAll()).length).toBe(initialCount);
    });

    it('should throw NotFoundException for invalid id', () => {
      expect(() => service.delete('invalid-id')).toThrow(NotFoundException);
    });
  });
});

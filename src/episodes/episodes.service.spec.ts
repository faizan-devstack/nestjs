import { Test, TestingModule } from '@nestjs/testing';
import { EpisodesService } from './episodes.service';
import { NotFoundException } from '../common/exceptions/not-found.exception';

describe('EpisodesService', () => {
  let service: EpisodesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EpisodesService],
    }).compile();

    service = module.get<EpisodesService>(EpisodesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return array of episodes', async () => {
      const episodes = await service.findAll();
      expect(Array.isArray(episodes)).toBe(true);
      expect(episodes.length).toBeGreaterThan(0);
    });

    it('should sort episodes ascending', async () => {
      const episodes = await service.findAll('asc');
      for (let i = 0; i < episodes.length - 1; i++) {
        expect(episodes[i].name.localeCompare(episodes[i + 1].name)).toBeLessThanOrEqual(0);
      }
    });

    it('should sort episodes descending', async () => {
      const episodes = await service.findAll('desc');
      for (let i = 0; i < episodes.length - 1; i++) {
        expect(episodes[i].name.localeCompare(episodes[i + 1].name)).toBeGreaterThanOrEqual(0);
      }
    });
  });

  describe('findFeatured', () => {
    it('should return only featured episodes', async () => {
      const featured = await service.findFeatured();
      expect(featured.every((e) => e.featured)).toBe(true);
    });
  });

  describe('findById', () => {
    it('should return episode by id', async () => {
      const episode = await service.findById('1');
      expect(episode).toBeDefined();
      expect(episode.id).toBe('1');
    });

    it('should throw NotFoundException for invalid id', () => {
      expect(() => service.findById('invalid-id')).toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should create a new episode', async () => {
      const createDto = {
        name: 'Test Episode',
        description: 'Test description',
        duration: 30,
        topicId: '1',
      };

      const episode = await service.create(createDto);
      expect(episode).toBeDefined();
      expect(episode.name).toBe('Test Episode');
      expect(episode.id).toBeDefined();
    });
  });

  describe('update', () => {
    it('should update episode', async () => {
      const updateDto = { name: 'Updated Name' };
      const updated = await service.update('1', updateDto);
      expect(updated.name).toBe('Updated Name');
    });

    it('should throw NotFoundException for invalid id', () => {
      expect(() => service.update('invalid-id', {})).toThrow(NotFoundException);
    });
  });

  describe('delete', () => {
    it('should delete episode', async () => {
      // Get initial count
      const initialCount = (await service.findAll()).length;
      // Create a new episode
      const episode = await service.create({
        name: 'Temp Episode',
        description: 'Temporary',
        duration: 20,
        topicId: '1',
      });
      // Verify it was added
      expect((await service.findAll()).length).toBe(initialCount + 1);
      // Delete it
      await service.delete(episode.id);
      // Verify it was removed
      expect((await service.findAll()).length).toBe(initialCount);
    });

    it('should throw NotFoundException for invalid id', () => {
      expect(() => service.delete('invalid-id')).toThrow(NotFoundException);
    });
  });
});


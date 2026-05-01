import { Test, TestingModule } from '@nestjs/testing';
import { EpisodesController } from './episodes.controller';
import { EpisodesService } from './episodes.service';

describe('EpisodesController', () => {
  let controller: EpisodesController;
  let service: EpisodesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EpisodesController],
      providers: [EpisodesService],
    }).compile();

    controller = module.get<EpisodesController>(EpisodesController);
    service = module.get<EpisodesService>(EpisodesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return episodes', async () => {
      const episodes = await controller.findAll('asc');
      expect(Array.isArray(episodes)).toBe(true);
    });
  });

  describe('findFeatured', () => {
    it('should return featured episodes', async () => {
      const featured = await controller.findFeatured();
      expect(Array.isArray(featured)).toBe(true);
    });
  });
});

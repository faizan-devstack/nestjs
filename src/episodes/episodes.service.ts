import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Episode } from './entity/espisode.entity';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';
import { NotFoundException } from '../common/exceptions/not-found.exception';

@Injectable()
export class EpisodesService {
  private episodes: Episode[] = [
    {
      id: '1',
      name: 'Getting Started with NestJS',
      description: 'Introduction to NestJS framework basics',
      duration: 45,
      featured: true,
      topicId: '1',
      createdAt: new Date('2024-01-02'),
    },
    {
      id: '2',
      name: 'Building RESTful APIs',
      description: 'Create scalable REST APIs with NestJS',
      duration: 60,
      featured: true,
      topicId: '2',
      createdAt: new Date('2024-01-08'),
    },
    {
      id: '3',
      name: 'Advanced Guard Implementation',
      description: 'Deep dive into authentication and authorization',
      duration: 90,
      featured: false,
      topicId: '3',
      createdAt: new Date('2024-01-15'),
    },
  ];

  findAll(sort: 'asc' | 'desc' = 'asc'): Promise<Episode[]> {
    const sorted = [...this.episodes].sort((a, b) => {
      const comparison = a.name.localeCompare(b.name);
      return sort === 'asc' ? comparison : -comparison;
    });
    return Promise.resolve(sorted);
  }

  findFeatured(): Promise<Episode[]> {
    return Promise.resolve(this.episodes.filter((episode) => episode.featured));
  }

  findById(id: string): Promise<Episode> {
    const episode = this.episodes.find((e) => e.id === id);
    if (!episode) {
      throw new NotFoundException(`Episode with ID ${id} not found`);
    }
    return Promise.resolve(episode);
  }

  create(createEpisodeDto: CreateEpisodeDto): Promise<Episode> {
    const newEpisode: Episode = {
      id: randomUUID(),
      ...createEpisodeDto,
      featured: createEpisodeDto.featured || false,
      createdAt: new Date(),
    };
    this.episodes.push(newEpisode);
    return Promise.resolve(newEpisode);
  }

  update(id: string, updateEpisodeDto: UpdateEpisodeDto): Promise<Episode> {
    const episode = this.episodes.find((e) => e.id === id);
    if (!episode) {
      throw new NotFoundException(`Episode with ID ${id} not found`);
    }

    const updatedEpisode = { ...episode, ...updateEpisodeDto };
    const index = this.episodes.indexOf(episode);
    this.episodes[index] = updatedEpisode;
    return Promise.resolve(updatedEpisode);
  }

  delete(id: string): Promise<void> {
    const index = this.episodes.findIndex((e) => e.id === id);
    if (index === -1) {
      throw new NotFoundException(`Episode with ID ${id} not found`);
    }
    this.episodes.splice(index, 1);
    return Promise.resolve();
  }
}

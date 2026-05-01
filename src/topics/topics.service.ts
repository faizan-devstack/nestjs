import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Topic } from './entity/topic.entity';
import { CreateTopicDto } from './dto/create-topic.dto';
import { UpdateTopicDto } from './dto/update-topic.dto';
import { NotFoundException } from '../common/exceptions/not-found.exception';

@Injectable()
export class TopicsService {
  private topics: Topic[] = [
    {
      id: '1',
      title: 'Decorators',
      description: 'Learn about class and method decorators in NestJS',
      difficulty: 'beginner',
      createdAt: new Date('2024-01-01'),
    },
    {
      id: '2',
      title: 'Dependency Injection',
      description: 'Master the DI pattern in NestJS applications',
      difficulty: 'intermediate',
      createdAt: new Date('2024-01-05'),
    },
    {
      id: '3',
      title: 'Guards and Pipes',
      description: 'Secure your endpoints with guards and validate data with pipes',
      difficulty: 'advanced',
      createdAt: new Date('2024-01-10'),
    },
  ];

  findAll(): Promise<Topic[]> {
    return Promise.resolve(this.topics);
  }

  findById(id: string): Promise<Topic> {
    const topic = this.topics.find((t) => t.id === id);
    if (!topic) {
      throw new NotFoundException(`Topic with ID ${id} not found`);
    }
    return Promise.resolve(topic);
  }

  create(createTopicDto: CreateTopicDto): Promise<Topic> {
    const newTopic: Topic = {
      id: randomUUID(),
      ...createTopicDto,
      createdAt: new Date(),
    };
    this.topics.push(newTopic);
    return Promise.resolve(newTopic);
  }

  update(id: string, updateTopicDto: UpdateTopicDto): Promise<Topic> {
    const topic = this.topics.find((t) => t.id === id);
    if (!topic) {
      throw new NotFoundException(`Topic with ID ${id} not found`);
    }

    const updatedTopic = { ...topic, ...updateTopicDto };
    const index = this.topics.indexOf(topic);
    this.topics[index] = updatedTopic;
    return Promise.resolve(updatedTopic);
  }

  delete(id: string): Promise<void> {
    const index = this.topics.findIndex((t) => t.id === id);
    if (index === -1) {
      throw new NotFoundException(`Topic with ID ${id} not found`);
    }
    this.topics.splice(index, 1);
    return Promise.resolve();
  }
}

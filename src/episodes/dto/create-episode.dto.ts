export class CreateEpisodeDto {
  name: string;
  description: string;
  duration: number;
  featured?: boolean;
  topicId: string;
}
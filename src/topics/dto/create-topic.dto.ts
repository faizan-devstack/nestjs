export class CreateTopicDto {
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

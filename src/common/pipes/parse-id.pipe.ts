import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class ParseIdPipe implements PipeTransform {
  transform(value: string) {
    if (!value || typeof value !== 'string') {
      throw new BadRequestException('Invalid ID format');
    }
    return value;
  }
}

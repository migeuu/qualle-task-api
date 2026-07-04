import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { validate as isValidUUID } from 'uuid';

@Injectable()
export class UUIDValidationPipe implements PipeTransform<string, string> {
  transform(value: string): string {
    if (!isValidUUID(value)) {
      throw new BadRequestException(`Invalid UUID: ${value}`);
    }
    return value;
  }
}

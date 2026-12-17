import {
  IsString,
  IsNotEmpty,
  IsObject,
  MaxLength,
} from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  type!: string;

  @IsObject()
  input!: Record<string, unknown>;
}

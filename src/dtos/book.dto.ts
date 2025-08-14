import { IsNotEmpty, IsString, IsNumber } from 'class-validator';

export class CreateBookDTO {
  @IsNotEmpty()
  @IsString()
  title!: string;

  @IsNumber()
  chapters!: number;

  @IsNumber()
  pages!: number;
}
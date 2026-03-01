import { IsString, IsInt, IsNotEmpty } from 'class-validator';

export class CreateMovieDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  director: string;

  @IsInt()
  year: number;

  @IsInt()
  length_minutes: number;
}
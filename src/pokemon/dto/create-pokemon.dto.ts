import { IsString, IsInt, IsNotEmpty } from 'class-validator';

export class CreatePokemonDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  type: string;

  @IsInt()
  hp: number;

  @IsInt()
  attack: number;

  @IsInt()
  defense: number;

  @IsInt()
  sp_atk: number;

  @IsInt()
  sp_def: number;

  @IsInt()
  speed: number;
}
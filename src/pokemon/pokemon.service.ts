import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, MoreThan, Like } from 'typeorm';
import { Pokemon } from './entities/pokemon.entity';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';

@Injectable()
export class PokemonService {
  constructor(
    @InjectRepository(Pokemon)
    private pokemonRepository: Repository<Pokemon>,
  ) { }

  create(createPokemonDto: CreatePokemonDto) {
    const pokemon = this.pokemonRepository.create(createPokemonDto);
    return this.pokemonRepository.save(pokemon);
  }

  findAll() {
    return this.pokemonRepository.find();
  }

  findByName(name: string) {
    return this.pokemonRepository.find({ where: { name: Like(`%${name}%`) } });
  }

  findByType(type: string) {
    return this.pokemonRepository.find({ where: { type: type } });
  }

  findMoreThanHp(hp: number) {
    return this.pokemonRepository.find({
      where: { hp: MoreThan(hp) }
    });
  }

  findOne(id: number) {
    return this.pokemonRepository.findOne({ where: { id } });
  }

  async update(id: number, updatePokemonDto: UpdatePokemonDto) {
    const pokemon = await this.findOne(id);
    if (!pokemon) throw new NotFoundException(`Pokemon con ID ${id} no encontrado`);
    this.pokemonRepository.merge(pokemon, updatePokemonDto);
    return this.pokemonRepository.save(pokemon);
  }

  async remove(id: number) {
    const pokemon = await this.findOne(id);
    if (!pokemon) throw new NotFoundException(`Pokemon con ID ${id} no encontrado`);
    return this.pokemonRepository.remove(pokemon);
  }
}

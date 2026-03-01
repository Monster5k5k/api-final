import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, Like } from 'typeorm';
import { Movie } from './entities/movie.entity';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MoviesService {
  constructor(
    @InjectRepository(Movie)
    private moviesRepository: Repository<Movie>,
  ) { }

  // 1. Crear
  create(createMovieDto: CreateMovieDto) {
    const movie = this.moviesRepository.create(createMovieDto);
    return this.moviesRepository.save(movie);
  }

  // Obtener todas las películas de la bd
  findAll() {
    return this.moviesRepository.find();
  }

  // Buscar por id (findOne)
  findOne(id: number) {
    return this.moviesRepository.findOne({ where: { id } });
  }

  // Actualizar pasándole la id y los datos nuevos
  async update(id: number, updateMovieDto: UpdateMovieDto) {
    const movie = await this.findOne(id);
    if (!movie) throw new NotFoundException(`Película con ID ${id} no encontrada`);
    this.moviesRepository.merge(movie, updateMovieDto);
    return this.moviesRepository.save(movie);
  }

  // Eliminar peli
  async remove(id: number) {
    const movie = await this.findOne(id);
    if (!movie) throw new NotFoundException(`Película con ID ${id} no encontrada`);
    return this.moviesRepository.remove(movie);
  }

  // Búsqueda por coincidencia de título
  findByTitle(title: string) {
    return this.moviesRepository.find({
      where: { title: Like(`%${title}%`) }
    });
  }

  // Filtro extra entre años
  findBetweenYears(startYear: number, endYear: number) {
    return this.moviesRepository.find({
      where: { year: Between(startYear, endYear) }
    });
  }
}
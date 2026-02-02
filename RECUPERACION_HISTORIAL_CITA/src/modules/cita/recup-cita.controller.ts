import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { RecupCitaService } from './recup-cita.service';
import { CreateRecupCitaDto, UpdateRecupCitaDto } from '../../dtos';
import { RecupCita } from '../../entities/recup-cita.entity';

@Controller('recup-citas')
export class RecupCitaController {
  constructor(private readonly citaService: RecupCitaService) {}


  @Post()
  async create(@Body() createRecupCitaDto: CreateRecupCitaDto): Promise<RecupCita> {
    return await this.citaService.create(createRecupCitaDto);
  }


  @Get()
  async findAll(): Promise<RecupCita[]> {
    return await this.citaService.findAll();
  }


  @Get(':id')
  async findOne(@Param('id') id: string): Promise<RecupCita> {
    return await this.citaService.findOne(+id);
  }


  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updateRecupCitaDto: UpdateRecupCitaDto,
  ): Promise<RecupCita> {
    return await this.citaService.update(+id, updateRecupCitaDto);
  }


  @Delete(':id')
  async remove(@Param('id') id: string): Promise<{ message: string }> {
    await this.citaService.remove(+id);
    return { message: `Cita con ID ${id} eliminada exitosamente` };
  }
}

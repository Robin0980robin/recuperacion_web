import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { RecupPaciente } from './entities/recup-paciente.entity';
import { RecupMedico } from './entities/recup-medico.entity';
import { RecupCita } from './entities/recup-cita.entity';
import { DatabaseSeeder } from './seeders/database.seeder';

const AppDataSource = new DataSource({
  type: 'sqlite',
  database: 'recuperacion_citas.db',
  synchronize: true,
  logging: false,
  entities: [RecupPaciente, RecupMedico, RecupCita],
});

async function runSeeder() {
  try {
    console.log('🔌 Conectando a la base de datos...');
    await AppDataSource.initialize();
    console.log('✅ Conexión establecida');

    const seeder = new DatabaseSeeder(AppDataSource);
    await seeder.run();

    console.log('🎉 Proceso de seeding completado');
  } catch (error) {
    console.error('❌ Error durante el seeding:', error);
    process.exit(1);
  } finally {
    await AppDataSource.destroy();
    console.log('🔌 Conexión cerrada');
  }
}

runSeeder();

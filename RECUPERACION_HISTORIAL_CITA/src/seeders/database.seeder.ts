import { DataSource } from 'typeorm';
import { RecupPaciente } from '../entities/recup-paciente.entity';
import { RecupMedico } from '../entities/recup-medico.entity';

export class DatabaseSeeder {
  constructor(private dataSource: DataSource) {}

  async run(): Promise<void> {
    console.log('🌱 Iniciando seeders...');

    await this.seedPacientes();
    await this.seedMedicos();

    console.log('✅ Seeders completados exitosamente');
  }

  private async seedPacientes(): Promise<void> {
    const pacienteRepository = this.dataSource.getRepository(RecupPaciente);

    // Verificar si ya existen pacientes
    const count = await pacienteRepository.count();
    if (count > 0) {
      console.log('⚠️  Ya existen pacientes en la base de datos. Saltando seed de pacientes.');
      return;
    }

    const pacientes = [
      {
        recup_cedula: '1350666474',
        recup_nombreCompleto: 'Juan Carlos Pérez García',
        recup_fechaNacimiento: '1985-05-15',
        recup_direccion: 'Av. Principal 123, Manta',
        recup_email: 'juan.perez@email.com',
        recup_telefono: '0999234567',
      },
      {
        recup_cedula: '0987654321',
        recup_nombreCompleto: 'María Fernanda López Ruiz',
        recup_fechaNacimiento: '1992-08-22',
        recup_direccion: 'Calle 10 # 45-67, Portoviejo',
        recup_email: 'maria.lopez@email.com',
        recup_telefono: '0998765432',
      },
      {
        recup_cedula: '1234567890',
        recup_nombreCompleto: 'Carlos Eduardo Mendoza Torres',
        recup_fechaNacimiento: '1978-11-30',
        recup_direccion: 'Urbanización Los Almendros, Casa 15, Quito',
        recup_email: 'carlos.mendoza@email.com',
        recup_telefono: '0987654321',
      },
      {
        recup_cedula: '0912345678',
        recup_nombreCompleto: 'Ana Lucía Ramírez Vega',
        recup_fechaNacimiento: '1995-03-18',
        recup_direccion: 'Av. 6 de Diciembre N34-567, Quito',
        recup_email: 'ana.ramirez@email.com',
        recup_telefono: '0991234567',
      },
    ];

    for (const pacienteData of pacientes) {
      const paciente = pacienteRepository.create(pacienteData);
      await pacienteRepository.save(paciente);
      console.log(`✅ Paciente creado: ${paciente.recup_nombreCompleto} (Cédula: ${paciente.recup_cedula})`);
    }

    console.log(`📊 Total de pacientes creados: ${pacientes.length}`);
  }

  private async seedMedicos(): Promise<void> {
    const medicoRepository = this.dataSource.getRepository(RecupMedico);

    // Verificar si ya existen médicos
    const count = await medicoRepository.count();
    if (count > 0) {
      console.log('⚠️  Ya existen médicos en la base de datos. Saltando seed de médicos.');
      return;
    }

    const medicos = [
      {
        recup_matricula: 'MED-2024-001',
        recup_nombre: 'Dr. Roberto Sánchez',
        recup_especialidad: 'Medicina General',
        recup_correo: 'dr.sanchez@hospital.com',
        recup_disponible: true,
      },
      {
        recup_matricula: 'MED-2024-002',
        recup_nombre: 'Dra. Sandra Morales',
        recup_especialidad: 'Cardiología',
        recup_correo: 'dra.morales@hospital.com',
        recup_disponible: true,
      },
      {
        recup_matricula: 'MED-2024-003',
        recup_nombre: 'Dr. Miguel Ángel Herrera',
        recup_especialidad: 'Pediatría',
        recup_correo: 'dr.herrera@hospital.com',
        recup_disponible: true,
      },
      {
        recup_matricula: 'MED-2024-004',
        recup_nombre: 'Dra. Patricia Gómez',
        recup_especialidad: 'Dermatología',
        recup_correo: 'dra.gomez@hospital.com',
        recup_disponible: false,
      },
    ];

    for (const medicoData of medicos) {
      const medico = medicoRepository.create(medicoData);
      await medicoRepository.save(medico);
      console.log(`✅ Médico creado: ${medico.recup_nombre} (Matrícula: ${medico.recup_matricula})`);
    }

    console.log(`📊 Total de médicos creados: ${medicos.length}`);
  }
}

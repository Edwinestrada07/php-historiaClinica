/* Creación de la base de datos para la historia clínica electrónica */

CREATE TYPE hce_usuario_role AS ENUM ('ADMIN','MEDICO','ENFERMERO','RECEPCIONISTA','PACIENTE');

create table usuario(
	documento INT primary key,
	nombres VARCHAR(50) not null,
	apellidos VARCHAR(50) not null,
	correo VARCHAR(60) unique,
	contrasena VARCHAR (50) not null,
	rol VARCHAR (50)
);

create table paciente(
	id_documento INT primary key,
	usuario_id INT,
	fecha_nacimiento INT,
	direccion VARCHAR(50),
	telefono INT,
	
	foreign key (usuario_id) references usuario (documento)
);

create table historia(
	id_historiaCli INT primary key,
	paciente_id INT,
	fecha_creacion INT,
	resumen VARCHAR(50),
	
	foreign key (paciente_id) references paciente (id_documento)
);

create table citamedica(
	id_cita INT primary key,
	paciente_id INT,
	medico_id INT,
	fecha_inicio INT,
	fecha_fin INT,
	motivo VARCHAR(50),
	hora INT,
	estado VARCHAR(50),
	
	foreign key (paciente_id) references paciente (id_documento),
	foreign key (medico_id) references usuario (documento)
);

create table examenlaboratorio(
	id_examen INT primary key,
	paciente_id INT,
	medico_id INT,
	tipo VARCHAR(50),
	resultado VARCHAR(50),
	fecha_resultado INT,
	
	foreign key (paciente_id) references paciente (id_documento),
	foreign key (medico_id) references usuario (documento)
);

create table diagnostico(
	id_diagnostico INT primary key,
	historia_id INT,
	medico_id INT,
	tipo VARCHAR(50),
	descripcion VARCHAR(50),
	fecha INT,
	
	foreign key (historia_id) references historia (id_historiaCli),
	foreign key (medico_id) references usuario (documento)
);

create table prescripcion(
	id_prescripcion INT primary key,
	historia_id INT,
	medico_id INT,
	observacion VARCHAR(50),
	dosis VARCHAR(50),
	fecha INT,
	
	foreign key (historia_id) references historia (id_historiaCli),
	foreign key (medico_id) references usuario (documento)
);

create table evolucionmedica(
	id_evolucionmedica INT primary key,
	historia_id INT,
	medico_id INT,
	descripcion VARCHAR(50),
	fecha INT,
	
	foreign key (historia_id) references historia (id_historiaCli),
	foreign key (medico_id) references usuario (documento)
);

create table medico(
	id_documento INT primary key,
	usuario_id INT,
	fecha_nacimiento INT,
	direccion VARCHAR(50),
	telefono INT,
	
	foreign key (usuario_id) references usuario (documento)
);
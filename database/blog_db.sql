DROP DATABASE IF EXISTS blog_db;
CREATE DATABASE blog_db;
USE blog_db;

CREATE TABLE autores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    imagen VARCHAR(255)
);

CREATE TABLE posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    descripcion TEXT,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    categoria VARCHAR(100),
    autor_id INT NOT NULL,

    FOREIGN KEY (autor_id)
        REFERENCES autores(id)
        ON DELETE CASCADE
);

INSERT INTO autores (nombre, email, imagen)
VALUES
('Juan Perez', 'juann11to@gmail.com', 'user_juan.jpg'),
('Maria Lopez', 'maripeez@gmail.com', 'user_maria.jpg');

INSERT INTO posts (titulo, descripcion, categoria, autor_id)
VALUES
('Primer Post', 'Contenido del primer post', 'Tecnologia', 1),
('Segundo Post', 'Contenido del segundo post', 'Programacion', 1),
('Tercer Post', 'Contenido del tercer post', 'NodeJS', 2);
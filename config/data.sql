
CREATE DATABASE cheap_fuel

use cheap_fuel

CREATE TABLE fuel_types(
    id int AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL
);
CREATE TABLE gas_station(
    id int AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);
CREATE TABLE gas_station_fuel_type(
    id int AUTO_INCREMENT PRIMARY KEY,
    gas_station_branch_id int NOT NULL,
    fuel_type_id int NOT NULL,
    price DECIMAL(8, 2) NOT NULL,
    is_exists BOOLEAN NOT NULL,
    FOREIGN KEY(gas_station_branch_id) 
    REFERENCES gas_station_branch(id),
    FOREIGN KEY(fuel_type_id) 
    REFERENCES fuel_types(id)
);
CREATE TABLE gas_station_branch(
    id int AUTO_INCREMENT PRIMARY KEY,
    gas_station_id int NOT NULL,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    location VARCHAR(255) NOT NULL,
    phone_number VARCHAR(255) NOT NULL,
    FOREIGN KEY(gas_station_id) 
    REFERENCES gas_station(id)
);

show tables

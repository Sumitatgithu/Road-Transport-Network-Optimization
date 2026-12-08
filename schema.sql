CREATE DATABASE IF NOT EXISTS road_transport;
USE road_transport;

CREATE TABLE IF NOT EXISTS locations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  address VARCHAR(255) NOT NULL,
  latitude DECIMAL(10, 7) NOT NULL,
  longitude DECIMAL(10, 7) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO locations (name, address, latitude, longitude) VALUES
('Andheri Warehouse', 'Andheri East, Mumbai', 19.1197, 72.8468),
('Bandra Delivery', 'Bandra West, Mumbai', 19.0607, 72.8362),
('Dadar Delivery', 'Dadar, Mumbai', 19.0178, 72.8478),
('Powai Delivery', 'Powai, Mumbai', 19.1176, 72.9060);

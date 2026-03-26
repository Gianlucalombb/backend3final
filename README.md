# Backend III - Entrega Final

## Docker Hub

https://hub.docker.com/r/gianlucalombb/backend3final

## Cómo correr el proyecto

### 1. Clonar repo

git clone TU_LINK_DE_GITHUB

### 2. Construir imagen

docker build -t backend3final .

### 3. Ejecutar contenedor

docker run -p 8080:8080 backend3final

### 4. Swagger

http://localhost:8080/apidocs
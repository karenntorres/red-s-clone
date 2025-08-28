# 1. Usa una imagen base con Node.js
FROM node:20-alpine

# 2. Crea y usa un directorio de trabajo
WORKDIR /app

# 3. Copia los archivos del proyecto Angular
COPY . .

# 4. Instala dependencias
RUN npm install

# 5. Expone el puerto 4200 (por defecto de ng serve)
EXPOSE 4200

# 6. Comando para iniciar el servidor de desarrollo
CMD ["npx", "ng", "serve", "--host", "0.0.0.0"]
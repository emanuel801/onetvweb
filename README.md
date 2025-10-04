## APP Web Yottalan

### Requisitos

- Node.JS v12
- NPM
- NPM REACT-SCRIPTS
- CURL
- NGINX

### Instalación Requisitos
`> apt install curl`

`> curl -sL https://deb.nodesource.com/setup_12.x -o /tmp/nodesource_setup.sh`

`> sudo bash /tmp/nodesource_setup.sh`

`> sudo apt install nodejs`

`> node -v`

`> apt install npm`

`> apt install nginx`


### Iniciar proyecto

Clonar repositorio en /home, eliminar la carpeta **node_modules** si es que existe.
`> git clone https://github.com/emanuel801/yottatvappweb.git`

`> npm install`

`> npm start`


**verificamos que se inicia el proyecto correctamente**

Hacemos deploy del proyecto
`> npm run build`

### Configurar Nginx

La ruta del proyecto para definir en el site-available es
`root /home/**ruta_proyecto**/build;`
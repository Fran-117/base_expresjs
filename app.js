const express = require( 'express'); //Trae el framework(node_modules)
const path = require('path'); //Trae el modulo path que es para crear ruta sin errores 
const mongoose = require('mongoose'); //Trae la librería para conectar con MongoDB
const app = express(); //Ejecuta express

//Const es para crear "variable" que no cambia pero que usa el código de lo que pide "require", es como crear una funcioón

app.use (express.static(path.join(__dirname, 'public')));
//Trae todo l oque esta en la carpeta public y lo precarga

app.use(express.urlencoded({ extended: true}));
//Permite que Express pueda leer los datos del formulario del html

mongoose.connect('mongodb://localhost:27017/base_expresjs', {
})
.then(() => console.log('Conectado a MongoDB'))
.catch(err => console.error('Hiciste algo muy mal', err));
//Conecta con la base de datos, si no existe la crea

const Usuario = mongoose.model('Cliente', {
    nombre: String,
    email: String,
    numero: String
});
//Crea un "modelo/tabla" con los campos designados

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'vista', 'index.html'));
});
//Cuando el usuario entre a la raiz del sitio, le envia el archivo index.html

app.post('/datos', async (req, res) => {
    const { nombre, email, numero} = req.body;
    const nuevoUsuario = new Usuario({ nombre, email, numero});
    await nuevoUsuario.save();
    res.send(`<h2>Gracias por registrarte, ${nombre}!</h2>`);
});
//Recibe los datos contenidos en req.body y crea un nuevo usuario

const PORT = 300; //Puerto donde correrá el servidor

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
//Ejecuta el servidor en el puerto designado y muestra un mensaje en la consola


app.post('/user', async (req, res) => {
    const numeroRegistrado = req.body.numero;
    try {
        const user = await Usuario.findOne({ numero: numeroRegistrado });

        if (user){
            res.sendFile(path.join(__dirname, 'vista','controlador.html' ))
        } else {
            res.send('NO ESTAS REGISTRADO')
        }
    } catch (error) {
        res.status(500).send('Error del servidor');
        console.error('Error al verificar el usuario:', error);
    }
    })
//Recibe los datos contenidos en req.body y verifica si el usuario está registrado

app.get('/api/usuarios', async (req, res) => {
    try {
        const usuarios = await Usuario.find();
        res.json(usuarios);
    } catch (error) {
        res.status(500).send('Error del servidor');
        console.error('Error al obtener los usuarios:', error);
    }
});
//Proporciona una API para obtener todos los usuarios en formato JSON
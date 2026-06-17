import { Producto } from "./Producto.js";


//OBJETOS LITERALES
const producto = {
    nombre: "Mouse Gamer",
    precio: 35990,
    stock:10,
    vender: function() {
        this.stock--
    }
}

//CLASES, OBJETOS E INSTANCIAS


const mouse = new Producto("Mouse Gamer el más mejol", 15990, 100);
const teclado = new Producto("Teclado RGB GAMER", 12990, 15);

mouse.vender();

console.log(mouse);
console.log(teclado);

//ABSTRACCIÓN

class Carrito {
    constructor(){
        this.productos = []
    }
    agregarProducto(producto) {
        this.productos.push(producto);
    }
    calcularMontoTotal(){
        let total = 0;
        this.productos.forEach(p => {
            total += p.precio;
        });
        return total;
    }
}
let carrito = new Carrito();

mouse.precio = 10;
carrito.agregarProducto(mouse);
carrito.agregarProducto(teclado);
console.log(carrito.calcularMontoTotal());

//ENCAPSULACIÓN

class Cuenta {
    #saldo = 0
    depositar(monto){
        if(monto >0){
            this.#saldo += monto;
        }
    }

    verSaldo(){
        return this.#saldo;
    }
}

const miCuenta = new Cuenta();
miCuenta.depositar(10000000);
console.log(miCuenta.verSaldo());


//HERENCIA

class Usuario{
    constructor(nombre, email){
        this.nombre = nombre
        this.email = email
    }
    saludar(){
        return `Hola soy ${this.nombre}`;
    }
}

class Administrador extends Usuario {
    constructor(nombre, email, rol){
        super(nombre, email)
        this.rol = rol
    }

    eliminarProducto(){
        return `${this.nombre} elimnó un producto.`;
    }
}
const user = new Usuario("Darwin", "darwin@latinmail.com");

const admin = new Administrador("Darwin", "darwin@latinmail.com", "admin");

console.log(admin.saludar());
console.log(admin.eliminarProducto());

//POLIMORFISMO

class MetodoPago{
    pagar(){
        return "Procesando pago..."
    }
}

class PagoTarjeta extends MetodoPago {
    pagar() {
        return "Pagando con tarjeta"
    }
}

class Transferencia extends MetodoPago {
    pagar() {
        return "Pagando con transferencia"
    }
}

const pagos = [new PagoTarjeta(), new Transferencia()];

pagos.forEach(pay => {
    console.log(pay.pagar());
});

//PARAMETROS CON VALOR POR DEFECTO
function calcularDescuento(precio, descuento = 0){
    return precio - (precio * descuento);
}

//DESTRUCTURING

// const {nombre, precio} = producto;

// console.log(nombre, precio);

const categorias = ['tecnologia', 'hogar', 'ropa'];
const [primerElemento] = categorias;

console.log(primerElemento);

//SPREAD OPERATOR

const productoDiferente = {
    nombre: 'Vino Carmenere',
    precio: 16990
}

const productoDiferenteConStock = {
    ...productoDiferente, stock: 5
}

console.log(productoDiferenteConStock);

const nuevasCategorias = [...categorias, 'jardin'];

console.log(nuevasCategorias);
console.log(categorias);

//REST OPERATOR

function sumarNumeros(...numeros){
    let total = 0
    numeros.forEach((num) => {
        total += num;
    });
    return total;
}

console.log(sumarNumeros(10, 5, 10, 5, 10, 5));


const {nombre, ...restoDatos} = producto;

console.log(restoDatos);



const consultarStock = () => {
return new Promise((resolve, reject) => {
    const hayStock = true
    setTimeout(() => {
        if(hayStock){
            resolve('Producto disponible');
        }
        else {
            reject('Producto sin stock');
        }
    }, 5000)
    });
}

consultarStock().then(resp => console.log(resp))
                .catch(err => console.error(err));



const revisarStock = async() => {
    try {
        const resp = await consultarStock();
        console.log(resp);
    } catch (err) {
        console.error(err);
    }
}
revisarStock();


const obtenerProductos = async () => {
    try {
        const resp = await fetch("https://fakestoreapi.com/products");
        const productitos = await resp.json();
        console.log(productitos);
    } catch (err) {
        console.log("Error en la api de productos");
        
    }
}

obtenerProductos();
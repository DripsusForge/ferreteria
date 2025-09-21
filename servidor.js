const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Array para almacenar los productos de ferretería
let productos = [
  {
    idProducto: 1,
    nombre: "Martillo",
    categoria: "Herramientas",
    precio: 25000,
    stock: 15,
    proveedor: "Herramientas SA"
  },
  {
    idProducto: 2,
    nombre: "Tornillos 1/4",
    categoria: "Tornillería",
    precio: 500,
    stock: 200,
    proveedor: "Tornillos Ltda"
  }
];

// Rutas para productos

// GET - Obtener todos los productos
app.get('/productos', (req, res) => {
  res.json(productos);
});

// GET - Obtener producto por ID
app.get('/productos/:idProducto', (req, res) => {
  const id = parseInt(req.params.idProducto);
  const producto = productos.find(p => p.idProducto === id);
  
  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  
  res.json(producto);
});

// POST - Crear nuevo producto
app.post('/productos', (req, res) => {
  const { nombre, categoria, precio, stock, proveedor } = req.body;
  
  // Verificar si el producto ya existe
  const existe = productos.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
  if (existe) {
    return res.status(400).json({ error: 'El producto ya existe' });
  }
  
  // Crear nuevo producto
  const nuevoProducto = {
    idProducto: productos.length > 0 ? Math.max(...productos.map(p => p.idProducto)) + 1 : 1,
    nombre,
    categoria,
    precio,
    stock,
    proveedor
  };
  
  productos.push(nuevoProducto);
  res.status(201).json(nuevoProducto);
});

// PUT - Actualizar producto
app.put('/productos/:idProducto', (req, res) => {
  const id = parseInt(req.params.idProducto);
  const { nombre, categoria, precio, stock, proveedor } = req.body;
  
  const productoIndex = productos.findIndex(p => p.idProducto === id);
  if (productoIndex === -1) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  
  // Actualizar campos si se proporcionan
  if (nombre) productos[productoIndex].nombre = nombre;
  if (categoria) productos[productoIndex].categoria = categoria;
  if (precio) productos[productoIndex].precio = precio;
  if (stock !== undefined) productos[productoIndex].stock = stock;
  if (proveedor) productos[productoIndex].proveedor = proveedor;
  
  res.json(productos[productoIndex]);
});

// DELETE - Eliminar producto
app.delete('/productos/:idProducto', (req, res) => {
  const id = parseInt(req.params.idProducto);
  
  const productoIndex = productos.findIndex(p => p.idProducto === id);
  if (productoIndex === -1) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  
  const eliminado = productos.splice(productoIndex, 1);
  res.json({ mensaje: 'Producto eliminado', producto: eliminado[0] });
});

// Rutas adicionales para categorías
app.get('/categorias', (req, res) => {
  const categorias = [...new Set(productos.map(p => p.categoria))];
  res.json(categorias);
});

// Ruta para buscar productos por categoría
app.get('/productos/categoria/:categoria', (req, res) => {
  const categoria = req.params.categoria;
  const productosPorCategoria = productos.filter(p => 
    p.categoria.toLowerCase().includes(categoria.toLowerCase())
  );
  res.json(productosPorCategoria);
});

// Ruta para productos con stock bajo (menos de 10 unidades)
app.get('/productos/stock/bajo', (req, res) => {
  const stockBajo = productos.filter(p => p.stock < 10);
  res.json(stockBajo);
});

// Iniciar servidor
app.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});

module.exports = app;
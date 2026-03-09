const sequelize = require("./database");
const Producto = require("./Producto");

async function main() {
  try {
    await sequelize.sync();

    // 1. Crear un Producto (.create)
    const nuevoProducto = await Producto.create({
      nombre: "Laptop",
      precio: 1200.50
    });

    console.log("Producto creado:", nuevoProducto.toJSON());

    // 2. Leer Productos (.findAll y .findByPk)
    const todosLosProductos = await Producto.findAll();

    console.log("Todos los productos:");
    console.log(todosLosProductos.map(p => p.toJSON()));

    const producto = await Producto.findByPk(1);

    console.log("Producto con ID 1:");
    console.log(producto.toJSON());

    // 3. Actualizar un Producto (.update)
    await Producto.update(
      { precio: 1150 },
      { where: { id: 1 } }
    );

    console.log("Producto actualizado");

    // 4. Eliminar un Producto (.destroy)
    await Producto.destroy({
      where: { id: 2 }
    });

    console.log("Producto eliminado");

  } catch (error) {
    console.error("Error en la operación:", error.message);
  }
}

main();
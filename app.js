const sequelize = require("./database");
const Producto = require("./Producto");

async function main() {

  await sequelize.sync();

  console.log("Tabla sincronizada");

  const producto = await Producto.create({
    nombre: "Laptop",
    precio: 1200.50
  });

  console.log("Producto creado:", producto.toJSON());

  const productos = await Producto.findAll();

  console.log("Todos los productos:");
  console.log(productos.map(p => p.toJSON()));

  const producto1 = await Producto.findByPk(1);

  console.log("Producto con ID 1:");
  console.log(producto1.toJSON());


  await Producto.update(
    { precio: 1150 },
    { where: { id: 1 } }
  );

  console.log("Producto actualizado");


  await Producto.destroy({
    where: { id: 2 }
  });

  console.log("Producto eliminado");

}

main();
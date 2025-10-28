class Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;

  constructor(id: number, nombre: string, precio: number, stock: number) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }
}

class Inventario {
  productos: Producto[] = [];

  agregarProducto(producto: Producto): void {
    this.productos.push(producto);
  }

  buscarPorNombre(nombre: string): Producto | string {
    const encontrado = this.productos.find(p => p.nombre === nombre);
    return encontrado ? encontrado : "Producto no encontrado";
  }

  listarTodos(): void {
    console.log("Lista de productos:");
    this.productos.forEach(p => {
      console.log(`${p.id} - ${p.nombre} - $${p.precio} - Stock: ${p.stock}`);
    });
  }

  valorTotal(): number {
    return this.productos.reduce((total, p) => total + p.precio * p.stock, 0);
  }
}

const inventario = new Inventario();
inventario.agregarProducto(new Producto(1, "Camiseta", 50000, 10));
inventario.agregarProducto(new Producto(2, "Pantalón", 80000, 5));

inventario.listarTodos();
console.log("Valor total del inventario:", inventario.valorTotal());
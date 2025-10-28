interface Usuario {
  id: number;
  nombre: string;
  correo: string;
  activo: boolean;
}

class UsuarioService {
  private usuarios: Usuario[] = [];

  crear(usuario: Usuario): void {
    this.usuarios.push(usuario);
  }

  desactivar(id: number): void {
    const usuario = this.usuarios.find(u => u.id === id);
    if (usuario) {
      usuario.activo = false;
    } else {
      console.log("Usuario no encontrado");
    }
  }

  listaActivos(): void {
    const activos = this.usuarios.filter(u => u.activo);
    console.log("Usuarios activos:");
    activos.forEach(u => console.log(`${u.id} - ${u.nombre}`));
  }
}

const servicio = new UsuarioService();
servicio.crear({ id: 1, nombre: "Ana", correo: "ana@mail.com", activo: true });
servicio.crear({ id: 2, nombre: "Luis", correo: "luis@mail.com", activo: true });

servicio.listaActivos();
servicio.desactivar(2);
servicio.listaActivos();
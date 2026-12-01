import { Injectable, signal } from '@angular/core';
import { Producto } from '../models/tienda.model';
import { leerLista, guardarLista } from './almacenamiento';
import { tieneStock } from '../utils/validadores';

/** Productos semilla heredados de Pandiwi 3D, Sumativa 1 (solo ejemplos ficticios). */
export const PRODUCTOS_INICIALES: Producto[] = [
  { id:1, nombre:'Dragón articulado', categoria:'figuras', precio:9900, descripcion:'Figura flexible de fantasía con movimiento en sus articulaciones.', imagen:'/img/dragon.svg', stock:12, etiqueta:'Favorito' },
  { id:2, nombre:'Astronauta espacial', categoria:'figuras', precio:12900, descripcion:'Figura decorativa de astronauta para escritorios y estanterías.', imagen:'/img/astronauta.svg', stock:8, etiqueta:'Nuevo' },
  { id:3, nombre:'Llavero corazón', categoria:'llaveros', precio:3500, descripcion:'Llavero con diseño de corazón, ideal para personalizar.', imagen:'/img/corazon.svg', stock:25, etiqueta:'Personalizable' },
  { id:4, nombre:'Llavero control gamer', categoria:'llaveros', precio:3900, descripcion:'Accesorio de temática gamer para mochila o llaves.', imagen:'/img/control.svg', stock:18, etiqueta:'Popular' },
  { id:5, nombre:'Soporte de audífonos', categoria:'accesorios', precio:11900, descripcion:'Soporte práctico para organizar un escritorio de juego o trabajo.', imagen:'/img/audifonos.svg', stock:10, etiqueta:'Funcional' },
  { id:6, nombre:'Porta lápices geométrico', categoria:'accesorios', precio:6500, descripcion:'Organizador de escritorio con formas modernas.', imagen:'/img/lapices.svg', stock:16, etiqueta:'Diseño' },
  { id:7, nombre:'Maceta mini', categoria:'decoracion', precio:5900, descripcion:'Pequeña maceta decorativa para una planta artificial.', imagen:'/img/maceta.svg', stock:22, etiqueta:'Decoración' },
  { id:8, nombre:'Luna luminosa', categoria:'decoracion', precio:14900, descripcion:'Pieza decorativa con textura lunar. No incluye iluminación real.', imagen:'/img/luna.svg', stock:7, etiqueta:'Destacado' },
];
const CLAVE = 'pandiwi_angular_catalogo_s6';
/**
 * Servicio compartido del catálogo. Centraliza lecturas, altas, cambios, bajas y stock.
 * @description Utiliza señales y almacenamiento de demostración; no existe servidor.
 */
@Injectable({ providedIn: 'root' })
export class CatalogoService {
  private readonly estado = signal<Producto[]>(leerLista(CLAVE, PRODUCTOS_INICIALES.map(p => ({ ...p }))));
  /** Señal de productos para ngFor y páginas de detalle. */
  readonly productos = this.estado.asReadonly();
  /** Busca un producto por su identificador en el catálogo. */
  buscar(id: number): Producto | undefined { return this.estado().find(p => p.id === id); }
  /**
   * Agrega o modifica un producto comprobando datos básicos.
   * @param datos Producto a guardar (id 0 para producto nuevo).
   */
  guardar(datos: Producto): void {
    if (datos.nombre.trim().length < 2 || datos.descripcion.trim().length === 0 ||
        !Number.isInteger(datos.precio) || datos.precio < 100 || !Number.isInteger(datos.stock) || datos.stock < 0) {
      throw new Error('Producto inválido: revisa nombre, descripción, precio y stock.');
    }
    const copia = this.estado().map(p => ({ ...p }));
    const id = datos.id || Math.max(Date.now(), ...copia.map(p => p.id)) + 1;
    const idx = copia.findIndex(p => p.id === id);
    const nuevo = { ...datos, id };
    if (idx >= 0) copia[idx] = nuevo; else copia.push(nuevo);
    guardarLista(CLAVE, copia); this.estado.set(copia);
  }
  /** Elimina un producto por id, sin borrar pedidos ya registrados. */
  eliminar(id: number): void {
    const copia = this.estado().filter(p => p.id !== id);
    guardarLista(CLAVE, copia); this.estado.set(copia);
  }
  /** Descuenta el inventario solo cuando hay suficientes unidades. */
  descontar(items: {id:number;cantidad:number}[]): void {
    const copia = this.estado().map(p => ({ ...p }));
    for (const item of items) {
      const p = copia.find(x => x.id === item.id);
      if (!p || !tieneStock(p.stock, item.cantidad)) throw new Error('Stock insuficiente. Revisa tu carrito.');
      p.stock -= item.cantidad;
    }
    guardarLista(CLAVE, copia); this.estado.set(copia);
  }
  /** Restablece los artículos ficticios originales de la tienda. */
  restaurar(): void {
    const copia = PRODUCTOS_INICIALES.map(p => ({ ...p }));
    guardarLista(CLAVE, copia); this.estado.set(copia);
  }
}

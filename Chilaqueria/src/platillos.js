// ============================================================
// Lista de platillos de la Chilaquería
// Para agregar un nuevo platillo, copia un objeto y cambia los datos.
// La búsqueda filtra por nombre automáticamente.
// ============================================================

const platillos = [
  {
    id: 1,
    nombre: 'Chilaquiles Verdes',
    descripcion: 'Totopos crujientes bañados en salsa verde con crema, queso fresco, cebolla.',
    precio: '$70',
    badge: 'Popular',
    imagenes: 'imagenes/chilaquiles-primal-12.jpg',
    gradient: 'linear-gradient(135deg, #2D7A3A, #1B5E28)',
  },
  {
    id: 2,
    nombre: 'Chilaquiles Rojos',
    descripcion: 'Totopos con salsa roja de chile guajillo, pollo deshebrado, crema y queso fresco y cebolla.',
    precio: '$70',
    badge: 'Popular',
    imagenes: 'imagenes/chilaquiles-rojos.jpg',
    gradient: 'linear-gradient(135deg, #C41E2A, #8B0000)',
  },
  {
    id: 3,
    nombre: 'Enmoladas',
    descripcion: 'Tortillas bañadas en mole,pollo deshebrado , crema y queso fresco.',
    precio: '$70',
    badge: 'Destacado',
    imagenes: 'imagenes/images.jpg',
    gradient: 'linear-gradient(135deg, #F5A623, #D4891A)',
  },
  {
    id: 4,
    nombre: 'Enchiladas verdes',
    descripcion: 'Tortillas rellenas de pollo bañadas en salsa verde ,cubiertas con crema , queso rallado y un poco de lechuga.',
    precio: '$65',
    badge: 'Clásico',
    imagenes: 'imagenes/enchiladas-verdes.jpg',
    gradient: 'linear-gradient(135deg, #4A8C5C, #2E6B3E)',
  },
  {
    id: 5,
    nombre: 'Pozole',
    descripcion: 'Delicioso  pozole casero y mexicano.',
    precio: '$120',
    badge: 'Especial',
    imagenes: 'imagenes/pozole.jpg',
    gradient: 'linear-gradient(135deg, #B8420F, #8B2500)',
  },
  {
    id: 6,
    nombre: 'Desayunos',
    descripcion: 'Huevo a tu gusto,café ,pan.',
    precio: '$80',
    badge: 'Desayuno',
    imagenes: 'imagenes/desayuno.jpg',
    gradient: 'linear-gradient(135deg, #D4891A, #A66B14)',
  },
  {
    id: 7,
    nombre: 'Coca´Cola',
    descripcion: 'Coca´Cola fria',
    precio: '$30',
    badge: 'Bebida',
    imagenes: 'imagenes/coca.jpg',
    gradient: 'linear-gradient(135deg, #D4891A, #A66B14)',
  },
  {
    id: 8,
    nombre: 'Agua de jamaica',
    descripcion: 'Agua de jamaica fresca',
    precio: '$25',
    badge: 'Bebida',
    imagenes: 'imagenes/agua.jpg',
    gradient: 'linear-gradient(135deg, #D4891A, #A66B14)',
  },
  {
    id: 9,
    nombre: 'Boning',
    descripcion: 'Boing del sabor de su preferencia',
    precio: '$25',
    badge: 'Bebida',
    imagenes: 'imagenes/boing.jpg',
    gradient: 'linear-gradient(135deg, #D4891A, #A66B14)',
  },
]

export default platillos

// ============================================================
// Lista de platillos de la Chilaquería
// Para agregar un nuevo platillo, copia un objeto y cambia los datos.
// La búsqueda filtra por nombre automáticamente.
// ============================================================

const platillos = [
  {
    id: 1,
    nombre: 'Chilaquiles Verdes',
    descripcion: 'Totopos crujientes bañados en salsa verde con crema, queso fresco, cebolla y aguacate.',
    precio: '$89',
    badge: 'Popular',
    emoji: '🟢',
    gradient: 'linear-gradient(135deg, #2D7A3A, #1B5E28)',
  },
  {
    id: 2,
    nombre: 'Chilaquiles Rojos',
    descripcion: 'Totopos con salsa roja de chile guajillo, pollo deshebrado, crema ácida y queso cotija.',
    precio: '$95',
    badge: 'Favorito',
    emoji: '🔴',
    gradient: 'linear-gradient(135deg, #C41E2A, #8B0000)',
  },
  {
    id: 3,
    nombre: 'Chilaquiles Especiales',
    descripcion: 'La estrella de la casa: salsa secreta de la abuela con arrachera, gratinados con queso Oaxaca.',
    precio: '$125',
    badge: 'Nuevo',
    emoji: '🌟',
    gradient: 'linear-gradient(135deg, #F5A623, #D4891A)',
  },
  {
    id: 4,
    nombre: 'Enchiladas Suizas',
    descripcion: 'Tortillas rellenas de pollo bañadas en cremosa salsa verde con queso gratinado.',
    precio: '$110',
    badge: 'Clásico',
    emoji: '🧀',
    gradient: 'linear-gradient(135deg, #4A8C5C, #2E6B3E)',
  },
  {
    id: 5,
    nombre: 'Tacos de Birria',
    descripcion: 'Tacos dorados de birria de res con consomé, cebolla, cilantro y salsa roja.',
    precio: '$99',
    badge: 'Especial',
    emoji: '🌮',
    gradient: 'linear-gradient(135deg, #B8420F, #8B2500)',
  },
  {
    id: 6,
    nombre: 'Molletes Tradicionales',
    descripcion: 'Bolillo crujiente con frijoles refritos, queso gratinado, pico de gallo y aguacate.',
    precio: '$75',
    badge: 'Desayuno',
    emoji: '🍞',
    gradient: 'linear-gradient(135deg, #D4891A, #A66B14)',
  },
]

export default platillos

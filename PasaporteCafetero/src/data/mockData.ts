export const MUNICIPIOS = [
  { id: 'ibague', nombre: 'Ibagué', color: '#6B4226', emoji: '☕' },
  { id: 'planadas', nombre: 'Planadas', color: '#2E7D32', emoji: '🌿' },
  { id: 'rioblanco', nombre: 'Rio Blanco', color: '#1565C0', emoji: '💧' },
  { id: 'casabianca', nombre: 'Casabianca', color: '#F57F17', emoji: '🌻' },
  { id: 'herrera', nombre: 'Herrera', color: '#6A1B9A', emoji: '🍇' },
  { id: 'alpujarra', nombre: 'Alpujarra', color: '#00695C', emoji: '🌱' },
  { id: 'ataco', nombre: 'Ataco', color: '#BF360C', emoji: '🔥' },
  { id: 'chaparral', nombre: 'Chaparral', color: '#4E342E', emoji: '🪵' },
];

export const STANDS = [
  { id: 's1', nombre: 'Café Planadas Premium', municipioId: 'planadas', productos: ['Café especial', 'Tostión media'], activo: true },
  { id: 's2', nombre: 'Artesanías Ibagué', municipioId: 'ibague', productos: ['Sombreros', 'Canastos', 'Tejidos'], activo: true },
  { id: 's3', nombre: 'Sabores del Rio Blanco', municipioId: 'rioblanco', productos: ['Arepas', 'Café de altura', 'Mermeladas'], activo: true },
  { id: 's4', nombre: 'Oro Verde Casabianca', municipioId: 'casabianca', productos: ['Café orgánico', 'Panela'], activo: true },
  { id: 's5', nombre: 'Herrera Natural', municipioId: 'herrera', productos: ['Frutas deshidratadas', 'Aromáticas'], activo: true },
  { id: 's6', nombre: 'Café Alpujarra', municipioId: 'alpujarra', productos: ['Café filtrado', 'Catas en vivo'], activo: true },
  { id: 's7', nombre: 'Ataco Fuerte', municipioId: 'ataco', productos: ['Tostión oscura', 'Café molido'], activo: true },
  { id: 's8', nombre: 'Maderas Chaparral', municipioId: 'chaparral', productos: ['Artesanías en madera', 'Cafeteras'], activo: true },
];

export const PREMIOS = [
  { id: 'p1', nombre: 'Kit Cafetero Premium', umbralPuntos: 500, icono: '🏆' },
  { id: 'p2', nombre: 'Experiencia Cata Privada', umbralPuntos: 300, icono: '🥇' },
  { id: 'p3', nombre: 'Bolsa Café Especial 1kg', umbralPuntos: 150, icono: '🥈' },
  { id: 'p4', nombre: 'Taza Coleccionable Tolima', umbralPuntos: 80, icono: '🥉' },
];

export const NIVELES = [
  { nombre: 'Visitante', minPuntos: 0, color: '#888' },
  { nombre: 'Degustador', minPuntos: 100, color: '#6B4226' },
  { nombre: 'Conocedor', minPuntos: 250, color: '#2E7D32' },
  { nombre: 'Embajador Cafetero', minPuntos: 500, color: '#F57F17' },
];

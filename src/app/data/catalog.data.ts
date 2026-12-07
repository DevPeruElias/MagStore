export interface GamePackage {
  id: string;
  category: string;
  amount: string;
  bonus?: string;
  pricePen: number;
  iconType: 'diamond' | 'gold' | 'robux' | 'pass' | 'coin';
}

export interface GameItem {
  slug: string;
  name: string;
  subtitle: string;
  bannerGradient: string;
  accentColor: string;
  requiresServer?: boolean;
  idLabel: string;
  idPlaceholder: string;
  idHint: string;
  categories: string[];
  packages: GamePackage[];
}

export interface OrderItem {
  orderCode: string;
  gameName: string;
  packageLabel: string;
  playerId: string;
  serverId?: string;
  paymentMethod: string;
  amountPen: number;
  status: 'EN_REVISION' | 'PAGADO'; // Solo Amarillo o Verde
  createdAt: string;
}

export const GAMES_CATALOG: GameItem[] = [
  {
    slug: 'free-fire',
    name: 'Free Fire',
    subtitle: 'Diamantes, membresías y pases de nivel',
    bannerGradient: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 55%, #0f172a 100%)',
    accentColor: '#8b5cf6',
    idLabel: 'ID de jugador',
    idPlaceholder: 'Ej. 12345678',
    idHint: 'Ingresa el ID de tu cuenta de Free Fire (6 a 15 dígitos).',
    categories: ['Diamantes', 'Membresías', 'Extras', 'Pases de nivel'],
    packages: [
      { id: 'ff-100', category: 'Diamantes', amount: '100', bonus: '+ 10 de bono', pricePen: 4.50, iconType: 'diamond' },
      { id: 'ff-310', category: 'Diamantes', amount: '310', bonus: '+ 31 de bono', pricePen: 12.90, iconType: 'diamond' },
      { id: 'ff-520', category: 'Diamantes', amount: '520', bonus: '+ 52 de bono', pricePen: 21.50, iconType: 'diamond' },
      { id: 'ff-1060', category: 'Diamantes', amount: '1,060', bonus: '+ 106 de bono', pricePen: 42.00, iconType: 'diamond' },
      { id: 'ff-2180', category: 'Diamantes', amount: '2,180', bonus: '+ 218 de bono', pricePen: 84.00, iconType: 'diamond' },
      { id: 'ff-3240', category: 'Diamantes', amount: '3,240', bonus: '+ 324 de bono', pricePen: 125.00, iconType: 'diamond' },
      { id: 'ff-5600', category: 'Diamantes', amount: '5,600', bonus: '+ 560 de bono', pricePen: 205.00, iconType: 'diamond' },
      { id: 'ff-11200', category: 'Diamantes', amount: '11,200', bonus: '+ 1,120 de bono', pricePen: 405.00, iconType: 'diamond' },
      { id: 'ff-16800', category: 'Diamantes', amount: '16,800', bonus: '+ 1,680 de bono', pricePen: 605.00, iconType: 'diamond' },
      { id: 'ff-sem', category: 'Membresías', amount: 'Tarjeta Semanal', bonus: '450 Diamantes totales', pricePen: 8.50, iconType: 'pass' },
      { id: 'ff-men', category: 'Membresías', amount: 'Tarjeta Mensual', bonus: '2,600 Diamantes totales', pricePen: 39.90, iconType: 'pass' },
      { id: 'ff-evo', category: 'Extras', amount: 'Pase Booyah', bonus: 'Acceso Premium', pricePen: 14.50, iconType: 'pass' },
      { id: 'ff-lvl', category: 'Pases de nivel', amount: 'Pase de Nivel', bonus: 'Hasta 800 Diamantes', pricePen: 11.00, iconType: 'pass' }
    ]
  },
  {
    slug: 'roblox',
    name: 'Roblox',
    subtitle: 'Recarga directa de Robux a tu cuenta',
    bannerGradient: 'linear-gradient(135deg, #0f172a 0%, #0e7490 55%, #1e1b4b 100%)',
    accentColor: '#06b6d4',
    idLabel: 'Usuario de Roblox',
    idPlaceholder: 'Ej. EliasGamerPE',
    idHint: 'Ingresa tu nombre de usuario exacto de Roblox (sin @).',
    categories: ['Robux Directos', 'Roblox Premium'],
    packages: [
      { id: 'rbx-80', category: 'Robux Directos', amount: '80 Robux', bonus: 'Entrega directa', pricePen: 4.90, iconType: 'robux' },
      { id: 'rbx-400', category: 'Robux Directos', amount: '400 Robux', bonus: '+ 40 de bono', pricePen: 21.90, iconType: 'robux' },
      { id: 'rbx-800', category: 'Robux Directos', amount: '800 Robux', bonus: '+ 80 de bono', pricePen: 42.50, iconType: 'robux' },
      { id: 'rbx-1700', category: 'Robux Directos', amount: '1,700 Robux', bonus: '+ 170 de bono', pricePen: 83.00, iconType: 'robux' },
      { id: 'rbx-4500', category: 'Robux Directos', amount: '4,500 Robux', bonus: '+ 450 de bono', pricePen: 205.00, iconType: 'robux' },
      { id: 'rbx-10000', category: 'Robux Directos', amount: '10,000 Robux', bonus: '+ 1,000 de bono', pricePen: 410.00, iconType: 'robux' },
      { id: 'rbx-prem-450', category: 'Roblox Premium', amount: 'Premium 450', bonus: 'Suscripción mensual', pricePen: 22.90, iconType: 'pass' }
    ]
  },
  {
    slug: 'blood-strike',
    name: 'Blood Strike',
    subtitle: 'Oro y pases de batalla',
    bannerGradient: 'linear-gradient(135deg, #1f1218 0%, #7f1d1d 55%, #0f172a 100%)',
    accentColor: '#f43f5e',
    idLabel: 'ID de jugador',
    idPlaceholder: 'Ej. 123456789',
    idHint: 'Ingresa un ID de 6 a 20 dígitos.',
    categories: ['Oro', 'Pase'],
    packages: [
      { id: 'bs-100', category: 'Oro', amount: '100', bonus: '+ 5 de bono', pricePen: 4.20, iconType: 'gold' },
      { id: 'bs-300', category: 'Oro', amount: '300', bonus: '+ 20 de bono', pricePen: 12.50, iconType: 'gold' },
      { id: 'bs-500', category: 'Oro', amount: '500', bonus: '+ 40 de bono', pricePen: 20.50, iconType: 'gold' },
      { id: 'bs-1000', category: 'Oro', amount: '1,000', bonus: '+ 100 de bono', pricePen: 39.90, iconType: 'gold' },
      { id: 'bs-2000', category: 'Oro', amount: '2,000', bonus: '+ 260 de bono', pricePen: 79.00, iconType: 'gold' },
      { id: 'bs-5000', category: 'Oro', amount: '5,000', bonus: '+ 800 de bono', pricePen: 195.00, iconType: 'gold' }
    ]
  },
  {
    slug: 'mobile-legends',
    name: 'Mobile Legends',
    subtitle: 'Diamantes y pases',
    bannerGradient: 'linear-gradient(135deg, #0f172a 0%, #1d4ed8 55%, #312e81 100%)',
    accentColor: '#3b82f6',
    requiresServer: true,
    idLabel: 'ID de jugador',
    idPlaceholder: 'Ej. 122334455',
    idHint: 'Ingresa un ID de 4 a 20 dígitos y tu número de Servidor.',
    categories: ['Diamantes', 'Pase'],
    packages: [
      { id: 'ml-156', category: 'Diamantes', amount: '156', bonus: '+ 16 de bono', pricePen: 11.50, iconType: 'diamond' },
      { id: 'ml-234', category: 'Diamantes', amount: '234', bonus: '+ 23 de bono', pricePen: 16.90, iconType: 'diamond' },
      { id: 'ml-625', category: 'Diamantes', amount: '625', bonus: '+ 81 de bono', pricePen: 43.00, iconType: 'diamond' },
      { id: 'ml-1860', category: 'Diamantes', amount: '1,860', bonus: '+ 335 de bono', pricePen: 125.00, iconType: 'diamond' },
      { id: 'ml-3099', category: 'Diamantes', amount: '3,099', bonus: '+ 589 de bono', pricePen: 208.00, iconType: 'diamond' },
      { id: 'ml-4649', category: 'Diamantes', amount: '4,649', bonus: '+ 883 de bono', pricePen: 310.00, iconType: 'diamond' }
    ]
  },
  {
    slug: 'delta-force',
    name: 'Delta Force',
    subtitle: 'Monedas y paquetes',
    bannerGradient: 'linear-gradient(135deg, #064e3b 0%, #0f172a 100%)',
    accentColor: '#10b981',
    idLabel: 'ID de jugador',
    idPlaceholder: 'Ej. 90817263',
    idHint: 'Ingresa tu UID de Delta Force.',
    categories: ['Monedas'],
    packages: [
      { id: 'df-60', category: 'Monedas', amount: '60', bonus: '+ 6 de bono', pricePen: 4.50, iconType: 'coin' },
      { id: 'df-300', category: 'Monedas', amount: '300', bonus: '+ 35 de bono', pricePen: 21.00, iconType: 'coin' },
      { id: 'df-980', category: 'Monedas', amount: '980', bonus: '+ 120 de bono', pricePen: 65.00, iconType: 'coin' }
    ]
  },
  {
    slug: 'pubg-mobile',
    name: 'PUBG Mobile',
    subtitle: 'UC y paquetes',
    bannerGradient: 'linear-gradient(135deg, #422006 0%, #0f172a 100%)',
    accentColor: '#f59e0b',
    idLabel: 'ID de jugador',
    idPlaceholder: 'Ej. 5123456789',
    idHint: 'Ingresa tu ID numérico de PUBG Mobile.',
    categories: ['UC'],
    packages: [
      { id: 'pubg-60', category: 'UC', amount: '60 UC', pricePen: 4.30, iconType: 'gold' },
      { id: 'pubg-325', category: 'UC', amount: '300 UC', bonus: '+ 25 UC', pricePen: 20.90, iconType: 'gold' },
      { id: 'pubg-660', category: 'UC', amount: '600 UC', bonus: '+ 60 UC', pricePen: 41.50, iconType: 'gold' }
    ]
  },
  {
    slug: 'arena-breakout',
    name: 'Arena Breakout',
    subtitle: 'Bonos y paquetes',
    bannerGradient: 'linear-gradient(135deg, #1e293b 0%, #090b10 100%)',
    accentColor: '#38bdf8',
    idLabel: 'ID de jugador',
    idPlaceholder: 'Ej. 44556677',
    idHint: 'Ingresa tu ID de jugador.',
    categories: ['Bonos'],
    packages: [
      { id: 'ab-60', category: 'Bonos', amount: '60 Bonos', pricePen: 4.50, iconType: 'coin' },
      { id: 'ab-310', category: 'Bonos', amount: '310 Bonos', pricePen: 21.50, iconType: 'coin' }
    ]
  },
  {
    slug: 'farlight-84',
    name: 'Farlight 84',
    subtitle: 'Diamantes y paquetes',
    bannerGradient: 'linear-gradient(135deg, #311042 0%, #0f172a 100%)',
    accentColor: '#c084fc',
    idLabel: 'ID de jugador',
    idPlaceholder: 'Ej. 11223344',
    idHint: 'Ingresa tu ID de Farlight 84.',
    categories: ['Diamantes'],
    packages: [
      { id: 'fl-100', category: 'Diamantes', amount: '100', bonus: '+ 10 de bono', pricePen: 4.60, iconType: 'diamond' },
      { id: 'fl-500', category: 'Diamantes', amount: '500', bonus: '+ 60 de bono', pricePen: 22.00, iconType: 'diamond' }
    ]
  },
  {
    slug: 'zepeto',
    name: 'Zepeto',
    subtitle: 'Gems y coins',
    bannerGradient: 'linear-gradient(135deg, #4c1d95 0%, #1e1b4b 100%)',
    accentColor: '#a855f7',
    idLabel: 'Código Zepeto',
    idPlaceholder: 'Ej. ZPT998',
    idHint: 'Ingresa tu código de perfil Zepeto.',
    categories: ['ZEMs'],
    packages: [
      { id: 'zp-14', category: 'ZEMs', amount: '14 ZEMs', pricePen: 4.50, iconType: 'diamond' },
      { id: 'zp-68', category: 'ZEMs', amount: '68 ZEMs', pricePen: 20.00, iconType: 'diamond' }
    ]
  },
  {
    slug: 'where-winds-meet',
    name: 'Where Winds Meet',
    subtitle: 'Echo Beads',
    bannerGradient: 'linear-gradient(135deg, #164e63 0%, #0f172a 100%)',
    accentColor: '#22d3ee',
    idLabel: 'UID Jugador',
    idPlaceholder: 'Ej. 88271625',
    idHint: 'Ingresa tu UID.',
    categories: ['Echo Beads'],
    packages: [
      { id: 'wwm-60', category: 'Echo Beads', amount: '60 Echo Beads', pricePen: 4.80, iconType: 'coin' },
      { id: 'wwm-300', category: 'Echo Beads', amount: '300 Echo Beads', pricePen: 22.50, iconType: 'coin' }
    ]
  },
  {
    slug: 'marvel-rivals',
    name: 'Marvel Rivals',
    subtitle: 'Lattices',
    bannerGradient: 'linear-gradient(135deg, #713f12 0%, #1e1b4b 100%)',
    accentColor: '#eab308',
    idLabel: 'UID de jugador',
    idPlaceholder: 'Ej. 77182930',
    idHint: 'Ingresa tu UID de Marvel Rivals.',
    categories: ['Lattices'],
    packages: [
      { id: 'mr-100', category: 'Lattices', amount: '100 Lattices', pricePen: 4.50, iconType: 'gold' },
      { id: 'mr-500', category: 'Lattices', amount: '500 Lattices', pricePen: 21.90, iconType: 'gold' }
    ]
  },
  {
    slug: 'honor-of-kings',
    name: 'Honor of Kings',
    subtitle: 'Tokens',
    bannerGradient: 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)',
    accentColor: '#60a5fa',
    idLabel: 'ID de jugador',
    idPlaceholder: 'Ej. 6655443322',
    idHint: 'Ingresa tu ID numérico de Honor of Kings.',
    categories: ['Tokens'],
    packages: [
      { id: 'hok-80', category: 'Tokens', amount: '80 Tokens', pricePen: 4.30, iconType: 'gold' },
      { id: 'hok-400', category: 'Tokens', amount: '400 Tokens', pricePen: 21.00, iconType: 'gold' }
    ]
  }
];

import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as QRCode from 'qrcode';
import { GAMES_CATALOG, GameItem, GamePackage, OrderItem } from './data/catalog.data';

type ViewMode = 'HOME' | 'GAME' | 'CHECKOUT' | 'ORDERS';
type PaymentCategory = 'WALLET' | 'CARD';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  games = GAMES_CATALOG;
  searchQuery = signal('');
  currentView = signal<ViewMode>('HOME');

  selectedGame = signal<GameItem>(GAMES_CATALOG[0]);
  selectedCategory = signal<string>('Diamantes');
  selectedPackage = signal<GamePackage | null>(null);
  playerId = signal('');
  serverId = signal('');
  showIdHelp = signal(false);

  cartCount = signal(0);

  paymentCategory = signal<PaymentCategory>('WALLET');
  selectedWallet = signal<'YAPE' | 'PLIN' | 'LEMON' | 'SIP' | 'DALE'>('YAPE');
  qrDataUrl = signal<string>('');
  operationRef = signal('');
  cardNumber = signal('');
  cardExpiry = signal('');
  cardCvv = signal('');
  cardHolder = signal('');
  currentOrderCode = signal('');

  // Mis Pedidos: Solo Amarillo (EN_REVISION) y Verde (PAGADO)
  orders = signal<OrderItem[]>([
    {
      orderCode: 'CUB-4091',
      gameName: 'Free Fire',
      packageLabel: '310 + 31 de bono Diamantes',
      playerId: '284910442',
      paymentMethod: 'Yape QR',
      amountPen: 12.90,
      status: 'PAGADO',
      createdAt: 'Hoy, 15:40'
    }
  ]);

  showAuthModal = signal(false);
  authMode = signal<'LOGIN' | 'REGISTER'>('LOGIN');
  userEmail = signal<string | null>(null);
  authEmailInput = signal('');
  authPassInput = signal('');
  authNameInput = signal('');

  filteredGames = computed(() => {
    const q = this.searchQuery().toLowerCase().trim();
    if (!q) return this.games;
    return this.games.filter(
      g => g.name.toLowerCase().includes(q) || g.subtitle.toLowerCase().includes(q)
    );
  });

  filteredPackages = computed(() => {
    return this.selectedGame().packages.filter(
      p => p.category === this.selectedCategory()
    );
  });

  otherGames = computed(() => {
    return this.games.filter(g => g.slug !== this.selectedGame().slug).slice(0, 3);
  });

  goHome() {
    this.currentView.set('HOME');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  openGameBySlug(slug: string) {
    const found = this.games.find(g => g.slug === slug);
    if (found) this.openGame(found);
  }

  openGame(game: GameItem) {
    this.selectedGame.set(game);
    this.selectedCategory.set(game.categories[0]);
    this.selectedPackage.set(null);
    this.playerId.set('');
    this.serverId.set('');
    this.currentView.set('GAME');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  selectCategory(cat: string) {
    this.selectedCategory.set(cat);
    this.selectedPackage.set(null);
  }

  selectPackage(pkg: GamePackage) {
    this.selectedPackage.set(pkg);
  }

  addToCart() {
    if (!this.selectedPackage()) return;
    this.cartCount.update(c => c + 1);
  }

  async proceedToCheckout() {
    if (!this.selectedPackage() || !this.playerId().trim()) return;
    const code = 'CUB-' + Math.floor(1000 + Math.random() * 9000);
    this.currentOrderCode.set(code);
    this.currentView.set('CHECKOUT');
    await this.generateWalletQr();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async selectWallet(wallet: 'YAPE' | 'PLIN' | 'LEMON' | 'SIP' | 'DALE') {
    this.selectedWallet.set(wallet);
    await this.generateWalletQr();
  }

  async generateWalletQr() {
    const pkg = this.selectedPackage();
    if (!pkg) return;
    const payload = `CUBITOSTORE|${this.selectedWallet()}|PEDIDO:${this.currentOrderCode()}|MONTO:S/${pkg.pricePen.toFixed(2)}`;
    const url = await QRCode.toDataURL(payload, {
      width: 220,
      margin: 2,
      color: { dark: '#0b0910', light: '#ffffff' }
    });
    this.qrDataUrl.set(url);
  }

  confirmPayment() {
    const pkg = this.selectedPackage();
    if (!pkg) return;

    const isCard = this.paymentCategory() === 'CARD';
    const newOrder: OrderItem = {
      orderCode: this.currentOrderCode(),
      gameName: this.selectedGame().name,
      packageLabel: `${pkg.amount} ${pkg.bonus ? '(' + pkg.bonus + ')' : ''}`,
      playerId: this.playerId(),
      serverId: this.selectedGame().requiresServer ? this.serverId() : undefined,
      paymentMethod: isCard ? 'Tarjeta Crédito/Débito' : `${this.selectedWallet()} QR`,
      amountPen: pkg.pricePen,
      status: isCard ? 'PAGADO' : 'EN_REVISION',
      createdAt: 'Hace un momento'
    };

    this.orders.update(list => [newOrder, ...list]);
    this.operationRef.set('');
    this.currentView.set('ORDERS');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleOrderStatus(orderCode: string) {
    this.orders.update(list =>
      list.map(o =>
        o.orderCode === orderCode
          ? { ...o, status: o.status === 'EN_REVISION' ? 'PAGADO' : 'EN_REVISION' }
          : o
      )
    );
  }

  loginWithGoogle() {
    this.userEmail.set('elias.dev@gmail.com');
    this.showAuthModal.set(false);
  }

  submitEmailAuth() {
    if (!this.authEmailInput().trim()) return;
    this.userEmail.set(this.authEmailInput().trim());
    this.showAuthModal.set(false);
  }
}

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { Currency, ANGOLAN_PROVINCES, SHIPPING_ZONES } from "@/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Format currency for Angolan Kwanza (AOA) as default
 * Also supports USD and EUR for international transactions
 */
export function formatCurrency(
  amount: number,
  currency: Currency = 'AOA',
  showSymbol: boolean = true
): string {
  const formatters: Record<Currency, { locale: string; options: Intl.NumberFormatOptions }> = {
    AOA: {
      locale: 'pt-AO',
      options: {
        style: showSymbol ? 'currency' : 'decimal',
        currency: 'AOA',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      }
    },
    USD: {
      locale: 'en-US',
      options: {
        style: showSymbol ? 'currency' : 'decimal',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }
    },
    EUR: {
      locale: 'pt-PT',
      options: {
        style: showSymbol ? 'currency' : 'decimal',
        currency: 'EUR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }
    }
  };

  const formatter = formatters[currency] || formatters.AOA;

  try {
    let formatted = new Intl.NumberFormat(formatter.locale, formatter.options).format(amount);

    // For AOA, ensure we show "Kz" instead of "AOA" symbol
    if (currency === 'AOA' && showSymbol) {
      // Remove any existing currency symbols (AOA, Kz, etc) and add just "Kz"
      formatted = formatted.replace(/AOA|Kz/gi, '').trim() + ' Kz';
    }

    return formatted;
  } catch {
    return `${amount.toLocaleString('pt-AO')} ${currency === 'AOA' ? 'Kz' : currency}`;
  }
}

/**
 * Format price with original price for discounts
 */
export function formatPriceWithDiscount(
  price: number,
  originalPrice?: number,
  currency: Currency = 'AOA'
): { current: string; original?: string; discount?: number } {
  const current = formatCurrency(price, currency);

  if (originalPrice && originalPrice > price) {
    const discount = Math.round(((originalPrice - price) / originalPrice) * 100);
    return {
      current,
      original: formatCurrency(originalPrice, currency),
      discount
    };
  }

  return { current };
}

/**
 * Calculate discount percentage between original and current price
 */
export function calculateDiscount(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

/**
 * Format date in Angolan Portuguese format
 */
export function formatDate(date: string | Date, options?: Intl.DateTimeFormatOptions): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('pt-AO', options || {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  });
}

/**
 * Format date with time
 */
export function formatDateTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('pt-AO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Format relative time (e.g., "há 2 dias")
 */
export function formatRelativeTime(date: string | Date): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'agora mesmo';
  if (diffMins < 60) return `há ${diffMins} ${diffMins === 1 ? 'minuto' : 'minutos'}`;
  if (diffHours < 24) return `há ${diffHours} ${diffHours === 1 ? 'hora' : 'horas'}`;
  if (diffDays < 7) return `há ${diffDays} ${diffDays === 1 ? 'dia' : 'dias'}`;
  if (diffDays < 30) return `há ${Math.floor(diffDays / 7)} ${Math.floor(diffDays / 7) === 1 ? 'semana' : 'semanas'}`;

  return formatDate(d, { day: '2-digit', month: 'short' });
}

/**
 * Debounce function
 */
export function debounce<T extends (...args: Parameters<T>) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * Throttle function
 */
export function throttle<T extends (...args: Parameters<T>) => void>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let lastCall = 0;

  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= wait) {
      lastCall = now;
      func(...args);
    }
  };
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + '...';
}

/**
 * Generate slug from text
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/**
 * Validate Angolan phone number
 * Format: +244 9XX XXX XXX or 9XX XXX XXX
 */
export function validateAngolanPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s-]/g, '');
  const regex = /^(\+244)?9[1-6,9]\d{7}$/;
  return regex.test(cleaned);
}

/**
 * Format Angolan phone number for display
 */
export function formatAngolanPhone(phone: string): string {
  const cleaned = phone.replace(/[\s-+]/g, '').replace('244', '');
  if (cleaned.length === 9) {
    return `+244 ${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6)}`;
  }
  return phone;
}

/**
 * Get mobile provider from Angolan phone number
 */
export function getMobileProvider(phone: string): 'Unitel' | 'Africell' | 'Movicel' | null {
  const cleaned = phone.replace(/[\s-+]/g, '').replace('244', '');
  const prefix = cleaned.slice(0, 2);

  if (['92', '93', '94'].includes(prefix)) return 'Unitel';
  if (['95', '96'].includes(prefix)) return 'Africell';
  if (['91', '99'].includes(prefix)) return 'Movicel';

  return null;
}

/**
 * Get province name by code
 */
export function getProvinceName(code: string): string {
  const province = ANGOLAN_PROVINCES.find(p => p.code === code.toUpperCase());
  return province?.name || code;
}

/**
 * Get shipping zone info by province code
 */
export function getShippingZone(provinceCode: string): typeof SHIPPING_ZONES[0] | null {
  const province = ANGOLAN_PROVINCES.find(p => p.code === provinceCode.toUpperCase());
  if (!province) return null;
  return SHIPPING_ZONES.find(z => z.zone === province.zone) || null;
}

/**
 * Calculate shipping cost
 */
export function calculateShipping(provinceCode: string, subtotal: number): {
  cost: number;
  zone: typeof SHIPPING_ZONES[0] | null;
  freeShipping: boolean;
} {
  const zone = getShippingZone(provinceCode);
  if (!zone) {
    return { cost: 5500, zone: null, freeShipping: false }; // Default to zone 3
  }

  const freeShipping = subtotal >= zone.freeAbove;
  return {
    cost: freeShipping ? 0 : zone.baseCost,
    zone,
    freeShipping
  };
}

/**
 * Validate Angolan NIF (Número de Identificação Fiscal)
 */
export function validateNIF(nif: string): boolean {
  const cleaned = nif.replace(/\D/g, '');
  return cleaned.length === 10 && /^5\d{9}$/.test(cleaned);
}

/**
 * Format NIF for display
 */
export function formatNIF(nif: string): string {
  const cleaned = nif.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 3)}.${cleaned.slice(3, 6)}.${cleaned.slice(6)}`;
  }
  return nif;
}

/**
 * Get initials from name
 */
export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(part => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

/**
 * Check if string is valid URL
 */
export function isValidUrl(string: string): boolean {
  try {
    new URL(string);
    return true;
  } catch {
    return false;
  }
}

/**
 * Generate random ID
 */
export function generateId(prefix: string = ''): string {
  const random = Math.random().toString(36).substring(2, 11);
  const timestamp = Date.now().toString(36);
  return prefix ? `${prefix}_${timestamp}${random}` : `${timestamp}${random}`;
}

/**
 * Deep clone object
 */
export function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Check if array is empty or null
 */
export function isEmpty(arr: unknown[] | null | undefined): boolean {
  return !arr || arr.length === 0;
}

/**
 * Get order status text in Portuguese
 */
export function getOrderStatusText(status: string): string {
  const statusMap: Record<string, string> = {
    pending: 'Pendente',
    confirmed: 'Confirmado',
    processing: 'Em Processamento',
    shipped: 'Enviado',
    delivered: 'Entregue',
    cancelled: 'Cancelado',
    refunded: 'Reembolsado'
  };
  return statusMap[status] || status;
}

/**
 * Get payment status text in Portuguese
 */
export function getPaymentStatusText(status: string): string {
  const statusMap: Record<string, string> = {
    pending: 'Aguardando Pagamento',
    processing: 'Processando',
    paid: 'Pago',
    failed: 'Falhou',
    refunded: 'Reembolsado',
    partially_refunded: 'Parcialmente Reembolsado'
  };
  return statusMap[status] || status;
}

/**
 * Get payment method display name
 */
export function getPaymentMethodName(method: string): string {
  const methodMap: Record<string, string> = {
    multicaixa: 'Multicaixa Express',
    unitel_money: 'Unitel Money',
    africell_money: 'Africell Money',
    bank_transfer: 'Transferência Bancária',
    stripe: 'Cartão Internacional',
    credit_card: 'Cartão de Crédito',
    debit_card: 'Cartão de Débito'
  };
  return methodMap[method] || method;
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      return true;
    } catch {
      return false;
    } finally {
      textArea.remove();
    }
  }
}

/**
 * Format file size
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * Wait for a specified amount of time
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

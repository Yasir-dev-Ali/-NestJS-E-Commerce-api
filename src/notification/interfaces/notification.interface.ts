export interface Notification {
  id: string;
  orderId: string;
  message: string;
  type: 'payment' | 'confirmation';
  sentAt: Date;
}
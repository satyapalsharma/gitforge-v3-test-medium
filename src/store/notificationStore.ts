import type { Notification } from '../types/notification';

// Simple counter-based ID generator (works in all Node.js environments)
let counter = 0;
function generateId(): string {
  counter += 1;
  return `notif_${Date.now()}_${counter}`;
}

// In-memory store
const notifications: Notification[] = [];

export function addNotification(
  input: Omit<Notification, 'id' | 'createdAt' | 'read'> & { read?: boolean }
): Notification {
  const notification: Notification = {
    id: generateId(),
    type: input.type,
    message: input.message,
    createdAt: new Date(),
    read: input.read ?? false,
  };

  notifications.push(notification);
  return notification;
}

export function getNotifications(): Notification[] {
  return [...notifications];
}

export function markAsRead(id: string): boolean {
  const index = notifications.findIndex((n) => n.id === id);
  if (index === -1) {
    return false;
  }
  notifications[index] = { ...notifications[index], read: true };
  return true;
}

export function clearAll(): void {
  notifications.length = 0;
}
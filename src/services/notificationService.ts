import type { Response } from 'express';
import type { Notification, NotificationType } from '../types/notification';
import { addNotification } from '../store/notificationStore';

export class NotificationService {
  private clients: Response[] = [];

  addClient(res: Response): void {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    });

    this.clients.push(res);

    // Send an initial comment to flush headers
    res.write(':ok\n\n');
  }

  removeClient(res: Response): void {
    this.clients = this.clients.filter((client) => client !== res);
  }

  broadcast(notification: Notification): void {
    const data = `data: ${JSON.stringify(notification)}\n\n`;

    for (const client of this.clients) {
      client.write(data);
    }
  }

  createAndBroadcast(type: NotificationType, message: string): Notification {
    const notification = addNotification({ type, message });
    this.broadcast(notification);
    return notification;
  }
}
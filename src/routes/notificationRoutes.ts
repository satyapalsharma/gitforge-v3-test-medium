import { Router, Request, Response } from 'express';
import type { NotificationType } from '../types/notification';
import { NotificationService } from '../services/notificationService';
import { getNotifications, markAsRead, clearAll } from '../store/notificationStore';

const router = Router();
const notificationService = new NotificationService();

// SSE subscription endpoint
router.get('/subscribe', (req: Request, res: Response) => {
  notificationService.addClient(res);

  req.on('close', () => {
    notificationService.removeClient(res);
  });
});

// Create and broadcast a notification
router.post('/notifications', (req: Request, res: Response) => {
  const { type, message } = req.body as { type?: string; message?: string };

  if (!type || !message) {
    res.status(400).json({ error: 'type and message are required' });
    return;
  }

  const validTypes: NotificationType[] = ['info', 'success', 'warning', 'error'];

  if (!validTypes.includes(type as NotificationType)) {
    res.status(400).json({ error: `Invalid type. Must be one of: ${validTypes.join(', ')}` });
    return;
  }

  const notification = notificationService.createAndBroadcast(type as NotificationType, message);
  res.status(201).json(notification);
});

// Get all notifications
router.get('/notifications', (_req: Request, res: Response) => {
  const notifications = getNotifications();
  res.json(notifications);
});

// Mark a notification as read
router.patch('/notifications/:id/read', (req: Request, res: Response) => {
  const id = req.params.id as string;
  const success = markAsRead(id);

  if (!success) {
    res.status(404).json({ error: 'Notification not found' });
    return;
  }

  res.status(200).json({ message: 'Notification marked as read' });
});

// Clear all notifications
router.delete('/notifications', (_req: Request, res: Response) => {
  clearAll();
  res.status(204).send();
});

export default router;
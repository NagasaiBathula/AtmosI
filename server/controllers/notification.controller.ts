import { Request, Response } from 'express';
import { Notification } from '../models/notification.model';
import { ApiResponse } from '../utils/apiResponse';
import { asyncHandler } from '../utils/asyncHandler';

export const getNotifications = asyncHandler(async (req: Request, res: Response) => {
  const role = req.user?.role || 'citizen';

  const notifications = await Notification.find({
    $or: [{ recipientRole: 'all' }, { recipientRole: role }, { recipientId: req.user?.id }],
  }).sort({ createdAt: -1 });

  if (notifications.length === 0) {
    const mockNotifications = [
      {
        id: 'notif_1',
        title: 'Severe AQI Alert: High PM2.5 in Anand Vihar',
        message: 'AQI spiked to 380 in Anand Vihar hotspot. Sensitive groups avoid outdoor activities.',
        type: 'aqi_spike',
        read: false,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'notif_2',
        title: 'GRAP Stage III Enforcement',
        message: 'Non-essential diesel truck entry restricted at city borders.',
        type: 'emergency_alert',
        read: true,
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
    ];
    return ApiResponse.success(res, mockNotifications, 'User notifications retrieved');
  }

  return ApiResponse.success(res, notifications, 'User notifications retrieved');
});

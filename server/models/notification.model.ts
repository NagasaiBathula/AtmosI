import mongoose, { Schema, Document, Model } from 'mongoose';

export interface INotification extends Document {
  recipientId?: mongoose.Types.ObjectId;
  recipientRole?: 'citizen' | 'authority' | 'admin' | 'all';
  title: string;
  message: string;
  type: 'aqi_spike' | 'emergency_alert' | 'report_update' | 'system_info';
  read: boolean;
  actionUrl?: string;
}

const NotificationSchema: Schema = new Schema(
  {
    recipientId: { type: Schema.Types.ObjectId, ref: 'User' },
    recipientRole: { type: String, enum: ['citizen', 'authority', 'admin', 'all'], default: 'all' },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: {
      type: String,
      enum: ['aqi_spike', 'emergency_alert', 'report_update', 'system_info'],
      default: 'system_info',
    },
    read: { type: Boolean, default: false },
    actionUrl: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Notification: Model<INotification> =
  (mongoose.models.Notification as Model<INotification>) ||
  mongoose.model<INotification>('Notification', NotificationSchema);

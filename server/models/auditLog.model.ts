import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAuditLog extends Document {
  actorId?: string;
  actorEmail: string;
  role: string;
  eventType: 'LOGIN' | 'ROLE_CHANGE' | 'INTERVENTION_DISPATCHED' | 'ALERT_BROADCAST' | 'SETTINGS_UPDATE' | 'RATE_LIMIT_TRIGGER';
  resource: string;
  ipAddress?: string;
  userAgent?: string;
  details?: Schema.Types.Mixed;
  createdAt: Date;
}

const AuditLogSchema: Schema = new Schema(
  {
    actorId: { type: String, default: '' },
    actorEmail: { type: String, required: true },
    role: { type: String, required: true },
    eventType: {
      type: String,
      enum: ['LOGIN', 'ROLE_CHANGE', 'INTERVENTION_DISPATCHED', 'ALERT_BROADCAST', 'SETTINGS_UPDATE', 'RATE_LIMIT_TRIGGER'],
      required: true,
    },
    resource: { type: String, required: true },
    ipAddress: { type: String, default: '' },
    userAgent: { type: String, default: '' },
    details: { type: Schema.Types.Mixed },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const AuditLog: Model<IAuditLog> =
  (mongoose.models.AuditLog as Model<IAuditLog>) || mongoose.model<IAuditLog>('AuditLog', AuditLogSchema);

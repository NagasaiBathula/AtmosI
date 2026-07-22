import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAlert extends Document {
  alertId: string;
  title: string;
  city: string;
  severity: 'info' | 'warning' | 'critical' | 'emergency';
  category: 'GRAP_STAGE_I' | 'GRAP_STAGE_II' | 'GRAP_STAGE_III' | 'GRAP_STAGE_IV' | 'SMOG_ADVISORY' | 'HEALTH_WARNING';
  message: string;
  affectedZones: string[];
  issuedBy: string;
  broadcastStatus: 'draft' | 'active' | 'resolved';
}

const AlertSchema: Schema = new Schema(
  {
    alertId: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    city: { type: String, required: true, index: true },
    severity: { type: String, enum: ['info', 'warning', 'critical', 'emergency'], default: 'warning' },
    category: {
      type: String,
      enum: ['GRAP_STAGE_I', 'GRAP_STAGE_II', 'GRAP_STAGE_III', 'GRAP_STAGE_IV', 'SMOG_ADVISORY', 'HEALTH_WARNING'],
      default: 'SMOG_ADVISORY',
    },
    message: { type: String, required: true },
    affectedZones: [{ type: String }],
    issuedBy: { type: String, default: 'AtmosIQ Automated System' },
    broadcastStatus: { type: String, enum: ['draft', 'active', 'resolved'], default: 'active' },
  },
  { timestamps: true }
);

export const Alert: Model<IAlert> =
  (mongoose.models.Alert as Model<IAlert>) || mongoose.model<IAlert>('Alert', AlertSchema);

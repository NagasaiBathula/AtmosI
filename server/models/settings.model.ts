import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ISettings extends Document {
  key: string;
  value: Schema.Types.Mixed;
  description?: string;
  updatedBy?: string;
}

const SettingsSchema: Schema = new Schema(
  {
    key: { type: String, required: true, unique: true },
    value: { type: Schema.Types.Mixed, required: true },
    description: { type: String, default: '' },
    updatedBy: { type: String, default: 'system' },
  },
  { timestamps: true }
);

export const Settings: Model<ISettings> =
  (mongoose.models.Settings as Model<ISettings>) || mongoose.model<ISettings>('Settings', SettingsSchema);

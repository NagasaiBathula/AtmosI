import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAqiRecord extends Document {
  city: string;
  stationId: string;
  stationName: string;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  aqi: number;
  category: 'Good' | 'Moderate' | 'Unhealthy for Sensitive Groups' | 'Unhealthy' | 'Very Unhealthy' | 'Hazardous';
  pollutants: {
    pm25: number;
    pm10: number;
    no2: number;
    so2: number;
    co: number;
    o3: number;
  };
  status: 'online' | 'maintenance' | 'offline';
  timestamp: Date;
}

const AqiRecordSchema: Schema = new Schema(
  {
    city: { type: String, required: true, index: true },
    stationId: { type: String, required: true },
    stationName: { type: String, required: true },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true },
    },
    aqi: { type: Number, required: true },
    category: {
      type: String,
      enum: ['Good', 'Moderate', 'Unhealthy for Sensitive Groups', 'Unhealthy', 'Very Unhealthy', 'Hazardous'],
      required: true,
    },
    pollutants: {
      pm25: { type: Number, default: 0 },
      pm10: { type: Number, default: 0 },
      no2: { type: Number, default: 0 },
      so2: { type: Number, default: 0 },
      co: { type: Number, default: 0 },
      o3: { type: Number, default: 0 },
    },
    status: { type: String, enum: ['online', 'maintenance', 'offline'], default: 'online' },
    timestamp: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

AqiRecordSchema.index({ city: 1, timestamp: -1 });
AqiRecordSchema.index({ stationId: 1, timestamp: -1 });
AqiRecordSchema.index({ location: '2dsphere' });

export const AqiRecord: Model<IAqiRecord> =
  (mongoose.models.AqiRecord as Model<IAqiRecord>) || mongoose.model<IAqiRecord>('AqiRecord', AqiRecordSchema);

import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ICity extends Document {
  name: string;
  state: string;
  country: string;
  location: {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
  };
  activeSensorsCount: number;
  currentAqi: number;
  dominantPollutant: 'PM2.5' | 'PM10' | 'NO2' | 'SO2' | 'CO' | 'O3';
  tier: string;
}

const CitySchema: Schema = new Schema(
  {
    name: { type: String, required: true, unique: true, index: true },
    state: { type: String, required: true },
    country: { type: String, default: 'India' },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true },
    },
    activeSensorsCount: { type: Number, default: 0 },
    currentAqi: { type: Number, default: 50 },
    dominantPollutant: {
      type: String,
      enum: ['PM2.5', 'PM10', 'NO2', 'SO2', 'CO', 'O3'],
      default: 'PM2.5',
    },
    tier: { type: String, default: 'Tier 1' },
  },
  { timestamps: true }
);

CitySchema.index({ location: '2dsphere' });

export const City: Model<ICity> =
  (mongoose.models.City as Model<ICity>) || mongoose.model<ICity>('City', CitySchema);

import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IWeather extends Document {
  city: string;
  temperatureC: number;
  humidityPercent: number;
  windSpeedKmh: number;
  windDirection: string;
  windDegree: number;
  visibilityKm: number;
  pressureHpa: number;
  condition: string;
  timestamp: Date;
}

const WeatherSchema: Schema = new Schema(
  {
    city: { type: String, required: true, index: true },
    temperatureC: { type: Number, required: true },
    humidityPercent: { type: Number, required: true },
    windSpeedKmh: { type: Number, required: true },
    windDirection: { type: String, default: 'SW' },
    windDegree: { type: Number, default: 220 },
    visibilityKm: { type: Number, default: 5 },
    pressureHpa: { type: Number, default: 1012 },
    condition: { type: String, default: 'Hazy' },
    timestamp: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true }
);

WeatherSchema.index({ city: 1, timestamp: -1 });

export const Weather: Model<IWeather> =
  (mongoose.models.Weather as Model<IWeather>) || mongoose.model<IWeather>('Weather', WeatherSchema);

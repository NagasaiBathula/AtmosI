import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IForecast extends Document {
  city: string;
  forecastDate: Date;
  projectedAqi: number;
  trend: 'improving' | 'stable' | 'worsening';
  confidenceScore: number;
  hourlyProjections: {
    hour: number;
    aqi: number;
    primaryPollutant: string;
  }[];
  aiModelVersion: string;
}

const ForecastSchema: Schema = new Schema(
  {
    city: { type: String, required: true, index: true },
    forecastDate: { type: Date, required: true },
    projectedAqi: { type: Number, required: true },
    trend: { type: String, enum: ['improving', 'stable', 'worsening'], default: 'stable' },
    confidenceScore: { type: Number, default: 0.92 },
    hourlyProjections: [
      {
        hour: { type: Number, required: true },
        aqi: { type: Number, required: true },
        primaryPollutant: { type: String, default: 'PM2.5' },
      },
    ],
    aiModelVersion: { type: String, default: 'AtmosIQ-Neural-v2.5' },
  },
  { timestamps: true }
);

ForecastSchema.index({ city: 1, forecastDate: 1 });

export const Forecast: Model<IForecast> =
  (mongoose.models.Forecast as Model<IForecast>) || mongoose.model<IForecast>('Forecast', ForecastSchema);

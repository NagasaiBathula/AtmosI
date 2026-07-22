import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IHealthAdvice extends Document {
  aqiCategory: string;
  minAqi: number;
  maxAqi: number;
  generalPublicAdvice: string[];
  sensitiveGroupAdvice: string[];
  outdoorActivityGuide: string;
  indoorProtectionGuide: string;
}

const HealthAdviceSchema: Schema = new Schema(
  {
    aqiCategory: { type: String, required: true, unique: true },
    minAqi: { type: Number, required: true },
    maxAqi: { type: Number, required: true },
    generalPublicAdvice: [{ type: String }],
    sensitiveGroupAdvice: [{ type: String }],
    outdoorActivityGuide: { type: String, required: true },
    indoorProtectionGuide: { type: String, required: true },
  },
  { timestamps: true }
);

export const HealthAdvice: Model<IHealthAdvice> =
  (mongoose.models.HealthAdvice as Model<IHealthAdvice>) || mongoose.model<IHealthAdvice>('HealthAdvice', HealthAdviceSchema);

import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IHotspot extends Document {
  title: string;
  city: string;
  locationName: string;
  location: {
    type: 'Point';
    coordinates: [number, number];
  };
  aqiLevel: number;
  primarySource: 'Industrial Discharge' | 'Vehicular Emissions' | 'Biomass Burning' | 'Construction Dust' | 'Waste Burning';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  recommendedAction: string;
  isActive: boolean;
}

const HotspotSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    city: { type: String, required: true, index: true },
    locationName: { type: String, required: true },
    location: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true },
    },
    aqiLevel: { type: Number, required: true },
    primarySource: {
      type: String,
      enum: ['Industrial Discharge', 'Vehicular Emissions', 'Biomass Burning', 'Construction Dust', 'Waste Burning'],
      required: true,
    },
    severity: { type: String, enum: ['Low', 'Medium', 'High', 'Critical'], default: 'High' },
    recommendedAction: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

HotspotSchema.index({ location: '2dsphere' });

export const Hotspot: Model<IHotspot> =
  (mongoose.models.Hotspot as Model<IHotspot>) || mongoose.model<IHotspot>('Hotspot', HotspotSchema);

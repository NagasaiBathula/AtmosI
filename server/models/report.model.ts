import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IReport extends Document {
  reportId: string;
  reportedBy?: mongoose.Types.ObjectId;
  reporterName?: string;
  city: string;
  locationName: string;
  category: 'Illegal Waste Burning' | 'Construction Dust Uncovered' | 'Industrial Chimney Smoke' | 'Vehicle Exhaust Violation' | 'Other';
  description: string;
  imageUrl?: string;
  status: 'pending' | 'investigating' | 'action_taken' | 'resolved' | 'rejected';
  assignedOfficer?: string;
  resolutionNotes?: string;
}

const ReportSchema: Schema = new Schema(
  {
    reportId: { type: String, required: true, unique: true },
    reportedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    reporterName: { type: String, default: 'Anonymous Citizen' },
    city: { type: String, required: true, index: true },
    locationName: { type: String, required: true },
    category: {
      type: String,
      enum: ['Illegal Waste Burning', 'Construction Dust Uncovered', 'Industrial Chimney Smoke', 'Vehicle Exhaust Violation', 'Other'],
      required: true,
    },
    description: { type: String, required: true },
    imageUrl: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'investigating', 'action_taken', 'resolved', 'rejected'],
      default: 'pending',
    },
    assignedOfficer: { type: String, default: '' },
    resolutionNotes: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Report: Model<IReport> =
  (mongoose.models.Report as Model<IReport>) || mongoose.model<IReport>('Report', ReportSchema);

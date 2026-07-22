import mongoose, { Schema, Document, Model } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;
  role: 'citizen' | 'authority' | 'admin';
  organization?: string;
  assignedCity?: string;
  phone?: string;
  savedLocations: string[];
  healthProfile: {
    sensitiveGroup: boolean;
    respiratoryConditions: string[];
  };
  isActive: boolean;
  lastLoginAt?: Date;
  comparePassword(password: string): Promise<boolean>;
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['citizen', 'authority', 'admin'], default: 'citizen' },
    organization: { type: String, default: '' },
    assignedCity: { type: String, default: 'Hyderabad' },
    phone: { type: String, default: '' },
    savedLocations: [{ type: String }],
    healthProfile: {
      sensitiveGroup: { type: Boolean, default: false },
      respiratoryConditions: [{ type: String }],
    },
    isActive: { type: Boolean, default: true },
    lastLoginAt: { type: Date },
  },
  { timestamps: true }
);

UserSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
  return bcrypt.compare(password, this.passwordHash);
};

export const User: Model<IUser> =
  (mongoose.models.User as Model<IUser>) || mongoose.model<IUser>('User', UserSchema);

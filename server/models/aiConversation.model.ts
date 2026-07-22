import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IAiConversation extends Document {
  userId?: mongoose.Types.ObjectId;
  sessionId: string;
  roleContext: 'citizen' | 'authority' | 'admin';
  cityContext: string;
  messages: {
    sender: 'user' | 'model';
    text: string;
    timestamp: Date;
  }[];
  modelUsed: string;
}

const AiConversationSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    sessionId: { type: String, required: true, unique: true },
    roleContext: { type: String, enum: ['citizen', 'authority', 'admin'], default: 'citizen' },
    cityContext: { type: String, default: 'Hyderabad' },
    messages: [
      {
        sender: { type: String, enum: ['user', 'model'], required: true },
        text: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
      },
    ],
    modelUsed: { type: String, default: 'gemini-2.5-flash' },
  },
  { timestamps: true }
);

export const AiConversation: Model<IAiConversation> =
  (mongoose.models.AiConversation as Model<IAiConversation>) ||
  mongoose.model<IAiConversation>('AiConversation', AiConversationSchema);

import mongoose, { Schema } from 'mongoose';
import { IUserProfileDocument } from '../types/profile';

const userProfileSchema = new Schema<IUserProfileDocument>(
  {
    userId: {
      type: String,
      required: [true, 'userId is required'],
      unique: true,
      trim: true,
    },
    displayName: {
      type: String,
      required: [true, 'displayName is required'],
      trim: true,
    },
    bio: {
      type: String,
      required: false,
      maxlength: [500, 'bio cannot exceed 500 characters'],
      trim: true,
    },
    avatarUrl: {
      type: String,
      required: false,
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'email is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
  },
  {
    timestamps: { createdAt: 'createdAt', updatedAt: 'updatedAt' },
  }
);

const UserProfile = mongoose.model<IUserProfileDocument>('UserProfile', userProfileSchema);

export default UserProfile;
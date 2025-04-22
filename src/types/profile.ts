import { Document } from 'mongoose';

export interface IUserProfile {
  userId: string;
  displayName: string;
  bio?: string;
  avatarUrl?: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IUserProfileDocument extends IUserProfile, Document {}

export type CreateUserProfileInput = Omit<IUserProfile, 'createdAt' | 'updatedAt'>;

export type UpdateUserProfileInput = Partial<Omit<IUserProfile, 'userId' | 'createdAt' | 'updatedAt'>>;
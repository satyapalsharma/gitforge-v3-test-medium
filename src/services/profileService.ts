import UserProfile from '../models/UserProfile';
import { IUserProfile } from '../types/profile';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const BIO_MAX_LENGTH = 500;

function validateDisplayName(displayName: unknown): asserts displayName is string {
  if (typeof displayName !== 'string' || displayName.trim().length === 0) {
    throw new Error('displayName must be a non-empty string');
  }
}

function validateBio(bio: unknown): void {
  if (typeof bio === 'string' && bio.length > BIO_MAX_LENGTH) {
    throw new Error(`bio cannot exceed ${BIO_MAX_LENGTH} characters`);
  }
}

function validateEmail(email: unknown): asserts email is string {
  if (typeof email !== 'string' || !EMAIL_REGEX.test(email)) {
    throw new Error('Invalid email');
  }
}

/**
 * Retrieve a user profile by its userId.
 * Returns the profile if found, or null if no profile exists for the given userId.
 */
export async function getProfileByUserId(userId: string): Promise<IUserProfile | null> {
  const profile = await UserProfile.findOne({ userId }).lean<IUserProfile>().exec();
  return profile;
}

/**
 * Create a new user profile.
 * Validates that displayName is non-empty, bio does not exceed 500 characters,
 * and email matches a basic email format before persisting.
 */
export async function createProfile(data: Partial<IUserProfile>): Promise<IUserProfile> {
  if (data.displayName !== undefined) {
    validateDisplayName(data.displayName);
  }

  if (data.bio !== undefined) {
    validateBio(data.bio);
  }

  if (data.email !== undefined) {
    validateEmail(data.email);
  }

  const profile = await UserProfile.create(data);
  return profile.toObject<IUserProfile>();
}

/**
 * Update an existing user profile identified by userId.
 * Validates any provided displayName, bio, or email fields before applying updates.
 * Returns the updated profile, or null if no profile exists for the given userId.
 */
export async function updateProfile(
  userId: string,
  updates: Partial<IUserProfile>,
): Promise<IUserProfile | null> {
  if (updates.displayName !== undefined) {
    validateDisplayName(updates.displayName);
  }

  if (updates.bio !== undefined) {
    validateBio(updates.bio);
  }

  if (updates.email !== undefined) {
    validateEmail(updates.email);
  }

  const profile = await UserProfile.findOneAndUpdate(
    { userId },
    { $set: updates },
    { new: true, runValidators: true },
  )
    .lean<IUserProfile>()
    .exec();

  return profile;
}

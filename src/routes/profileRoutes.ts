import { Router, Request, Response } from 'express';
import {
  getProfileByUserId,
  createProfile,
  updateProfile,
} from '../services/profileService';

const router = Router();

/**
 * GET /profile/:userId
 * Retrieve a user profile by its userId.
 * Returns 200 with the profile JSON, or 404 if not found.
 */
router.get('/profile/:userId', async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId as string;
    const profile = await getProfileByUserId(userId);

    if (!profile) {
      res.status(404).json({ error: 'Profile not found' });
      return;
    }

    res.status(200).json(profile);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    res.status(500).json({ error: message });
  }
});

/**
 * POST /profile
 * Create a new user profile.
 * Expects JSON body with userId, displayName, email (required),
 * and optional bio, avatarUrl.
 * Returns 201 with the created profile, or 400 on validation error.
 */
router.post('/profile', async (req: Request, res: Response) => {
  try {
    const { userId, displayName, email, bio, avatarUrl } = req.body;

    // Validate required fields
    const missingFields: string[] = [];
    if (!userId || typeof userId !== 'string') missingFields.push('userId');
    if (!displayName || typeof displayName !== 'string') missingFields.push('displayName');
    if (!email || typeof email !== 'string') missingFields.push('email');

    if (missingFields.length > 0) {
      res.status(400).json({
        error: `Missing or invalid required fields: ${missingFields.join(', ')}`,
      });
      return;
    }

    const profile = await createProfile({ userId, displayName, email, bio, avatarUrl });
    res.status(201).json(profile);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    res.status(400).json({ error: message });
  }
});

/**
 * PUT /profile/:userId
 * Update an existing user profile.
 * Expects JSON body with any updatable fields (displayName, email, bio, avatarUrl).
 * Returns 200 with the updated profile, 404 if not found, or 400 on validation error.
 */
router.put('/profile/:userId', async (req: Request, res: Response) => {
  try {
    const userId = req.params.userId as string;
    const { displayName, email, bio, avatarUrl } = req.body;

    // Build update object from provided fields only
    const updates: Record<string, unknown> = {};
    if (displayName !== undefined) updates.displayName = displayName;
    if (email !== undefined) updates.email = email;
    if (bio !== undefined) updates.bio = bio;
    if (avatarUrl !== undefined) updates.avatarUrl = avatarUrl;

    if (Object.keys(updates).length === 0) {
      res.status(400).json({ error: 'No updatable fields provided' });
      return;
    }

    const profile = await updateProfile(userId, updates);

    if (!profile) {
      res.status(404).json({ error: 'Profile not found' });
      return;
    }

    res.status(200).json(profile);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    // Distinguish between validation errors (400) and unexpected errors (500)
    if (
      message.includes('displayName') ||
      message.includes('bio') ||
      message.includes('email') ||
      message.includes('Invalid') ||
      message.includes('cannot exceed')
    ) {
      res.status(400).json({ error: message });
    } else {
      res.status(500).json({ error: message });
    }
  }
});

export default router;
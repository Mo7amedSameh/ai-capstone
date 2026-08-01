import { z } from 'zod';

export const settingsSchema = z.object({
  fullName: z.string().trim().min(1, 'Full name is required.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters.'),
});

export const settingsDefaultValues = {
  fullName: '',
  email: '',
  password: '',
};

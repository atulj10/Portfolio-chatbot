import { z } from 'zod';

const chatSchema = z.object({
  message: z
    .string()
    .min(2, 'Message must be at least 2 characters')
    .max(500, 'Message must not exceed 500 characters'),
});

export function validateChat(req, res, next) {
  const result = chatSchema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.flatten().fieldErrors;
    const errorMessages = Object.values(errors).flat().join(' ');
    return res.status(400).json({
      success: false,
      html: `<div class="rejection"><p>${errorMessages}</p></div>`,
    });
  }

  req.validatedMessage = result.data.message;
  next();
}

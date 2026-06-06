import { generateResponse } from '../services/gemini.js';
import { isRejected, isRelatedToAtul } from '../services/questionFilter.js';
import { logger } from '../utils/logger.js';

export async function chatController(req, res, next) {
  try {
    const message = req.validatedMessage;

    const rejected = isRejected(message);
    const related = isRelatedToAtul(message);

    if ((rejected && !related) || (!related && !rejected)) {
      logger.debug({ message }, 'Question rejected by filter');
      return res.json({
        success: false,
        intent: 'rejected',
        html: '<div class="rejection"><p>I can only answer questions related to Atul Anand.</p></div>',
      });
    }

    const { html, intent } = await generateResponse(message);

    if (html.includes('class="rejection"')) {
      return res.json({
        success: false,
        intent: 'rejected',
        html,
      });
    }

    return res.json({
      success: true,
      intent,
      html,
    });
  } catch (error) {
    logger.error({ err: error }, 'Chat controller error');
    next(error);
  }
}

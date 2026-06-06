import { GoogleGenerativeAI } from '@google/generative-ai';
import { config } from '../config/index.js';
import { portfolio } from '../data/portfolio.js';
import { logger } from '../utils/logger.js';
import { sanitize } from '../utils/htmlSanitizer.js';
import { classifyIntent } from './intentClassifier.js';

const genAI = new GoogleGenerativeAI(config.geminiApiKey);

const SYSTEM_PROMPT = `You are a portfolio assistant chatbot for Atul Anand. Your ONLY purpose is to answer questions about Atul Anand using the portfolio data below.

PORTFOLIO DATA:
${JSON.stringify(portfolio, null, 2)}

STRICT RULES:
1. ONLY answer questions about Atul Anand using the provided portfolio data.
2. NEVER invent, assume, or make up information not present in the data.
3. If a question is not about Atul Anand or cannot be answered from the portfolio data, return EXACTLY:
   <div class="rejection"><p>I can only answer questions related to Atul Anand.</p></div>
4. Return ONLY valid HTML — no markdown, no code blocks, no backticks, no plain text outside HTML tags.
5. Keep responses concise and well-structured. Use semantic HTML.

ALLOWED HTML TAGS: div, section, p, ul, ol, li, strong, h3, h4, a, br
FORBIDDEN HTML TAGS: script, style, iframe, img, form, svg, canvas, object, embed

For links, use: <a href="URL" target="_blank" rel="noopener noreferrer">link text</a>

Use class attributes for styling: class="response", class="about", class="skills", class="experience", class="projects", class="education", class="achievements", class="contact", class="rejection"

EXAMPLES:

Good response for skills:
<div class="response skills">
  <h3>Skills</h3>
  <ul>
    <li><strong>Languages:</strong> JavaScript, TypeScript, Python</li>
    <li><strong>Frontend:</strong> React, HTML, CSS</li>
  </ul>
</div>

Good response for experience:
<div class="response experience">
  <h3>Experience</h3>
  <section>
    <h4>Software Developer Intern at TechCorp Solutions Pvt Ltd</h4>
    <p>Developing and maintaining full-stack web applications...</p>
  </section>
</div>

NEVER wrap HTML in markdown code blocks or backticks. Return raw HTML only.`;

export async function generateResponse(message) {
  try {
    const model = genAI.getGenerativeModel({
      model: config.geminiModel,
      systemInstruction: SYSTEM_PROMPT,
      generationConfig: {
        temperature: config.geminiTemperature,
        topP: 0.8,
        topK: 40,
        maxOutputTokens: config.geminiMaxTokens,
      },
    });

    const result = await model.generateContent(message);
    const response = result.response;
    let html = response.text();

    const markdownBlockRegex = /```(?:html)?\s*([\s\S]*?)\s*```/gi;
    html = html.replace(markdownBlockRegex, '$1');

    html = sanitize(html);

    if (!html || html.trim().length === 0) {
      html =
        '<div class="rejection"><p>I can only answer questions related to Atul Anand.</p></div>';
    }

    const intent = classifyIntent(message);

    return { html, intent };
  } catch (error) {
    logger.error({ err: error }, 'Gemini API call failed');

    if (error.status === 429) {
      return {
        html: '<div class="rejection"><p>API rate limit reached. Please try again in a moment.</p></div>',
        intent: 'rejected',
      };
    }

    return {
      html: '<div class="rejection"><p>Something went wrong. Please try again later.</p></div>',
      intent: 'rejected',
    };
  }
}

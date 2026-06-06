import sanitizeHtml from 'sanitize-html';

const ALLOWED_TAGS = ['div', 'section', 'p', 'ul', 'ol', 'li', 'strong', 'h3', 'h4', 'a', 'br'];

const ALLOWED_ATTRIBUTES = {
  a: ['href', 'target', 'rel', 'class'],
  div: ['class'],
  section: ['class'],
  p: ['class'],
  ul: ['class'],
  ol: ['class'],
  li: ['class'],
  h3: ['class'],
  h4: ['class'],
};

export function sanitize(html) {
  return sanitizeHtml(html, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: ALLOWED_ATTRIBUTES,
    allowedSchemes: ['https', 'http', 'mailto'],
    allowedSchemesByTag: { a: ['https', 'http', 'mailto'] },
    allowProtocolRelative: false,
    disallowedTagsMode: 'discard',
    enforceHtmlBoundary: true,
    nestingLimit: 6,
  });
}

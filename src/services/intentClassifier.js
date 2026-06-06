const INTENT_PATTERNS = [
  { intent: 'about', patterns: [/introduce/i, /who is (atul|you)/i, /tell me about (yourself|atul)/i, /about (you|atul)/i, /summary/i, /background/i] },
  { intent: 'skills', patterns: [/skill/i, /technolog/i, /programming/i, /language/i, /framework/i, /tool/i, /tech stack/i, /know/i, /proficient/i, /expertise/i] },
  { intent: 'experience', patterns: [/experience/i, /worked/i, /working/i, /job/i, /role/i, /position/i, /company/i, /employ/i, /career/i, /work (at|for|as|with)/i, /professional/i] },
  { intent: 'projects', patterns: [/project/i, /build/i, /built/i, /created/i, /developed/i, /portfolio (project|site)/i, /github repo/i, /source code/i] },
  { intent: 'education', patterns: [/education/i, /college/i, /university/i, /degree/i, /bachelor/i, /master/i, /graduate/i, /study/i, /academic/i, /learn/i, /course/i, /school/i] },
  { intent: 'achievements', patterns: [/achievement/i, /award/i, /certification/i, /honor/i, /recognition/i, /accomplish/i, /milestone/i, /won/i, /winner/i] },
  { intent: 'contact', patterns: [/contact/i, /email/i, /phone/i, /reach/i, /message/i, /connect/i, /hire/i, /social/i, /linkedin/i, /github/i, /profile/i, /get in touch/i] },
];

export function classifyIntent(message) {
  for (const { intent, patterns } of INTENT_PATTERNS) {
    for (const pattern of patterns) {
      if (pattern.test(message)) {
        return intent;
      }
    }
  }
  return 'about';
}

const ATUL_KEYWORDS = [
  /atul/i,
  /anand/i,
  /portfolio/i,
  /resume/i,
  /cv/i,
  /skill/i,
  /technolog/i,
  /programming/i,
  /language/i,
  /framework/i,
  /tech stack/i,
  /experience/i,
  /work(ed|ing)?/i,
  /job/i,
  /role/i,
  /position/i,
  /company/i,
  /employ/i,
  /career/i,
  /intern/i,
  /project/i,
  /build/i,
  /built/i,
  /created/i,
  /developed/i,
  /education/i,
  /college/i,
  /university/i,
  /degree/i,
  /bachelor/i,
  /master/i,
  /graduate/i,
  /study/i,
  /academic/i,
  /school/i,
  /achievement/i,
  /award/i,
  /certification/i,
  /honor/i,
  /recognition/i,
  /accomplish/i,
  /contact/i,
  /email/i,
  /phone/i,
  /reach/i,
  /message/i,
  /connect/i,
  /hire/i,
  /social/i,
  /linkedin/i,
  /github/i,
  /hobb/i,
  /interest/i,
  /passion/i,
];

const REJECTED_PATTERNS = [
  /write (a )?(code|function|program|script|app)/i,
  /solve (this|a|the) (problem|leetcode|dsa|question|challenge)/i,
  /implement (a |the |an )?(function|algorithm|solution|feature|class)/i,
  /debug/i,
  /weather/i,
  /news/i,
  /politics/i,
  /stock (market|price)/i,
  /cricket/i,
  /football/i,
  /sports (score|match|news)/i,
  /recipe/i,
  /cook/i,
  /translate/i,
  /summarize (this|the|a)/i,
  /explain (this|the|a) (concept|theory|topic)/i,
  /tutori?rial/i,
  /what is (the |an? )?(api|endpoint|route|http|rest)/i,
];

const GREETINGS = /^(hi|hello|hey|bye|goodbye|thanks|thank you|ok|okay|yes|no|hmm|wow|nice|cool|great)$/i;

export function isRelatedToAtul(message) {
  return ATUL_KEYWORDS.some(pattern => pattern.test(message));
}

export function isRejected(message) {
  if (REJECTED_PATTERNS.some(pattern => pattern.test(message))) return true;
  if (GREETINGS.test(message.trim())) return true;
  return false;
}

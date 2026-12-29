// A learner who reads Arabic would get the exercise twice: the book's line
// "تَدْرِيبٌ (٤): …" and below it the translation "التمرين 4: …". Then only the
// translation is shown. A book line with further lines or numbered points is
// more than a heading, so it always stays.

const bare = (text: string) =>
  text
    .replace(/[ً-ْٰـ]/g, "")
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x660))
    .trim();

export function repeatsBookLine(arabic: string, translation: string): boolean {
  if (/\n| · |(?<=\s)\d{1,2}\s?(?:\)|–)(?=\s)/.test(bare(arabic))) return false;
  const book = /^تدريب\s*\(?\s*(\d+)/.exec(bare(arabic));
  const own = /^(?:ال)?تمرين\s*\(?\s*(\d+)/.exec(bare(translation));
  return Boolean(book && own && book[1] === own[1]);
}

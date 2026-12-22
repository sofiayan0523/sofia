const sentenceSegmenters = {
  zh: new Intl.Segmenter("zh-TW", { granularity: "sentence" }),
  en: new Intl.Segmenter("en", { granularity: "sentence" }),
};

const endsWithFullStop = /[。.][”’"'」』）)]*$/u;

export function breakAfterFullStops(text: string, language: keyof typeof sentenceSegmenters) {
  return text.split("\n").map((line) => {
    const segments = [...sentenceSegmenters[language].segment(line)];
    return segments.map(({ segment }, index) => {
      const trimmed = segment.trimEnd();
      return index < segments.length - 1 && endsWithFullStop.test(trimmed)
        ? trimmed + "\n"
        : segment;
    }).join("");
  }).join("\n");
}

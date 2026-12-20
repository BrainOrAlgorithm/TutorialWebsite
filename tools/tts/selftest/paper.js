// 自检用的小“试卷”：覆盖普通句子、中文人名（拼音读法）、时间/温度/单位、短语、同形异音词（按词性）、单个单词。
window.JINAN_PAPERS = [{
  id: "tts-selftest",
  title: "TTS self-test",
  sections: [{
    id: "sec-test",
    translation: [
      { en: "Last term, I took part in a speech contest for the first time.", words: [{ w: "take part in", pos: "phr." }] },
      { en: "Ms. Li told Wang Fang that the train leaves at 7:30 a.m.", words: [{ w: "record", pos: "n." }, { w: "record", pos: "v." }] },
      { en: "It was 25℃ yesterday, and we walked 3 km to the Great Wall.", words: [{ w: "accept", pos: "v." }, { w: "competition", pos: "n." }] }
    ]
  }]
}];

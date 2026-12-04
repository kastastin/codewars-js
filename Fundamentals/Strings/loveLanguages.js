// <-- The 5 Love Languages -->

/*
  Unfortunately, your relationship got worse lately... After a long discussion with your partner, you agreed to give yourself a few weeks to improve it, otherwise you split up...

  You will be given a partner instance, and n weeks. The partner has a .response method, and the responses may be: "positive" or "neutral". You can try to get a response once a day, thus you have n * 7 tries in total to find the main love language of your partner!

  The love languages are: "words", "acts", "gifts", "time", "touch" (available predefined as LOVE_LANGUAGES)

  Notes:
  Your partner will sometimes give a positive response to any love language (a "false positive"), but the main one has a much higher possibility. On the other hand, you may get a neutral response even for the correct language, but with a low possibility (a "false negative").
  There will be 50 tests. There is a slight chance (about 0.5%) to fail a test even with a proper solution, due to the randomness. So if you get 49/50, just run the tests again.
  Examples
  main love language: "words"

  partner.response("words")  -->  "positive"
  partner.response("acts")   -->  "neutral"
  partner.response("words")  -->  "positive"
  partner.response("time")   -->  "neutral"
  partner.response("acts")   -->  "positive"    # false positive
  partner.response("gifts")  -->  "neutral"
  partner.response("words")  -->  "neutral"     # false negative
  etc.
*/

// <-- My Solution -->
function loveLanguage(partner, weeks) {
  const loves = ["words", "acts", "gifts", "time", "touch"].map((lang) => ({ lang, count: 0 }));

  for (let day = 0; day < weeks * 7; day++) {
    const love = loves[day % 5];

    love.count += partner.response(love.lang) === "positive" ? 1 : 0;
  }

  return loves.reduce((a, b) => (a.count > b.count ? a : b)).lang;
}

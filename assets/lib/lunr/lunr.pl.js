/*
 * AI Caver: minimal Polish support for lunr (no stemmer).
 * Keeps Latin letters with diacritics (ą, ć, ę, ł, ń, ó, ś, ź, ż) inside words,
 * which the default English trimmer would strip.
 */
(function (root, factory) {
  if (typeof define === 'function' && define.amd) { define(factory); }
  else if (typeof exports === 'object') { module.exports = factory(); }
  else { factory()(root.lunr); }
}(this, function () {
  return function (lunr) {
    if ('undefined' === typeof lunr) throw new Error('Lunr is not present.');
    if ('undefined' === typeof lunr.trimmerSupport) throw new Error('Lunr stemmer support is not present.');
    lunr.pl = function () {
      this.pipeline.reset();
      this.pipeline.add(lunr.pl.trimmer);
      if (this.searchPipeline) { this.searchPipeline.reset(); }
    };
    lunr.pl.wordCharacters = 'A-Za-z\u00AA\u00BA\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u024F\u1E00-\u1EFF0-9';
    lunr.pl.trimmer = lunr.trimmerSupport.generateTrimmer(lunr.pl.wordCharacters);
    lunr.Pipeline.registerFunction(lunr.pl.trimmer, 'trimmer-pl');
  };
}));

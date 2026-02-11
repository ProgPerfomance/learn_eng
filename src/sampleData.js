function makeWord(id, native, english) {
  return {
    id,
    native,
    english,
    stats: {
      successfulRuns: 0,
      mistakes: 0,
      shows: 0,
    },
  };
}

const modules = [
  {
    id: 'level-a1',
    title: 'A1',
    kind: 'level',
    completedLessons: 0,
    lastLessonScore: null,
    words: [
      makeWord('a1-1', 'дом', 'house'),
      makeWord('a1-2', 'вода', 'water'),
      makeWord('a1-3', 'еда', 'food'),
      makeWord('a1-4', 'книга', 'book'),
      makeWord('a1-5', 'машина', 'car'),
      makeWord('a1-6', 'город', 'city'),
      makeWord('a1-7', 'семья', 'family'),
      makeWord('a1-8', 'друг', 'friend'),
      makeWord('a1-9', 'день', 'day'),
      makeWord('a1-10', 'ночь', 'night'),
      makeWord('a1-11', 'работа', 'work'),
      makeWord('a1-12', 'школа', 'school'),
      makeWord('a1-13', 'окно', 'window'),
      makeWord('a1-14', 'дорога', 'road'),
      makeWord('a1-15', 'яблоко', 'apple'),
      makeWord('a1-16', 'молоко', 'milk'),
      makeWord('a1-17', 'время', 'time'),
      makeWord('a1-18', 'вопрос', 'question'),
      makeWord('a1-19', 'ответ', 'answer'),
      makeWord('a1-20', 'человек', 'person'),
    ],
  },
  {
    id: 'topic-travel',
    title: 'Путешествия',
    kind: 'topic',
    completedLessons: 0,
    lastLessonScore: null,
    words: [
      makeWord('t-1', 'билет', 'ticket'),
      makeWord('t-2', 'аэропорт', 'airport'),
      makeWord('t-3', 'поезд', 'train'),
      makeWord('t-4', 'чемодан', 'suitcase'),
      makeWord('t-5', 'карта', 'map'),
      makeWord('t-6', 'отель', 'hotel'),
      makeWord('t-7', 'рейс', 'flight'),
      makeWord('t-8', 'паспорт', 'passport'),
      makeWord('t-9', 'море', 'sea'),
      makeWord('t-10', 'пляж', 'beach'),
      makeWord('t-11', 'турист', 'tourist'),
      makeWord('t-12', 'гид', 'guide'),
      makeWord('t-13', 'страна', 'country'),
      makeWord('t-14', 'граница', 'border'),
      makeWord('t-15', 'столица', 'capital'),
      makeWord('t-16', 'музей', 'museum'),
      makeWord('t-17', 'экскурсия', 'tour'),
      makeWord('t-18', 'бронь', 'booking'),
      makeWord('t-19', 'багаж', 'luggage'),
      makeWord('t-20', 'путешествие', 'journey'),
    ],
  },
];

module.exports = {
  modules,
};

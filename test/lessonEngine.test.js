const test = require('node:test');
const assert = require('node:assert/strict');
const {
  createLesson,
  answerCard,
  answerChoice,
  answerTyping,
  calculateLessonSuccess,
  calculateModuleProgress,
  calculateRemainingLessons,
  finalizeLesson,
} = require('../src/lessonEngine');
const { evaluateTypedAnswer } = require('../src/normalization');

function buildWord(id, native, english, successfulRuns = 0) {
  return {
    id,
    native,
    english,
    stats: {
      successfulRuns,
      mistakes: 0,
      shows: 0,
    },
  };
}

test('typing accepts typo and marks response as correct', () => {
  const result = evaluateTypedAnswer('aple', 'apple');
  assert.equal(result.isCorrect, true);
  assert.equal(result.typo, true);
});

test('lesson repeats incorrect word at end of queue', () => {
  const words = [
    buildWord('1', 'дом', 'house'),
    buildWord('2', 'вода', 'water'),
  ];

  const lesson = createLesson(words, () => 0);
  const first = answerCard(lesson, false);

  assert.equal(first.done, false);
  assert.equal(lesson.queue.length, 2);
  assert.equal(lesson.queue[1].word.id, '1');
});

test('choice compares normalized values', () => {
  const words = [buildWord('1', 'дом', 'House')];
  const lesson = createLesson(words, () => 0.4);

  const state = answerChoice(lesson, 'house');
  assert.equal(state.isCorrect, true);
  assert.equal(lesson.correctAnswers, 1);
});

test('module progress and remaining lessons are calculated by spec', () => {
  const moduleEntity = {
    id: 'a1',
    title: 'A1',
    kind: 'level',
    completedLessons: 3,
    lastLessonScore: 80,
    words: Array.from({ length: 41 }, (_, i) =>
      buildWord(String(i), `native-${i}`, `word-${i}`, i < 15 ? 11 : 4),
    ),
  };

  const progress = calculateModuleProgress(moduleEntity);
  const remaining = calculateRemainingLessons(moduleEntity);

  assert.equal(progress.totalWords, 41);
  assert.equal(progress.rememberedWords, 15);
  assert.equal(remaining, 2);
});

test('finalize lesson returns score and remembered gained', () => {
  const words = [buildWord('1', 'дом', 'house', 10)];
  const moduleEntity = {
    id: 'a1',
    title: 'A1',
    kind: 'level',
    completedLessons: 0,
    lastLessonScore: null,
    words,
  };

  const lesson = createLesson(words, () => 0);
  answerTyping(lesson, 'house');

  const summary = finalizeLesson(moduleEntity, lesson);

  assert.equal(summary.score, calculateLessonSuccess(lesson));
  assert.equal(summary.rememberedGained, 1);
  assert.equal(moduleEntity.completedLessons, 1);
});

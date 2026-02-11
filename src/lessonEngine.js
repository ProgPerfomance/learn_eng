const { evaluateTypedAnswer, normalizeInput } = require('./normalization');

const EXERCISE_TYPES = Object.freeze({
  CARD: 'card',
  CHOICE: 'choice',
  TYPING: 'typing',
});

function randomExerciseType(randomFn = Math.random) {
  const values = Object.values(EXERCISE_TYPES);
  return values[Math.floor(randomFn() * values.length)];
}

function createLesson(words, randomFn = Math.random) {
  const queue = words.slice(0, 20).map((word) => ({
    word,
    exerciseType: randomExerciseType(randomFn),
  }));

  return {
    queue,
    totalAttempts: 0,
    correctAnswers: 0,
    mistakes: 0,
    rememberedBeforeLesson: countRememberedWords(words),
  };
}

function buildChoices(correctWord, pool, randomFn = Math.random) {
  const distractors = pool
    .filter((word) => word.id !== correctWord.id)
    .sort(() => randomFn() - 0.5)
    .slice(0, 3)
    .map((word) => word.english);

  const options = [correctWord.english, ...distractors].sort(() => randomFn() - 0.5);
  return options;
}

function applyStatsForAttempt(word, isCorrect) {
  word.stats.shows += 1;

  if (isCorrect) {
    word.stats.successfulRuns += 1;
    return;
  }

  word.stats.mistakes += 1;
}

function answerCard(lesson, knowsWord) {
  return handleBinaryAnswer(lesson, Boolean(knowsWord));
}

function answerChoice(lesson, selectedOption) {
  const current = lesson.queue.shift();
  if (!current) return { done: true };

  const expected = normalizeInput(current.word.english);
  const selected = normalizeInput(selectedOption);
  const isCorrect = selected === expected;

  lesson.totalAttempts += 1;
  if (isCorrect) {
    lesson.correctAnswers += 1;
  } else {
    lesson.mistakes += 1;
  }

  applyStatsForAttempt(current.word, isCorrect);

  if (!isCorrect) {
    lesson.queue.push({
      word: current.word,
      exerciseType: randomExerciseType(),
    });
  }

  return buildLessonState(lesson, {
    isCorrect,
    expected: current.word.english,
    wordId: current.word.id,
  });
}

function answerTyping(lesson, typedValue) {
  const current = lesson.queue.shift();
  if (!current) return { done: true };

  const result = evaluateTypedAnswer(typedValue, current.word.english);

  lesson.totalAttempts += 1;
  if (result.isCorrect) {
    lesson.correctAnswers += 1;
  } else {
    lesson.mistakes += 1;
  }

  applyStatsForAttempt(current.word, result.isCorrect);

  if (!result.isCorrect) {
    lesson.queue.push({
      word: current.word,
      exerciseType: randomExerciseType(),
    });
  }

  return buildLessonState(lesson, {
    isCorrect: result.isCorrect,
    typo: result.typo,
    expected: current.word.english,
    wordId: current.word.id,
  });
}

function handleBinaryAnswer(lesson, isCorrect) {
  const current = lesson.queue.shift();
  if (!current) return { done: true };

  lesson.totalAttempts += 1;
  if (isCorrect) {
    lesson.correctAnswers += 1;
  } else {
    lesson.mistakes += 1;
  }

  applyStatsForAttempt(current.word, isCorrect);

  if (!isCorrect) {
    lesson.queue.push({
      word: current.word,
      exerciseType: randomExerciseType(),
    });
  }

  return buildLessonState(lesson, {
    isCorrect,
    expected: current.word.english,
    wordId: current.word.id,
  });
}

function buildLessonState(lesson, payload) {
  const done = lesson.queue.length === 0;

  if (!done) {
    const next = lesson.queue[0];
    payload.nextQuestion = {
      wordId: next.word.id,
      native: next.word.native,
      exerciseType: next.exerciseType,
    };
  }

  return {
    done,
    ...payload,
  };
}

function calculateLessonSuccess(lesson) {
  if (lesson.totalAttempts === 0) return 0;
  return Math.round((lesson.correctAnswers / lesson.totalAttempts) * 100);
}

function isRemembered(word) {
  return word.stats.successfulRuns > 10;
}

function countRememberedWords(words) {
  return words.filter(isRemembered).length;
}

function calculateModuleProgress(moduleEntity) {
  const totalWords = moduleEntity.words.length;
  const rememberedWords = countRememberedWords(moduleEntity.words);
  const progressPercent = totalWords === 0 ? 0 : Math.round((rememberedWords / totalWords) * 100);

  return {
    totalWords,
    rememberedWords,
    progressPercent,
    completedLessons: moduleEntity.completedLessons,
    lastLessonScore: moduleEntity.lastLessonScore,
  };
}

function calculateRemainingLessons(moduleEntity) {
  const unrememberedWords = moduleEntity.words.filter((word) => word.stats.successfulRuns < 10).length;
  return Math.ceil(unrememberedWords / 20);
}

function finalizeLesson(moduleEntity, lesson) {
  const score = calculateLessonSuccess(lesson);
  const rememberedAfter = countRememberedWords(moduleEntity.words);

  moduleEntity.completedLessons += 1;
  moduleEntity.lastLessonScore = score;

  return {
    score,
    mistakes: lesson.mistakes,
    rememberedGained: Math.max(rememberedAfter - lesson.rememberedBeforeLesson, 0),
  };
}

module.exports = {
  EXERCISE_TYPES,
  randomExerciseType,
  createLesson,
  buildChoices,
  answerCard,
  answerChoice,
  answerTyping,
  calculateLessonSuccess,
  calculateModuleProgress,
  calculateRemainingLessons,
  finalizeLesson,
  isRemembered,
};

/**
 * @typedef {Object} WordStats
 * @property {number} successfulRuns
 * @property {number} mistakes
 * @property {number} shows
 */

/**
 * @typedef {Object} Word
 * @property {string} id
 * @property {string} native
 * @property {string} english
 * @property {WordStats} stats
 */

/**
 * @typedef {Object} Module
 * @property {string} id
 * @property {string} title
 * @property {'level' | 'topic'} kind
 * @property {Word[]} words
 * @property {number} completedLessons
 * @property {number | null} lastLessonScore
 */

module.exports = {};

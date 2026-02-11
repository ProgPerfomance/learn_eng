function normalizeInput(value) {
  return value.trim().toLowerCase().replace(/\s+/g, ' ');
}

function levenshteinDistance(a, b) {
  const left = normalizeInput(a);
  const right = normalizeInput(b);

  if (!left.length) return right.length;
  if (!right.length) return left.length;

  const matrix = Array.from({ length: left.length + 1 }, () => []);

  for (let i = 0; i <= left.length; i += 1) matrix[i][0] = i;
  for (let j = 0; j <= right.length; j += 1) matrix[0][j] = j;

  for (let i = 1; i <= left.length; i += 1) {
    for (let j = 1; j <= right.length; j += 1) {
      const cost = left[i - 1] === right[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost,
      );
    }
  }

  return matrix[left.length][right.length];
}

function evaluateTypedAnswer(input, expected) {
  const normalizedInput = normalizeInput(input);
  const normalizedExpected = normalizeInput(expected);

  if (normalizedInput === normalizedExpected) {
    return { isCorrect: true, typo: false, distance: 0 };
  }

  const distance = levenshteinDistance(normalizedInput, normalizedExpected);
  const maxLength = Math.max(normalizedInput.length, normalizedExpected.length);

  // Up to 1 typo for short words and 2 typos for long words.
  const allowedTypos = maxLength <= 6 ? 1 : 2;
  const typo = distance <= allowedTypos;

  return {
    isCorrect: typo,
    typo,
    distance,
  };
}

module.exports = {
  normalizeInput,
  levenshteinDistance,
  evaluateTypedAnswer,
};

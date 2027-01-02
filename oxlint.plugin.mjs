const selectorRule = (selector, message) => ({
  create: (context) => ({ [selector]: (node) => context.report({ node, message }) }),
});

const singleLetterName = 'Identifier[name=/^[a-zA-Z]$/]';

export default {
  meta: { name: 'match-predictor' },
  rules: {
    'no-single-letter-names': selectorRule(
      [
        `CallExpression[callee.property.name=/^(map|filter|forEach|reduce|some|every|find|flatMap)$/] > ArrowFunctionExpression > :matches(${singleLetterName}, ArrayPattern > ${singleLetterName})`,
        `ForStatement > VariableDeclaration > VariableDeclarator > ${singleLetterName}`,
        `ForOfStatement > VariableDeclaration > VariableDeclarator > ${singleLetterName}`,
        `ForInStatement > VariableDeclaration > VariableDeclarator > ${singleLetterName}`,
      ].join(', '),
      'Avoid single-letter variable names in loops and iteration callbacks. Use descriptive names instead (e.g. `item`, `user`, `entry`).',
    ),
    'no-styled-outside-styles': selectorRule(
      "VariableDeclarator > CallExpression > CallExpression[callee.name='styled']",
      'Move styled component declarations to a .styles.ts/.styles.tsx file.',
    ),
  },
};

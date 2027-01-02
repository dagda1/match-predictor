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
    'prefer-material-react-table': selectorRule(
      [
        'ImportDeclaration[source.value=/^@mui\\/material\\/Table/]',
        "ImportDeclaration[source.value='@mui/material'] > ImportSpecifier[imported.name=/^Table/]",
        "JSXOpeningElement[name.name='table']",
      ].join(', '),
      'Do not build a table from MUI Table components or a <table> element. Use MaterialReactTable from @cutting/material-react-table.',
    ),
    'no-styled-outside-styles': selectorRule(
      "VariableDeclarator > CallExpression > CallExpression[callee.name='styled']",
      'Move styled component declarations to a .styles.ts/.styles.tsx file.',
    ),
  },
};

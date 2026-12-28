export const restrictedSyntax = [
  {
    selector: 'SwitchStatement',
    message: 'Do not use switch: use early returns or a record lookup.',
  },
  {
    selector:
      ':not(IfStatement) > IfStatement > IfStatement.alternate[alternate]',
    message:
      'Do not chain 3 or more if/else-if branches: use a record lookup that maps keys to values or actions.',
  },
  {
    selector:
      'ConditionalExpression > AwaitExpression, AwaitExpression > ConditionalExpression',
    message: 'Do not use a ternary for an async call: use an if/else block.',
  },
  {
    selector:
      'FunctionDeclaration[params.length>1], VariableDeclarator[id.name=/^use[A-Z]/] > :matches(ArrowFunctionExpression, FunctionExpression)[params.length>1]',
    message:
      'Functions with 2 or more parameters receive a single object (RORO).',
  },
  {
    selector:
      'Program > VariableDeclaration > VariableDeclarator > :matches(ArrowFunctionExpression, FunctionExpression).init, Program > ExportNamedDeclaration > VariableDeclaration > VariableDeclarator > :matches(ArrowFunctionExpression, FunctionExpression).init',
    message:
      'Declare top-level functions and components with the function keyword, not a const.',
  },
  {
    selector: ':function FunctionDeclaration',
    message:
      'Declare functions inside other functions or hooks as arrow functions.',
  },
  {
    selector:
      ':function > :matches(ObjectPattern, Identifier) > TSTypeAnnotation > TSTypeLiteral',
    message:
      'Declare the parameter type as a named interface (<Name>Params or <Component>Props), not inline.',
  },
  {
    selector:
      'CallExpression[callee.name=/^use(Callback|Memo)$/], CallExpression[callee.property.name=/^use(Callback|Memo)$/]',
    message:
      'Do not use useCallback or useMemo: the React Compiler memoizes. Disable this line only for a measured need in a file the compiler skips.',
  },
  {
    selector:
      'JSXAttribute > JSXExpressionContainer > CallExpression > :matches(ArrowFunctionExpression, FunctionExpression).callee',
    message:
      'Do not inline an IIFE in a JSX prop: build the value in a named getter above the return.',
  },
  {
    selector:
      "JSXAttribute[name.name!='style'] > JSXExpressionContainer > :matches(ArrayExpression, ObjectExpression), JSXAttribute > JSXExpressionContainer > NewExpression[callee.name=/^(Set|Map)$/]",
    message:
      'Do not inline an array, object, Set or Map in a JSX prop: assign it to a named const above the return.',
  },
  {
    selector:
      'JSXAttribute > JSXExpressionContainer > CallExpression[callee.property.name=/^(map|filter|slice|concat|flatMap|toSorted|toReversed|toSpliced|reduce|sort)$/]',
    message:
      'Do not compute an array in a JSX prop: assign it to a named const above the return.',
  },
  {
    selector:
      "JSXAttribute[name.name='style'] > JSXExpressionContainer > ObjectExpression > Property:matches([value.type='Literal'], [value.type='TemplateLiteral'][value.expressions.length=0])",
    message:
      'Static styles go in Tailwind classes: keep style={{}} for dynamic runtime values only.',
  },
];

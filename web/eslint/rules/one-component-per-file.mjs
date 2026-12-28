import { ESLintUtils } from '@typescript-eslint/utils';
const COMPONENT_NAME = /^[A-Z]/;
const COMPONENT_WRAPPERS = new Set(['memo', 'forwardRef']);
function isWrappedComponent(init) {
  if (init?.type !== 'CallExpression') {
    return false;
  }
  const { callee } = init;
  const name =
    callee.type === 'MemberExpression' && callee.property.type === 'Identifier'
      ? callee.property.name
      : callee.type === 'Identifier' && callee.name;
  return Boolean(name) && COMPONENT_WRAPPERS.has(String(name));
}
function isComponentInit(init) {
  if (
    init?.type === 'ArrowFunctionExpression' ||
    init?.type === 'FunctionExpression'
  ) {
    return true;
  }
  return isWrappedComponent(init);
}
export const oneComponentPerFile = ESLintUtils.RuleCreator.withoutDocs({
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      extraComponent:
        'One component per file: move {{name}} to its own kebab-case file.',
    },
  },
  defaultOptions: [],
  create(context) {
    const components = [];
    return {
      'Program > FunctionDeclaration, Program > ExportNamedDeclaration > FunctionDeclaration, Program > ExportDefaultDeclaration > FunctionDeclaration'(
        node,
      ) {
        if (node.id && COMPONENT_NAME.test(node.id.name)) {
          components.push(node.id);
        }
      },
      'Program > VariableDeclaration > VariableDeclarator, Program > ExportNamedDeclaration > VariableDeclaration > VariableDeclarator'(
        node,
      ) {
        if (
          node.id.type === 'Identifier' &&
          COMPONENT_NAME.test(node.id.name) &&
          isComponentInit(node.init)
        ) {
          components.push(node.id);
        }
      },
      'Program:exit'() {
        for (const component of components.slice(1)) {
          context.report({
            node: component,
            messageId: 'extraComponent',
            data: { name: component.name },
          });
        }
      },
    };
  },
});

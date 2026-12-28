import { ESLintUtils } from '@typescript-eslint/utils';
const COMPONENT_NAME = /^[A-Z]/;
function getTypeName(param) {
  const annotation =
    'typeAnnotation' in param
      ? param.typeAnnotation?.typeAnnotation
      : undefined;

  if (
    annotation?.type !== 'TSTypeReference' ||
    annotation.typeName.type !== 'Identifier'
  ) {
    return undefined;
  }
  return annotation.typeName.name;
}
export const propsInterfaceName = ESLintUtils.RuleCreator.withoutDocs({
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      propsName:
        'Type the props of {{component}} with an interface named {{expected}}.',
      propsInterface: '{{expected}} must be an interface, not a type alias.',
    },
  },
  defaultOptions: [],
  create(context) {
    const typeAliases = new Map();
    const expectedNames = new Set();
    return {
      TSTypeAliasDeclaration(node) {
        typeAliases.set(node.id.name, node);
      },
      'Program > FunctionDeclaration, Program > ExportNamedDeclaration > FunctionDeclaration, Program > ExportDefaultDeclaration > FunctionDeclaration'(
        node,
      ) {
        const [props] = node.params;

        if (!node.id || !COMPONENT_NAME.test(node.id.name) || !props) {
          return;
        }
        const expected = `${node.id.name}Props`;

        if (getTypeName(props) !== expected) {
          context.report({
            node: props,
            messageId: 'propsName',
            data: { component: node.id.name, expected },
          });
          return;
        }
        expectedNames.add(expected);
      },
      'Program:exit'() {
        for (const expected of expectedNames) {
          const alias = typeAliases.get(expected);

          if (alias) {
            context.report({
              node: alias.id,
              messageId: 'propsInterface',
              data: { expected },
            });
          }
        }
      },
    };
  },
});

import { ESLintUtils } from '@typescript-eslint/utils';
const ALLOWED_COMMENT =
  /^\s*(eslint|globals?\s|exported\s|@ts-|\/\s*<reference|prettier-ignore|[#@]__PURE__|@vite-ignore)/;
export const noComments = ESLintUtils.RuleCreator.withoutDocs({
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      noComment:
        'No comments in code: rename or restructure until the code explains itself.',
    },
  },
  defaultOptions: [],
  create(context) {
    return {
      Program() {
        const comments = context.sourceCode.getAllComments();

        for (const comment of comments) {
          if (
            String(comment.type) === 'Shebang' ||
            ALLOWED_COMMENT.test(comment.value)
          ) {
            continue;
          }
          context.report({ loc: comment.loc, messageId: 'noComment' });
        }
      },
    };
  },
});

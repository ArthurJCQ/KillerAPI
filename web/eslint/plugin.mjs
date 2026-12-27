import { noComments } from './rules/no-comments.mjs';
import { oneComponentPerFile } from './rules/one-component-per-file.mjs';
import { propsInterfaceName } from './rules/props-interface-name.mjs';
const rules = {
  'no-comments': noComments,
  'one-component-per-file': oneComponentPerFile,
  'props-interface-name': propsInterfaceName,
};
export const killerpartyPlugin = {
  meta: { name: 'killerparty/eslint-plugin' },
  rules: rules,
};

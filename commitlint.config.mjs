export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [2, 'always', ['root', 'react-mnt', 'react-props-check']]
  }
};

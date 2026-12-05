import isValidProp from './index';

describe('isValidProp', () => {
  test('should return true for valid built-in react properties', () => {
    expect(isValidProp('children')).toBe(true);
    expect(isValidProp('dangerouslySetInnerHTML')).toBe(true);
    expect(isValidProp('ref')).toBe(true);
  });
  test('should return true for valid built-in DOM attributes', () => {
    expect(isValidProp('disabled')).toBe(true);
    expect(isValidProp('id')).toBe(true);
    expect(isValidProp('onClick')).toBe(true);
    expect(isValidProp('aria-label')).toBe(true);
  });
  test('should return true for valid data-* attributes', () => {
    expect(isValidProp('data-test')).toBe(true);
    expect(isValidProp('data-job')).toBe(true);
    // @ts-expect-error
    expect(isValidProp('dataJob')).toBe(false);
  });
  test('should return false for any other property', () => {
    // @ts-expect-error
    expect(isValidProp('variant')).toBe(false);
    // @ts-expect-error
    expect(isValidProp('isShown')).toBe(false);
  });

  test('should return true for React 19 additions', () => {
    expect(isValidProp('blocking')).toBe(true);
    expect(isValidProp('popover')).toBe(true);
    expect(isValidProp('popoverTarget')).toBe(true);
    expect(isValidProp('popoverTargetAction')).toBe(true);
    expect(isValidProp('onTransitionStart')).toBe(true);
    expect(isValidProp('onScrollEnd')).toBe(true);
    expect(isValidProp('onToggle')).toBe(true);
    expect(isValidProp('exportparts')).toBe(true);
    expect(isValidProp('fetchPriority')).toBe(true);
    expect(isValidProp('imageSizes')).toBe(true);
    expect(isValidProp('imageSrcSet')).toBe(true);
    expect(isValidProp('noModule')).toBe(true);
    expect(isValidProp('part')).toBe(true);
    expect(isValidProp('ping')).toBe(true);
    expect(isValidProp('precedence')).toBe(true);
    expect(isValidProp('webkitdirectory')).toBe(true);
  });

  test('should return false for props removed in React 19', () => {
    // @ts-expect-error
    expect(isValidProp('valueLink')).toBe(false);
    // @ts-expect-error
    expect(isValidProp('allowPaymentRequest')).toBe(false);
    // @ts-expect-error
    expect(isValidProp('autofocus')).toBe(false);
    // @ts-expect-error
    expect(isValidProp('innerHTML')).toBe(false);
  });
});

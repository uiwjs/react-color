/**
 * @jest-environment jsdom
 */
import { GithubPlacement, ChromeInputType } from '../packages/color/src';

it('exports the enums as values', () => {
  expect(GithubPlacement.Right).toBe('R');
  expect(ChromeInputType.HEXA).toBe('hexa');
});

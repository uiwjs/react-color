/**
 * @jest-environment node
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import Chrome from '../packages/color-chrome/src';

it('Chrome renders on the server', () => {
  expect(typeof window).toEqual('undefined');
  expect(renderToString(<Chrome color="#F44E3B" />)).toContain('w-color-chrome');
});

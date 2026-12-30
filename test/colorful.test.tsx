/**
 * @jest-environment jsdom
 */
import React, { useState } from 'react';
import TestRenderer from 'react-test-renderer';
import { act, screen, render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Colorful from '../packages/color-colorful/src';

it('Colorful', async () => {
  const MyComponent = () => {
    // const [hex, setHex] = useState("#fff");
    const [hsva, setHsva] = useState({ h: 0, s: 0, v: 68, a: 1 });
    return (
      <Colorful
        color={hsva}
        onChange={(color) => {
          setHsva(color.hsva);
        }}
      />
    );
  };
  const component = TestRenderer.create(<MyComponent />);
  let tree = component.toJSON();
  if (tree && !Array.isArray(tree)) {
    expect(tree.type).toEqual('div');
    expect(tree.props.className).toEqual('w-color-colorful ');
    expect(tree.props.style).toMatchObject({
      width: 200,
      position: 'relative',
    });
    if (tree.children) {
      expect(tree.children.length).toEqual(3);
      tree.children.forEach((child, idx) => {
        if (typeof child === 'object') {
          expect(child.type).toEqual('div');
          if (idx === 0) {
            expect(child.props.className).toEqual('w-color-interactive w-color-saturation w-color-colorful');
            expect(child.props.style).toMatchObject({
              inset: 0,
              position: 'relative',
            });
          }
          if (idx === 1) {
            expect(child.props.className).toEqual('w-color-alpha w-color-alpha-horizontal w-color-hue w-color-colorful');
          }
        }
      });
    }
  }
});

it('Colorful mouseDown Saturation & onChange', async () => {
  const MyComponent = () => {
    const [hex, setHex] = useState('#fff');
    return (
      <Colorful
        color={hex}
        onChange={(color) => {
          setHex(color.hex);
          expect.arrayContaining(['rgb', 'hsl', 'hsv', 'rgba', 'hsla', 'hsva', 'hex', 'hexa']);
        }}
      />
    );
  };
  const {
    container: { firstChild },
  } = render(<MyComponent />);
  const elm = firstChild?.firstChild?.firstChild;
  fireEvent.mouseDown(elm!, { pageX: 1, pageY: 12 });
});

it('Colorful mouseDown Hue & onChange', async () => {
  const MyComponent = () => {
    const [hex, setHex] = useState('#fff');
    return (
      <Colorful
        color={hex}
        onChange={(color) => {
          setHex(color.hex);
          expect.arrayContaining(['rgb', 'hsl', 'hsv', 'rgba', 'hsla', 'hsva', 'hex', 'hexa']);
        }}
      />
    );
  };
  const {
    container: { firstChild },
  } = render(<MyComponent />);
  const elm = firstChild?.firstChild?.nextSibling?.firstChild?.nextSibling;
  fireEvent.mouseDown(elm!, { pageX: 1, pageY: 12 });
});

it('Colorful mouseDown Alpha & onChange', async () => {
  const MyComponent = () => {
    const [hex, setHex] = useState('#fff');
    return (
      <Colorful
        color={hex}
        onChange={(color) => {
          setHex(color.hex);
          expect.arrayContaining(['rgb', 'hsl', 'hsv', 'rgba', 'hsla', 'hsva', 'hex', 'hexa']);
        }}
      />
    );
  };
  const {
    container: { firstChild },
  } = render(<MyComponent />);
  const elm = firstChild?.firstChild?.nextSibling?.nextSibling?.firstChild?.nextSibling;
  fireEvent.mouseDown(elm!, { pageX: 1, pageY: 12 });
});

it('Colorful color === undefined & onChange', async () => {
  const MyComponent = () => {
    const [hex, setHex] = useState('#fff');
    return (
      <Colorful
        color={undefined}
        onChange={(color) => {
          setHex(color.hex);
          expect.arrayContaining(['rgb', 'hsl', 'hsv', 'rgba', 'hsla', 'hsva', 'hex', 'hexa']);
        }}
      />
    );
  };
  const {
    container: { firstChild },
  } = render(<MyComponent />);
  const elm = firstChild?.firstChild?.nextSibling?.nextSibling?.firstChild?.nextSibling;
  fireEvent.mouseDown(elm!, { pageX: 1, pageY: 12 });
});

describe('Colorful with a hex color', () => {
  const setup = (initial: string) => {
    let setColor!: (hex: string) => void;
    const MyComponent = () => {
      const [hex, setHex] = useState(initial);
      setColor = setHex;
      return <Colorful color={hex} onChange={(color) => setHex(color.hex)} />;
    };
    const { container } = render(<MyComponent />);
    const pick = (selector: string, pageX: number, pageY: number) => {
      const elm = container.querySelector(selector)!;
      elm.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100 }) as DOMRect;
      const event = new MouseEvent('mousedown', { bubbles: true });
      Object.defineProperties(event, { pageX: { value: pageX }, pageY: { value: pageY } });
      fireEvent(elm, event);
    };
    const left = (selector: string) => (container.querySelector(selector)!.firstChild as HTMLElement).style.left;
    return { pick, left, setColor: (hex: string) => act(() => setColor(hex)) };
  };
  const hue = '.w-color-hue .w-color-interactive';
  const saturation = '.w-color-saturation';

  it('moves the hue slider of a gray', () => {
    const { pick, left, setColor } = setup('#ffffff');
    pick(hue, 50, 5);
    expect(left(hue)).toEqual('50%');
    setColor('#808080');
    expect(left(hue)).toEqual('0%');
  });

  it('keeps the hue and the saturation of black', () => {
    const { pick, left } = setup('#00ffff');
    pick(saturation, 60, 100);
    expect(left(hue)).toEqual('50%');
    expect(left(saturation)).toEqual('60%');
  });
});

it('Colorful reports a valid color when `color` is not set', () => {
  const handleChange = jest.fn();
  const { container } = render(<Colorful onChange={handleChange} />);
  const saturation = container.querySelector('.w-color-saturation') as HTMLDivElement;
  saturation.getBoundingClientRect = () => ({ left: 0, top: 0, width: 100, height: 100 }) as DOMRect;
  const event = new MouseEvent('mousedown', { bubbles: true, buttons: 1 });
  Object.assign(event, { pageX: 50, pageY: 50 });
  fireEvent(saturation, event);
  expect(handleChange.mock.calls[0][0]).toMatchObject({ hex: '#804040', rgba: { r: 128, g: 64, b: 64, a: 1 } });
});

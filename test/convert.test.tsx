import { color, getContrastingColor } from '../packages/color-convert/src';
// HEX
import { hexToHsva, hexToRgba, hsvaToHex, hsvaToHexa, hexToXY } from '../packages/color-convert/src';
import { equalHex } from '../packages/color-convert/src';
// HSLA
import { hsvaToHsla, hslaToHsva, HsvaColor, HslaColor } from '../packages/color-convert/src';
// HSL
import { hslaToHsl } from '../packages/color-convert/src';
// HSL string
import { hsvaToHslString, hslStringToHsva } from '../packages/color-convert/src';
// HSLA string
import { hslaStringToHsva, hslStringToHsla } from '../packages/color-convert/src';
// RGBA
import { hsvaToRgba, rgbaToHsva, RgbaColor } from '../packages/color-convert/src';
// RGBA string
import { hsvaToRgbaString, rgbaStringToHsva } from '../packages/color-convert/src';
// RGB
import { rgbaToRgb, rgbaToHex, rgbaToHexa, rgbToHex, rgbToXY } from '../packages/color-convert/src';
// RGB string
import { hsvaToRgbString, rgbStringToHsva } from '../packages/color-convert/src';
// HSVA String
import { hsvaToHsvaString, hsvaToHslaString, hsvaStringToHsva } from '../packages/color-convert/src';
// HSV
import { hsvaToHsv } from '../packages/color-convert/src';
// HSV string
import { hsvaToHsvString, hsvStringToHsva } from '../packages/color-convert/src';
import { equalColorString, equalColorObjects, validHex } from '../packages/color-convert/src';
// XY
import { xyToHex, xyToRgb } from '../packages/color-convert/src';

it('Converts color => getContrastingColor', () => {
  expect(getContrastingColor('#d0021b')).toEqual('#ffffff');
  expect(getContrastingColor('#000')).toEqual('#ffffff');
  expect(getContrastingColor('#fff')).toEqual('#000000');
  expect(getContrastingColor(undefined!)).toEqual('#ffffff');
  expect(getContrastingColor(null!)).toEqual('#ffffff');
});

it('Converts color => hslString To Hsl', () => {
  expect(hslStringToHsla('')).toEqual({ h: undefined, s: undefined, l: undefined, a: undefined });
  expect(hslStringToHsla('hsl(50, 10%, 10%)')).toEqual({ h: 50, s: 10, l: 10 });
  expect(hslStringToHsla('hsl(49deg 90% 65% / 39%)')).toEqual({ h: 49, s: 90, l: 65, a: 39 });
  // Strings produced by `hsvaToHslaString`, plus decimals, signed hues, and CSS angle units.
  expect(hslStringToHsla(hsvaToHslaString({ h: 200, s: 40, v: 40, a: 0.5 }))).toEqual({
    h: 200,
    s: 25,
    l: 32,
    a: 0.5,
  });
  expect(hslStringToHsla('hsl(120.5, 50%, 50%)')).toEqual({ h: 120.5, s: 50, l: 50 });
  expect(hslStringToHsla('hsl(120.5, 50.5%, 49.25%)')).toEqual({ h: 120.5, s: 50.5, l: 49.25 });
  expect(hslStringToHsla('hsl(-30, 50%, 50%)')).toEqual({ h: -30, s: 50, l: 50 });
  expect(hslStringToHsla('hsl(-30deg, 50%, 50%)')).toEqual({ h: -30, s: 50, l: 50 });
  expect(hslStringToHsla('hsl(-.5, 10%, 20%)')).toEqual({ h: -0.5, s: 10, l: 20 });
  expect(hslStringToHsla('hsla(.5turn 25% 32% / 0.5)')).toEqual({ h: 180, s: 25, l: 32, a: 0.5 });
  expect(hslStringToHsla('hsl(100grad, 50%, 50%)')).toEqual({ h: 90, s: 50, l: 50 });
  expect(hslStringToHsla('hsl(1.5708rad, 20%, 10%)')).toEqual({ h: 90.00021045914971, s: 20, l: 10 });
  expect(hslStringToHsla('hsl(120.5 50% 50% / 0.25)')).toEqual({ h: 120.5, s: 50, l: 50, a: 0.25 });
  expect(hslStringToHsla('hsla(0, 0%, 0%, 0)')).toEqual({ h: 0, s: 0, l: 0, a: 0 });
  // CSS <number> allows a leading `+` and an exponent, and units are case-insensitive.
  expect(hslStringToHsla('hsl(+120, 50%, 50%)')).toEqual({ h: 120, s: 50, l: 50 });
  expect(hslStringToHsla('hsl(1.2e2, 50%, 50%)')).toEqual({ h: 120, s: 50, l: 50 });
  expect(hslStringToHsla('hsl(0.5TURN, 25%, 32%)')).toEqual({ h: 180, s: 25, l: 32 });
  expect(hslStringToHsla('hsl(100GRAD, 50%, 50%)')).toEqual({ h: 90, s: 50, l: 50 });
});

it('Converts color => HEX to ColorResult', () => {
  const { rgb, rgba, hex, hexa, hsl, hsla, hsv, hsva, xy } = color('#d1021a');
  expect(hex).toEqual('#d1021a');
  expect(hexa).toEqual('#d1021aff');
  expect(color({ h: 353.04347826086956, s: 99.04306220095694, v: 81.96078431372548, a: 1 }).hex).toEqual('#d1021a');
  expect(rgb).toHaveProperty(['r'], 209);
  expect(rgb).toEqual({ b: 26, g: 2, r: 209 });
  expect(rgba).toEqual({ b: 26, g: 2, r: 209, a: 1 });
  expect(hsl).toEqual({ h: 353.04347826086956, l: 41.37254901960784, s: 98.10426540284361 });
  expect(hsla).toEqual({ h: 353.04347826086956, l: 41.37254901960784, s: 98.10426540284361, a: 1 });
  expect(hsv).toEqual({ h: 353.04347826086956, s: 99.04306220095694, v: 81.96078431372548 });
  expect(hsva).toEqual({ h: 353.04347826086956, s: 99.04306220095694, v: 81.96078431372548, a: 1 });
  expect(xy).toEqual({ x: 0.26502656639062083, y: 0.13673307363113865, bri: 0.022196477290623275 });
});

it('Converts color => HEXA to ColorResult', () => {
  const { rgb, rgba, hex, hexa, hsl, hsla, hsv, hsva } = color('#4780f17a');
  expect(hex).toEqual('#4780f1');
  expect(hexa).toEqual('#4780f17a');
  expect(rgb).toHaveProperty(['r'], 71);
  expect(rgb).toEqual({ r: 71, g: 128, b: 241 });
  expect(rgba).toEqual({ r: 71, g: 128, b: 241, a: 0.47843137254901963 });
  expect(hsl).toEqual({ h: 219.88235294117646, s: 85.85858585858585, l: 61.17647058823529 });
  expect(hsla).toEqual({ h: 219.88235294117646, s: 85.85858585858585, l: 61.17647058823529, a: 0.47843137254901963 });
  expect(hsv).toEqual({ h: 219.88235294117646, s: 70.53941908713693, v: 94.50980392156862 });
  expect(hsva).toEqual({ h: 219.88235294117646, s: 70.53941908713693, v: 94.50980392156862, a: 0.47843137254901963 });
});

it('Converts color => HEXA to ColorResult', () => {
  const { rgb, rgba, hex, hexa, hsl, hsla, hsv, hsva } = color('');
  expect(hex).toBeUndefined();
  expect(hexa).toBeUndefined();
  expect(rgb).toBeUndefined();
  expect(rgb).toBeUndefined();
  expect(rgba).toBeUndefined();
  expect(hsl).toBeUndefined();
  expect(hsla).toBeUndefined();
  expect(hsv).toBeUndefined();
  expect(hsva).toBeUndefined();
});

it('Converts RGBA to HEX', () => {
  expect(rgbaToHex({ r: 208, g: 2, b: 27, a: 1 })).toEqual('#d0021b');
  expect(rgbaToHex({ r: 209, g: 2, b: 26, a: 1 })).toEqual('#d1021a');
  expect(rgbaToHex(hexToRgba('#d0021b'))).toEqual('#d0021b');
  expect(rgbaToHex(hexToRgba('#d1021a'))).toEqual('#d1021a');
  expect(rgbaToHex(hexToRgba('#abc'))).toEqual('#aabbcc');
  // expect(rgbaToHex(hexToRgba('abc'))).toEqual('#aabbcc');
});

it('Converts RGBA to HEXA', () => {
  expect(rgbaToHexa(hexToRgba('#4780f17a'))).toEqual('#4780f17a');
  expect(rgbaToHexa({ b: 26, g: 2, r: 209, a: 1 })).toEqual('#d1021aff');
  expect(rgbaToHexa({ b: 26, g: 2, r: 209 } as any)).toEqual('#d1021a');
});

it('Rounds the alpha channel of HEXA like CSS does', () => {
  expect(rgbaToHexa({ r: 0, g: 0, b: 0, a: 0.5 })).toEqual('#00000080');
  expect(rgbaToHexa({ r: 0, g: 0, b: 0, a: 0.7 })).toEqual('#000000b3');
  expect(hsvaToHexa({ h: 0, s: 0, v: 100, a: 0.1 })).toEqual('#ffffff1a');
  for (let alpha = 0; alpha < 256; alpha++) {
    const hexa = `#336699${alpha.toString(16).padStart(2, '0')}`;
    expect(rgbaToHexa(hexToRgba(hexa))).toEqual(hexa);
  }
});

it('Converts RGB to XY', () => {
  expect(rgbToXY({ r: 255, g: 255, b: 255 })).toMatchObject({ x: 0.9505, y: 1, bri: 1.089 });
  expect(rgbToXY({ r: 0, g: 0, b: 0 })).toMatchObject({ x: 0.0, y: 0.0, bri: 0 });
  expect(rgbToXY({ r: 71, g: 128, b: 241 })).toMatchObject({
    x: 0.26194888875915034,
    y: 0.23128809648982562,
    bri: 0.863027753196167,
  });
});

it('Converts HEX to RGBA', () => {
  expect(hsvaToHslString(hexToHsva('#d0021b'))).toEqual('hsl(352.71844660194176, 98%, 41%)');
  expect(hsvaToHex(rgbaToHsva(hexToRgba('#d0021b')))).toEqual('#d0021b');
  expect(hexToRgba('#d0021b')).toMatchObject({ r: 208, g: 2, b: 27, a: 1 });
  expect(hexToRgba('#abc')).toMatchObject({ r: 170, g: 187, b: 204, a: 1 });
  expect(hexToRgba('#aabbcc')).toMatchObject({ r: 170, g: 187, b: 204, a: 1 });
  expect(hexToRgba('#282c34')).toMatchObject({ r: 40, g: 44, b: 52, a: 1 });
  expect(hexToRgba('#4780f17a')).toMatchObject({ r: 71, g: 128, b: 241, a: 0.47843137254901963 });
  expect(hexToRgba('#00000000')).toMatchObject({ r: 0, g: 0, b: 0, a: 0 });
});

it('Converts HEX to HSVA', () => {
  expect(hexToHsva('#aaaa00')).toMatchObject({ h: 60, s: 100, v: 66.66666666666666, a: 1 });
  expect(hexToHsva('#ffffff')).toMatchObject({ h: 0, s: 0, v: 100, a: 1 });
  expect(hexToHsva('#ffff00')).toMatchObject({ h: 60, s: 100, v: 100, a: 1 });
  expect(hexToHsva('#ff0000')).toMatchObject({ h: 0, s: 100, v: 100, a: 1 });
  expect(hexToHsva('#000000')).toMatchObject({ h: 0, s: 0, v: 0, a: 1 });
  expect(hexToHsva('#c62182')).toMatchObject({ h: 324.72727272727275, s: 83.33333333333334, v: 77.64705882352942, a: 1 });
});

it('Converts HEX to XY', () => {
  expect(hexToXY('#ffffff')).toMatchObject({ x: 0.9505, y: 1, bri: 1.089 });
  expect(hexToXY('#000000')).toMatchObject({ x: 0.0, y: 0.0, bri: 0 });
  expect(hexToXY('#4780f1')).toMatchObject({ x: 0.26194888875915034, y: 0.23128809648982562, bri: 0.863027753196167 });
});

it('Converts shorthand HEX to HSVA', () => {
  expect(hexToHsva('#FFF')).toMatchObject({ h: 0, s: 0, v: 100, a: 1 });
  expect(hexToHsva('#FF0')).toMatchObject({ h: 60, s: 100, v: 100, a: 1 });
  expect(hexToHsva('#F00')).toMatchObject({ h: 0, s: 100, v: 100, a: 1 });
  expect(hexToHsva('#ABC')).toMatchObject({ h: 210, s: 16.666666666666664, v: 80, a: 1 });
  // #aaaa is #RGBA shorthand (#aaaaaaaa), not the 6-digit yellow #aaaa00.
  expect(hexToHsva('#aaaa')).toMatchObject({ h: 0, s: 0, v: (0xaa / 255) * 100, a: 0xaa / 255 });
});

it('Converts HSVA to HEX', () => {
  expect(hsvaToHex({ h: 0, s: 0, v: 30.19607843137255, a: 0.4875 })).toBe('#4d4d4d');
  expect(hsvaToHex({ h: 0, s: 0, v: 100, a: 1 })).toBe('#ffffff');
  expect(hsvaToHex({ h: 60, s: 100, v: 100, a: 1 })).toBe('#ffff00');
  expect(hsvaToHex({ h: 0, s: 100, v: 100, a: 1 })).toBe('#ff0000');
  expect(hsvaToHex({ h: 0, s: 0, v: 0, a: 1 })).toBe('#000000');
  expect(hsvaToHex({ h: 284, s: 93, v: 73, a: 1 })).toBe('#8c0dba');
});

it('Converts HSVA to HEXA', () => {
  expect(hsvaToHexa({ h: 0, s: 0, v: 30, a: 0.4875 })).toBe('#4d4d4d7c');
  expect(hsvaToHexa({ h: 0, s: 0, v: 100, a: 1 })).toBe('#ffffffff');
  expect(hsvaToHexa({ h: 60, s: 100, v: 100, a: 1 })).toBe('#ffff00ff');
  expect(hsvaToHexa({ h: 0, s: 100, v: 100, a: 1 })).toBe('#ff0000ff');
  expect(hsvaToHexa({ h: 0, s: 0, v: 0, a: 1 })).toBe('#000000ff');
  expect(hsvaToHexa({ h: 284, s: 93, v: 73, a: 1 })).toBe('#8c0dbaff');
});

it('Converts HSVA to HSLA', () => {
  let test = (input: HsvaColor, output: HslaColor) => expect(hsvaToHsla(input)).toMatchObject(output);
  test({ h: 0, s: 0, v: 100, a: 1 }, { h: 0, s: 0, l: 100, a: 1 });
  test({ h: 60, s: 100, v: 100, a: 1 }, { h: 60, s: 100, l: 50, a: 1 });
  test({ h: 0, s: 100, v: 100, a: 1 }, { h: 0, s: 100, l: 50, a: 1 });
  test({ h: 0, s: 0, v: 0, a: 1 }, { h: 0, s: 0, l: 0, a: 1 });
  test({ h: 200, s: 40, v: 40, a: 0.499 }, { h: 200, s: 25, l: 32, a: 0.499 });
});

it('Converts HSLA to HSVA', () => {
  let test = (input: HslaColor, output: HsvaColor) => expect(hslaToHsva(input)).toMatchObject(output);

  test({ h: 0, s: 0, l: 100, a: 1 }, { h: 0, s: 0, v: 100, a: 1 });
  test({ h: 60, s: 100, l: 50, a: 1 }, { h: 60, s: 100, v: 100, a: 1 });
  test({ h: 0, s: 100, l: 50, a: 1 }, { h: 0, s: 100, v: 100, a: 1 });
  test({ h: 0, s: 0, l: 0, a: 1 }, { h: 0, s: 0, v: 0, a: 1 });
  test({ h: 200, s: 25, l: 32, a: 1 }, { h: 200, s: 40, v: 40, a: 1 });
});

it('Converts HSVA to HSL string', () => {
  expect(hsvaToHslString({ h: 200, s: 40, v: 40, a: 1 })).toBe('hsl(200, 25%, 32%)');
  expect(hsvaToHslString({ h: 0, s: 0, v: 0, a: 1 })).toBe('hsl(0, 0%, 0%)');
});

it('Converts HSL string to HSVA', () => {
  expect(hslStringToHsva('hsl(0, 0%, 100%)')).toMatchObject({
    h: 0,
    s: 0,
    v: 100,
    a: 1,
  });
  expect(hslStringToHsva('hsl(0,0,100)')).toMatchObject({
    h: 0,
    s: 0,
    v: 100,
    a: 1,
  });
  expect(hslStringToHsva('hsl(60, 100%, 50%)')).toMatchObject({
    h: 60,
    s: 100,
    v: 100,
    a: 1,
  });
  expect(hslStringToHsva('hsl(0, 100%, 50%)')).toMatchObject({
    h: 0,
    s: 100,
    v: 100,
    a: 1,
  });
});

it('Converts HSLA string to HSVA', () => {
  let test = (input: string, output: HsvaColor) => expect(hslaStringToHsva(input)).toMatchObject(output);

  test('hsla(0deg, 0%, 0%, 0.5)', { h: 0, s: 0, v: 0, a: 0.5 });
  test('hsla(200, 25%, 32%, 1)', { h: 200, s: 40, v: 40, a: 1 });
  test('hsla(.5turn 25% 32% / 50%)', { h: 180, s: 40, v: 40, a: 0.5 });
  test('', { h: 0, s: 0, v: 0, a: 1 });
});

it('Converts HSVA to RGBA', () => {
  let test = (input: HsvaColor, output: RgbaColor) => expect(hsvaToRgba(input)).toMatchObject(output);

  test({ h: 0, s: 0, v: 100, a: 1 }, { r: 255, g: 255, b: 255, a: 1 });
  test({ h: 128, s: 0, v: 100, a: 1 }, { r: 255, g: 255, b: 255, a: 1 });
  test({ h: 0, s: 100, v: 100, a: 0.567 }, { r: 255, g: 0, b: 0, a: 0.567 });
  // CSS <angle>: -30deg is the same hue as 330deg.
  test({ h: -30, s: 100, v: 100, a: 1 }, { r: 255, g: 0, b: 128, a: 1 });
  test({ h: 330, s: 100, v: 100, a: 1 }, { r: 255, g: 0, b: 128, a: 1 });
  test({ h: -90, s: 100, v: 100, a: 0.5 }, { r: 128, g: 0, b: 255, a: 0.5 });
  test({ h: -390, s: 100, v: 100, a: 1 }, { r: 255, g: 0, b: 128, a: 1 });
  test({ h: -360, s: 100, v: 100, a: 1 }, { r: 255, g: 0, b: 0, a: 1 });
  test({ h: 390, s: 100, v: 100, a: 1 }, { r: 255, g: 128, b: 0, a: 1 });
});

it('Converts RGBA to HSVA', () => {
  expect(rgbaToHsva({ r: 255, g: 255, b: 255, a: 1 })).toMatchObject({
    h: 0,
    s: 0,
    v: 100,
    a: 1,
  });
  expect(rgbaToHsva({ r: 0, g: 255, b: 0, a: 1 })).toMatchObject({
    h: 120,
    s: 100,
    v: 100,
    a: 1,
  });
  expect(rgbaToHsva({ r: 255, g: 0, b: 0, a: 1 })).toMatchObject({
    h: 0,
    s: 100,
    v: 100,
    a: 1,
  });
});

it('Converts RGB string to HSVA', () => {
  expect(rgbStringToHsva('rgb(255, 255, 255)')).toMatchObject({
    h: 0,
    s: 0,
    v: 100,
    a: 1,
  });
  expect(rgbStringToHsva('rgb(0,0,0)')).toMatchObject({
    h: 0,
    s: 0,
    v: 0,
    a: 1,
  });
  expect(rgbStringToHsva('rgb(100% 100% 100%)')).toMatchObject({
    h: 0,
    s: 0,
    v: 100,
    a: 1,
  });
  expect(rgbStringToHsva('rgb(50% 45.9% 25%)')).toMatchObject({
    h: 50.160000000000004,
    s: 50,
    v: 50,
    a: 1,
  });
});

it('Converts HSVA to RGB string', () => {
  expect(hsvaToRgbString({ h: 0, s: 0, v: 100, a: 1 })).toBe('rgb(255, 255, 255)');
  expect(hsvaToRgbString({ h: 200, s: 40, v: 40, a: 1 })).toBe('rgb(61, 88, 102)');
});

it('Converts HSVA to RGBA string', () => {
  let test = (input: HsvaColor, output: string) => expect(hsvaToRgbaString(input)).toBe(output);
  test({ h: 200, s: 40, v: 40, a: 0.5 }, 'rgba(61, 88, 102, 0.5)');
  test({ h: -30, s: 100, v: 100, a: 1 }, 'rgba(255, 0, 128, 1)');
});

it('Converts negative HSL/HSV hues through to RGB', () => {
  const fromHsl = hslaStringToHsva('hsl(-30, 100%, 50%)');
  const fromHsv = hsvaStringToHsva('hsv(-30, 100%, 100%)');
  expect(fromHsl).toMatchObject({ h: -30, s: 100, v: 100, a: 1 });
  expect(fromHsv).toMatchObject({ h: -30, s: 100, v: 100, a: 1 });
  expect(hsvaToRgba(fromHsl)).toEqual({ r: 255, g: 0, b: 128, a: 1 });
  expect(hsvaToRgbaString(fromHsl)).toBe('rgba(255, 0, 128, 1)');
  expect(hsvaToHex(fromHsl)).toBe('#ff0080');
  expect(hsvaToRgba(fromHsv)).toEqual({ r: 255, g: 0, b: 128, a: 1 });
  expect(color(fromHsl).hex).toEqual('#ff0080');
  expect(color(fromHsl).rgba).toEqual({ r: 255, g: 0, b: 128, a: 1 });
});

it('Converts RGBA string to HSVA', () => {
  let test = (input: string, output: HsvaColor) => expect(rgbaStringToHsva(input)).toMatchObject(output);
  test('rgba(61, 88, 102, 0.5)', { h: 200.48780487804876, s: 40.19607843137255, v: 40, a: 0.5 });
  test('rgba(23.9% 34.5% 40% / 99%)', { h: 200.49689440993788, s: 40.25, v: 40, a: 0.99 });
  test('', { h: 0, s: 0, v: 0, a: 1 });
});

it('Converts HSVA to HSVA string', () => {
  expect(hsvaToHsvaString({ h: 0, s: 0, v: 100, a: 1 })).toBe('hsva(0, 0%, 100%, 1)');
  expect(hsvaToHsvaString({ h: 200, s: 40, v: 40, a: 0 })).toBe('hsva(200, 40%, 40%, 0)');
  expect(hsvaToHsvaString({ h: 3.33, s: 5.55, v: 6.66, a: 0.567 })).toBe('hsva(3.33, 5.55%, 6.66%, 0.567)');
});

it('Converts HSVA to HSV string', () => {
  expect(hsvaToHsvString({ h: 0, s: 0, v: 100, a: 1 })).toBe('hsv(0, 0%, 100%)');
  expect(hsvaToHsvString({ h: 200, s: 40, v: 40, a: 1 })).toBe('hsv(200, 40%, 40%)');
});

it('Converts HSVA string to Hsva', () => {
  expect(hsvaStringToHsva('hsv(0, 0%, 100%)')).toMatchObject({ a: 1, h: 0, s: 0, v: 100 });
  expect(hsvaStringToHsva('')).toMatchObject({ a: 1, h: 0, s: 0, v: 0 });
});

it('Converts HSV string to HSVA', () => {
  expect(hsvStringToHsva('hsv(0, 11%, 0%)')).toMatchObject({
    h: 0,
    s: 11,
    v: 0,
    a: 1,
  });
  expect(hsvStringToHsva('hsv(90deg 20% 10%)')).toMatchObject({
    h: 90,
    s: 20,
    v: 10,
    a: 1,
  });
  expect(hsvStringToHsva('hsv(100grad 20% 10%)')).toMatchObject({
    h: 90,
    s: 20,
    v: 10,
    a: 1,
  });
  expect(hsvStringToHsva('hsv(0.25turn 20% 10%)')).toMatchObject({
    h: 90,
    s: 20,
    v: 10,
    a: 1,
  });
  expect(hsvStringToHsva('hsv(1.5708rad 20% 10%)')).toMatchObject({
    h: 90.00021045914971,
    s: 20,
    v: 10,
    a: 1,
  });
  expect(hsvStringToHsva('hsv(0.25Turn 20% 10%)')).toMatchObject({ h: 90, s: 20, v: 10, a: 1 });
  expect(rgbStringToHsva('rgb(+255, 0, 0)')).toMatchObject({ h: 0, s: 100, v: 100, a: 1 });
});

it('Converts HSVA string to HSVA', () => {
  expect(hsvaStringToHsva('hsva(0, 11%, 0, 0.5)')).toMatchObject({
    h: 0,
    s: 11,
    v: 0,
    a: 0.5,
  });
  expect(hsvStringToHsva('hsv(5deg 9% 7% / 40%)')).toMatchObject({
    h: 5,
    s: 9,
    v: 7,
    a: 0.4,
  });
});

it('Rounds HSVA', () => {
  let test = (input: HsvaColor, output: HsvaColor) => expect(input).toMatchObject(output);

  test({ h: 1, s: 1, v: 1, a: 1 }, { h: 1, s: 1, v: 1, a: 1 });
  test({ h: 3.3333, s: 4.4444, v: 5.5555, a: 0.6789 }, { h: 3.3333, s: 4.4444, v: 5.5555, a: 0.6789 });
});

it('Trims alpha-channel', () => {
  expect(rgbaToRgb({ r: 0, g: 0, b: 0, a: 1 })).toMatchObject({
    r: 0,
    g: 0,
    b: 0,
  });
  expect(hslaToHsl({ h: 0, s: 0, l: 0, a: 1 })).toMatchObject({
    h: 0,
    s: 0,
    l: 0,
  });
  expect(hsvaToHsv({ h: 0, s: 0, v: 0, a: 1 })).toMatchObject({
    h: 0,
    s: 0,
    v: 0,
  });
});

it('Compares two HEX colors', () => {
  expect(equalHex('#8c0dba', '#8c0dba')).toBe(true);
  expect(equalHex('#FFFFFF', '#ffffff')).toBe(true);
  expect(equalHex('#ABC', '#aabbcc')).toBe(true);
  expect(equalHex('#abcdef', '#fedcbd')).toBe(false);
});

it('Compares two object colors', () => {
  expect(equalColorObjects({ h: 0, s: 0, v: 5, a: 0.5 }, { h: 0, s: 0, v: 5, a: 0.5 })).toBe(true);
  expect(equalColorObjects({ h: 100, s: 50, v: 50 }, { h: 100, s: 50, v: 50 })).toBe(true);
  expect(equalColorObjects({ h: 50, s: 0, v: 0 }, { h: 100, s: 0, v: 0 })).toBe(false);
  expect(equalColorObjects({ h: 1, s: 2, v: 3 }, { h: 4, s: 5, v: 6, a: 0 })).toBe(false);
  const hsv = { h: 1, s: 2, v: 3 };
  expect(equalColorObjects(hsv, hsv)).toBe(true);
});

it('Compares two string colors', () => {
  expect(equalColorString('rgb(0,0,0)', 'rgb(0, 0, 0)')).toBe(true);
  expect(equalColorString(' hsl(60, 100%, 50%) ', 'hsl(60,100%,50%)')).toBe(true);
  expect(equalColorString('rgb(0, 0, 0)', 'rgb(1, 1, 1)')).toBe(false);
});

it('Converts HSVA to HSLA string', () => {
  expect(hsvaToHslaString({ h: 200, s: 40, v: 40, a: 0.5 })).toBe('hsla(200, 25%, 32%, 0.5)');
  expect(hsvaToHslaString({ h: 0, s: 0, v: 0, a: 0 })).toBe('hsla(0, 0%, 0%, 0)');
});

it('Validates HEX colors', () => {
  expect(validHex('#4780f145')).toBe(true);
  expect(validHex('4780f145')).toBe(true);
  // valid strings
  expect(validHex('#8c0dba')).toBe(true);
  expect(validHex('aabbcc')).toBe(true);
  expect(validHex('#f008')).toBe(true);
  expect(validHex('f008')).toBe(true);
  expect(validHex('#ABC')).toBe(true);
  expect(validHex('123')).toBe(true);
  // out of [0-F] range
  expect(validHex('#eeffhh')).toBe(false);
  // wrong length
  expect(validHex('#12')).toBe(false);
  expect(validHex('#12345')).toBe(false);
  expect(validHex('#aabbccd')).toBe(false);
  expect(validHex('aabbccd')).toBe(false);
  // empty
  expect(validHex('')).toBe(false);
  // @ts-ignore
  expect(validHex(null)).toBe(false);
  // @ts-ignore
  expect(validHex()).toBe(false);
});

it('Converts XY to RGB', () => {
  expect(xyToRgb({ x: 0.9505, y: 1, bri: 1.089 })).toMatchObject({ r: 255, g: 255, b: 255 });
  expect(xyToRgb({ x: 0.0, y: 0.0, bri: 0 })).toMatchObject({ r: 0, g: 0, b: 0 });
  expect(xyToRgb({ x: 0.26194888875915034, y: 0.23128809648982562, bri: 0.863027753196167 })).toMatchObject({
    r: 71,
    g: 128,
    b: 241,
  });
});

it('Clamps an XY color outside of the RGB gamut', () => {
  expect(xyToRgb({ x: 0.1, y: 0.8, bri: 0.1 })).toEqual({ r: 0, g: 255, b: 0 });
  expect(xyToRgb({ x: 1, y: 0.2, bri: 0.1 })).toEqual({ r: 255, g: 0, b: 97 });
  expect(xyToHex({ x: 0.1, y: 0.8, bri: 0.1 })).toBe('#00ff00');
  expect(xyToHex({ x: 0, y: 0, bri: 1 })).toMatch(/^#[0-9a-f]{6}$/);
});

it('Converts XY to HEX', () => {
  expect(xyToHex({ x: 0.9505, y: 1, bri: 1.089 })).toBe('#ffffff');
  expect(xyToHex({ x: 0.0, y: 0.0, bri: 0 })).toBe('#000000');
  expect(xyToHex({ x: 0.26194888875915034, y: 0.23128809648982562, bri: 0.863027753196167 })).toBe('#4780f1');
});

it('Converts color => hexToRgba expands the 4-digit #RGBA shorthand', () => {
  expect(hexToRgba('#f008')).toEqual({ r: 255, g: 0, b: 0, a: 0x88 / 255 });
  expect(hexToRgba('f008')).toEqual({ r: 255, g: 0, b: 0, a: 0x88 / 255 });
  expect(hexToRgba('#fff')).toEqual({ r: 255, g: 255, b: 255, a: 1 });
});

it('Clamps values that are out of range in HEX and HEXA', () => {
  expect(rgbToHex({ r: 300, g: 0, b: 0 })).toBe('#ff0000');
  expect(rgbToHex({ r: 0, g: 256, b: -1 })).toBe('#00ff00');
  expect(hsvaToHex(rgbaStringToHsva('rgb(300, 0, 0)'))).toBe('#ff0000');
  expect(rgbaToHexa({ r: 255, g: 0, b: 0, a: 1.5 })).toBe('#ff0000ff');
  expect(rgbaToHexa({ r: 255, g: 0, b: 0, a: -1 })).toBe('#ff000000');
  expect(hsvaToHexa(rgbaStringToHsva('rgba(255, 0, 0, 150%)'))).toBe('#ff0000ff');
});

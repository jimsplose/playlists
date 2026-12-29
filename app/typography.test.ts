// @vitest-environment jsdom

import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeAll, describe, expect, it } from 'vitest';

beforeAll(() => {
  const style = document.createElement('style');
  style.textContent = readFileSync(
    resolve(process.cwd(), 'app/globals.css'),
    'utf8',
  );
  document.head.append(style);
});

function fontFamilyFor(className?: string) {
  const element = document.createElement('span');
  if (className) element.className = className;
  document.body.append(element);
  const fontFamily = getComputedStyle(element).fontFamily;
  element.remove();
  return fontFamily;
}

describe('site typography', () => {
  it('uses Kalam for body copy and supporting playlist text', () => {
    expect(fontFamilyFor()).toContain('Kalam');
    expect(fontFamilyFor('download-meta')).toContain('Kalam');
  });
});

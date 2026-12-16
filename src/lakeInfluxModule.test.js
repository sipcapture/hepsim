import { test, expect } from 'bun:test';
import { escapeTag, escapeFieldString } from './lakeInfluxModule.js';

test('escapes separators', () => expect(escapeTag('a b,c=d')).toBe('a\\ b\\,c\\=d'));
test('escapes backslash before separators', () => expect(escapeTag('x\\')).toBe('x\\\\'));
test('backslash+comma', () => expect(escapeTag('a\\,b')).toBe('a\\\\\\,b'));
test('no newline survives', () => expect(escapeTag('a\nb\r\nc')).not.toMatch(/[\r\n]/));
test('field string', () => expect(escapeFieldString('say "hi" \\')).toBe('say \\"hi\\" \\\\'));

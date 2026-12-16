import { test, expect } from 'bun:test';
import { escapeTag, escapeFieldString, formatSbcLogLine } from './lakeInfluxModule.js';

test('escapes separators', () => expect(escapeTag('a b,c=d')).toBe('a\\ b\\,c\\=d'));
test('escapes backslash before separators', () => expect(escapeTag('x\\')).toBe('x\\\\'));
test('backslash+comma', () => expect(escapeTag('a\\,b')).toBe('a\\\\\\,b'));
test('no newline survives', () => expect(escapeTag('a\nb\r\nc')).not.toMatch(/[\r\n]/));
test('field string', () => expect(escapeFieldString('say "hi" \\')).toBe('say \\"hi\\" \\\\'));
test('field string drops CR/LF', () => {
    const out = escapeFieldString('a"b\\c\r\nd');
    expect(out).not.toMatch(/[\r\n]/);
    expect(out).toBe('a\\"b\\\\c d');
});
test('log point stays one line', () => {
    const line = formatSbcLogLine({ callid: 'id\\', scenario: 's 1', event: 'start', message: 'x\ny "q"' }, '1000000');
    expect(line).not.toMatch(/[\r\n]/);
    expect(line).toContain('callid=id\\\\,');
    expect(line).toContain('message="x y \\"q\\"" 1000000');
    expect(line.split(' ').length).toBeGreaterThan(2);
});

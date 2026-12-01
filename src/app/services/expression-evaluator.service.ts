import { Injectable } from '@angular/core';
import type { AngleMode } from '../models/calculation.model';

type Token = { kind: 'number' | 'name' | 'operator' | 'left' | 'right'; value: string };

/** Bezpecny parser matematickych vyrazu. Nepouziva eval() ani Function(). */
@Injectable({ providedIn: 'root' })
export class ExpressionEvaluatorService {
  evaluate(source: string, angleMode: AngleMode): number {
    const tokens = this.tokenize(source.replaceAll('×', '*').replaceAll('÷', '/').replaceAll('−', '-'));
    let position = 0;
    const peek = () => tokens[position];
    const take = () => tokens[position++];
    const accept = (value: string) => {
      if (peek()?.value === value) { take(); return true; }
      return false;
    };
    const expect = (value: string) => {
      if (!accept(value)) throw new Error(`Očekáváno „${value}“`);
    };

    const expression = (): number => {
      let value = term();
      while (peek()?.value === '+' || peek()?.value === '-') {
        const op = take().value;
        const rhs = term();
        value = op === '+' ? value + rhs : value - rhs;
      }
      return value;
    };
    const term = (): number => {
      let value = unary();
      while (['*', '/', '%'].includes(peek()?.value ?? '')) {
        const op = take().value;
        const rhs = unary();
        if ((op === '/' || op === '%') && rhs === 0) throw new Error('Dělení nulou');
        value = op === '*' ? value * rhs : op === '/' ? value / rhs : value % rhs;
      }
      return value;
    };
    const unary = (): number => {
      if (accept('+')) return unary();
      if (accept('-')) return -unary();
      return power();
    };
    const power = (): number => {
      let value = postfix();
      if (accept('^')) value = Math.pow(value, unary());
      return value;
    };
    const postfix = (): number => {
      let value = primary();
      while (accept('!')) value = this.factorial(value);
      return value;
    };
    const primary = (): number => {
      const token = take();
      if (!token) throw new Error('Neúplný výraz');
      if (token.kind === 'number') return Number(token.value);
      if (token.kind === 'left') {
        const value = expression();
        expect(')');
        return value;
      }
      if (token.kind === 'name') {
        const name = token.value.toLowerCase();
        if (name === 'pi' || name === 'π') return Math.PI;
        if (name === 'e') return Math.E;
        if (name === 'ans') throw new Error('Ans zatím není dostupné');
        expect('(');
        const argument = expression();
        expect(')');
        return this.applyFunction(name, argument, angleMode);
      }
      throw new Error(`Neočekávaný symbol „${token.value}“`);
    };

    const result = expression();
    if (position < tokens.length) throw new Error(`Neočekávaný symbol „${peek().value}“`);
    if (!Number.isFinite(result)) throw new Error('Výsledek není konečné číslo');
    return Object.is(result, -0) ? 0 : result;
  }

  private tokenize(source: string): Token[] {
    const tokens: Token[] = [];
    let i = 0;
    while (i < source.length) {
      const rest = source.slice(i);
      const whitespace = /^\s+/.exec(rest);
      if (whitespace) { i += whitespace[0].length; continue; }
      const number = /^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?/i.exec(rest);
      if (number) { tokens.push({ kind: 'number', value: number[0] }); i += number[0].length; continue; }
      const name = /^[a-zπ]+/i.exec(rest);
      if (name) { tokens.push({ kind: 'name', value: name[0] }); i += name[0].length; continue; }
      const char = source[i];
      if ('+-*/%^!'.includes(char)) tokens.push({ kind: 'operator', value: char });
      else if (char === '(') tokens.push({ kind: 'left', value: char });
      else if (char === ')') tokens.push({ kind: 'right', value: char });
      else throw new Error(`Neplatný znak „${char}“`);
      i++;
    }
    if (!tokens.length) throw new Error('Zadejte matematický výraz');
    return tokens;
  }

  private applyFunction(name: string, x: number, mode: AngleMode): number {
    const toRad = (value: number) => mode === 'DEG' ? value * Math.PI / 180 : value;
    const fromRad = (value: number) => mode === 'DEG' ? value * 180 / Math.PI : value;
    const functions: Record<string, (v: number) => number> = {
      sin: (v) => Math.sin(toRad(v)), cos: (v) => Math.cos(toRad(v)), tan: (v) => Math.tan(toRad(v)),
      asin: (v) => fromRad(Math.asin(v)), acos: (v) => fromRad(Math.acos(v)), atan: (v) => fromRad(Math.atan(v)),
      sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh,
      sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs, ln: Math.log, log: Math.log10,
      log2: Math.log2, exp: Math.exp, floor: Math.floor, ceil: Math.ceil, round: Math.round,
    };
    const fn = functions[name];
    if (!fn) throw new Error(`Neznámá funkce „${name}“`);
    const result = fn(x);
    if (!Number.isFinite(result)) throw new Error('Funkce není definována pro tento argument');
    return result;
  }

  private factorial(value: number): number {
    if (!Number.isInteger(value) || value < 0 || value > 170) throw new Error('Faktoriál vyžaduje celé číslo 0–170');
    let result = 1;
    for (let i = 2; i <= value; i++) result *= i;
    return result;
  }
}

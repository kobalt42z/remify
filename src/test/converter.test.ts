import * as assert from 'assert';
import { PxToRemConverter } from '../utils/converter';

suite('PxToRemConverter Test Suite', () => {
    let converter: PxToRemConverter;

    setup(() => {
        converter = new PxToRemConverter(16, 3);
    });

    test('Basic px to rem conversion', () => {
        const result = converter.parseAndConvert('16px');
        assert.strictEqual(result?.remValue, '1rem');
        assert.strictEqual(result?.pixelValue, 16);
        assert.strictEqual(result?.remNumber, 1);
    });

    test('Decimal px values', () => {
        const result = converter.parseAndConvert('18px');
        assert.strictEqual(result?.remValue, '1.125rem');
        assert.strictEqual(result?.pixelValue, 18);
    });

    test('Zero px value', () => {
        const result = converter.parseAndConvert('0px');
        assert.strictEqual(result?.remValue, '0rem');
        assert.strictEqual(result?.pixelValue, 0);
    });

    test('Large px values', () => {
        const result = converter.parseAndConvert('320px');
        assert.strictEqual(result?.remValue, '20rem');
        assert.strictEqual(result?.pixelValue, 320);
    });

    test('Invalid input', () => {
        const result = converter.parseAndConvert('16em');
        assert.strictEqual(result, null);
    });

    test('Invalid input - no units', () => {
        const result = converter.parseAndConvert('16');
        assert.strictEqual(result, null);
    });

    test('Custom base size', () => {
        const customConverter = new PxToRemConverter(20, 2);
        const result = customConverter.parseAndConvert('40px');
        assert.strictEqual(result?.remValue, '2rem');
    });

    test('Custom precision', () => {
        const customConverter = new PxToRemConverter(16, 2);
        const result = customConverter.parseAndConvert('18px');
        assert.strictEqual(result?.remValue, '1.13rem');
    });

    test('Precision with trailing zeros', () => {
        const result = converter.parseAndConvert('32px');
        assert.strictEqual(result?.remValue, '2rem'); // Should remove .000
    });

    test('Contains px value detection', () => {
        assert.strictEqual(converter.containsPxValue('width: 16px;'), true);
        assert.strictEqual(converter.containsPxValue('width: 16em;'), false);
        assert.strictEqual(converter.containsPxValue('width: 100%;'), false);
    });

    test('Extract px values', () => {
        const values = converter.extractPxValues('margin: 16px 24px; padding: 8px;');
        assert.deepStrictEqual(values, ['16px', '24px', '8px']);
    });

    test('Update configuration', () => {
        converter.updateConfig(20, 2);
        const result = converter.parseAndConvert('40px');
        assert.strictEqual(result?.remValue, '2rem');
    });
});

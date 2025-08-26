/**
 * Utility functions for converting px values to rem
 */

export interface ConversionResult {
  originalValue: string;
  remValue: string;
  pixelValue: number;
  remNumber: number;
}

export class PxToRemConverter {
  private basePixelSize: number;
  private precision: number;

  constructor(basePixelSize: number = 16, precision: number = 3) {
    this.basePixelSize = basePixelSize;
    this.precision = precision;
  }

  /**
   * Convert a pixel value to rem
   */
  convertToRem(pixelValue: number): number {
    return pixelValue / this.basePixelSize;
  }

  /**
   * Format rem value with specified precision
   */
  formatRemValue(remValue: number): string {
    const formatted = remValue.toFixed(this.precision);
    // Remove trailing zeros
    return formatted.replace(/\.?0+$/, '');
  }

  /**
   * Parse and convert a px string to rem
   */
  parseAndConvert(pxString: string): ConversionResult | null {
    const match = pxString.match(/^(\d+(?:\.\d+)?)px$/i);
    
    if (!match) {
      return null;
    }

    const pixelValue = parseFloat(match[1]);
    const remNumber = this.convertToRem(pixelValue);
    const remValue = this.formatRemValue(remNumber);

    return {
      originalValue: pxString,
      remValue: `${remValue}rem`,
      pixelValue,
      remNumber
    };
  }

  /**
   * Check if a string contains px values
   */
  containsPxValue(text: string): boolean {
    return /\d+(?:\.\d+)?px/i.test(text);
  }

  /**
   * Extract all px values from a string
   */
  extractPxValues(text: string): string[] {
    const matches = text.match(/\d+(?:\.\d+)?px/gi);
    return matches || [];
  }

  /**
   * Update configuration
   */
  updateConfig(basePixelSize: number, precision: number): void {
    this.basePixelSize = basePixelSize;
    this.precision = precision;
  }
}

/**
 * Default converter instance
 */
export const defaultConverter = new PxToRemConverter();

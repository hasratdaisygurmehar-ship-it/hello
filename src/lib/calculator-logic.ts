export type Operator = '+' | '-' | '*' | '/' | null;

export function calculate(prev: number, current: number, operator: Operator): number {
  switch (operator) {
    case '+':
      return prev + current;
    case '-':
      return prev - current;
    case '*':
      return prev * current;
    case '/':
      return current !== 0 ? prev / current : 0;
    default:
      return current;
  }
}

export function formatValue(value: string | number): string {
  if (value === 'Error') return value;
  const num = typeof value === 'string' ? parseFloat(value) : value;
  if (isNaN(num)) return '0';
  
  // Handle long decimals
  if (num.toString().includes('.') && num.toString().split('.')[1].length > 8) {
    return num.toFixed(8).replace(/\.?0+$/, '');
  }
  
  // Format with locale for thousands separators but allow scientific if too large
  if (Math.abs(num) > 1e12 || (Math.abs(num) < 1e-7 && num !== 0)) {
    return num.toExponential(5);
  }
  
  return num.toLocaleString('en-US', { maximumFractionDigits: 10 });
}

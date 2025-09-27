export const stylingUtils = {
  // Get available font weights
  getAvailableFontWeights: () => {
    return [
      { value: 'normal', label: 'Normal' },
      { value: 'bold', label: 'Bold' },
      { value: 'lighter', label: 'Lighter' },
      { value: 'bolder', label: 'Bolder' },
      { value: '100', label: '100' },
      { value: '200', label: '200' },
      { value: '300', label: '300' },
      { value: '400', label: '400' },
      { value: '500', label: '500' },
      { value: '600', label: '600' },
      { value: '700', label: '700' },
      { value: '800', label: '800' },
      { value: '900', label: '900' }
    ];
  },

  // Get font size options for dropdown (optional)
  getFontSizeOptions: () => {
    return [
      { value: 8, label: '8px - Very Small' },
      { value: 10, label: '10px - Small' },
      { value: 12, label: '12px - Small' },
      { value: 14, label: '14px - Small' },
      { value: 16, label: '16px - Normal' },
      { value: 18, label: '18px - Medium' },
      { value: 20, label: '20px - Medium' },
      { value: 24, label: '24px - Large' },
      { value: 28, label: '28px - Large' },
      { value: 32, label: '32px - Extra Large' },
      { value: 36, label: '36px - Extra Large' },
      { value: 48, label: '48px - Huge' },
      { value: 60, label: '60px - Huge' },
      { value: 72, label: '72px - Maximum' }
    ];
  }
};

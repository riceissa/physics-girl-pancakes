// Type definitions for unit conversions
interface UnitConversion {
  from: string;
  to: string;
  factor: number;
}

interface UnitCategory {
  name: string;
  units: string[];
}

// Define unit categories
const unitCategories: UnitCategory[] = [
  {
    name: 'volume',
    units: ['tsp', 'tbsp', 'fl oz', 'cup', 'pint', 'quart', 'gallon', 'ml', 'l']
  },
  {
    name: 'weight',
    units: ['oz', 'lb', 'g', 'kg']
  },
  {
    name: 'length',
    units: ['in', 'ft', 'yd', 'mm', 'cm', 'm']
  }
];

// Define conversion factors
const conversionFactors: UnitConversion[] = [
  // Volume conversions
  { from: 'tsp', to: 'tbsp', factor: 1/3 },
  { from: 'tsp', to: 'fl oz', factor: 1/6 },
  { from: 'tsp', to: 'cup', factor: 1/48 },
  { from: 'tsp', to: 'ml', factor: 4.93 },

  { from: 'tbsp', to: 'tsp', factor: 3 },
  { from: 'tbsp', to: 'fl oz', factor: 0.5 },
  { from: 'tbsp', to: 'cup', factor: 1/16 },
  { from: 'tbsp', to: 'ml', factor: 14.79 },

  { from: 'fl oz', to: 'tsp', factor: 6 },
  { from: 'fl oz', to: 'tbsp', factor: 2 },
  { from: 'fl oz', to: 'cup', factor: 1/8 },
  { from: 'fl oz', to: 'ml', factor: 29.57 },

  { from: 'cup', to: 'tsp', factor: 48 },
  { from: 'cup', to: 'tbsp', factor: 16 },
  { from: 'cup', to: 'fl oz', factor: 8 },
  { from: 'cup', to: 'pint', factor: 0.5 },
  { from: 'cup', to: 'ml', factor: 236.59 },

  { from: 'pint', to: 'cup', factor: 2 },
  { from: 'pint', to: 'quart', factor: 0.5 },
  { from: 'pint', to: 'ml', factor: 473.18 },

  { from: 'quart', to: 'pint', factor: 2 },
  { from: 'quart', to: 'gallon', factor: 0.25 },
  { from: 'quart', to: 'l', factor: 0.95 },

  { from: 'gallon', to: 'quart', factor: 4 },
  { from: 'gallon', to: 'l', factor: 3.79 },

  { from: 'ml', to: 'tsp', factor: 0.2 },
  { from: 'ml', to: 'tbsp', factor: 0.07 },
  { from: 'ml', to: 'fl oz', factor: 0.03 },
  { from: 'ml', to: 'cup', factor: 0.004 },
  { from: 'ml', to: 'l', factor: 0.001 },

  { from: 'l', to: 'ml', factor: 1000 },
  { from: 'l', to: 'cup', factor: 4.23 },
  { from: 'l', to: 'pint', factor: 2.11 },
  { from: 'l', to: 'quart', factor: 1.06 },
  { from: 'l', to: 'gallon', factor: 0.26 },

  // Weight conversions
  { from: 'oz', to: 'lb', factor: 0.0625 },
  { from: 'oz', to: 'g', factor: 28.35 },

  { from: 'lb', to: 'oz', factor: 16 },
  { from: 'lb', to: 'kg', factor: 0.45 },

  { from: 'g', to: 'oz', factor: 0.035 },
  { from: 'g', to: 'kg', factor: 0.001 },

  { from: 'kg', to: 'g', factor: 1000 },
  { from: 'kg', to: 'lb', factor: 2.20 },

  // Length conversions
  { from: 'in', to: 'ft', factor: 1/12 },
  { from: 'in', to: 'cm', factor: 2.54 },

  { from: 'ft', to: 'in', factor: 12 },
  { from: 'ft', to: 'yd', factor: 1/3 },
  { from: 'ft', to: 'm', factor: 0.3 },

  { from: 'yd', to: 'ft', factor: 3 },
  { from: 'yd', to: 'm', factor: 0.91 },

  { from: 'mm', to: 'cm', factor: 0.1 },
  { from: 'mm', to: 'in', factor: 0.039 },

  { from: 'cm', to: 'mm', factor: 10 },
  { from: 'cm', to: 'in', factor: 0.39 },
  { from: 'cm', to: 'm', factor: 0.01 },

  { from: 'm', to: 'cm', factor: 100 },
  { from: 'm', to: 'ft', factor: 3.28 },
  { from: 'm', to: 'yd', factor: 1.09 }
];

// Function to get unit category
function getUnitCategory(unit: string): string | null {
  for (const category of unitCategories) {
    if (category.units.includes(unit)) {
      return category.name;
    }
  }
  return null;
}

// Function to convert a value from one unit to another
function convertValue(value: number, fromUnit: string, toUnit: string): number | null {
  const conversion = conversionFactors.find(c => c.from === fromUnit && c.to === toUnit);

  if (conversion) {
    return value * conversion.factor;
  }

  // Try to find a chain of conversions
  const fromCategory = getUnitCategory(fromUnit);
  const toCategory = getUnitCategory(toUnit);

  if (fromCategory && fromCategory === toCategory) {
    // Try to convert to a common unit and then to the target unit
    for (const commonUnit of unitCategories.find(c => c.name === fromCategory)!.units) {
      if (commonUnit !== fromUnit && commonUnit !== toUnit) {
        const step1 = conversionFactors.find(c => c.from === fromUnit && c.to === commonUnit);
        const step2 = conversionFactors.find(c => c.from === commonUnit && c.to === toUnit);

        if (step1 && step2) {
          return value * step1.factor * step2.factor;
        }
      }
    }
  }

  return null;
}

// Create the popup styling
const style = document.createElement('style');
style.textContent = `
  .unit-popup {
    position: absolute;
    background: white;
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 8px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    max-width: 300px;
    font-size: 14px;
  }

  .unit-popup-title {
    font-weight: bold;
    margin-bottom: 6px;
  }

  .unit-conversion-list {
    list-style-type: none;
    padding: 0;
    margin: 0;
  }

  .unit-conversion-item {
    margin: 4px 0;
  }

  .amount-span {
    border-bottom: 1px dashed #999;
    cursor: pointer;
  }
`;
document.head.appendChild(style);

// Function to initialize the popups
function initUnitPopups() {
  const amountSpans = document.querySelectorAll<HTMLElement>('span.amount');

  amountSpans.forEach(span => {
    // Mark the spans to show they are interactive
    span.classList.add('amount-span');

    span.addEventListener('mouseenter', event => {
      const valueElement = span.querySelector<HTMLElement>('.value');
      const unitsElement = span.querySelector<HTMLElement>('.units');

      if (valueElement && unitsElement) {
        const value = parseFloat(valueElement.textContent || '0');
        const unit = unitsElement.textContent?.trim() || '';

        const unitCategory = getUnitCategory(unit);

        if (unitCategory) {
          // Create popup element
          const popup = document.createElement('div');
          popup.className = 'unit-popup';

          // Position the popup
          const rect = span.getBoundingClientRect();
          popup.style.left = `${rect.left}px`;
          popup.style.top = `${rect.bottom + window.scrollY + 5}px`;

          // Add title
          const title = document.createElement('div');
          title.className = 'unit-popup-title';
          title.textContent = `Conversion for ${value} ${unit}:`;
          popup.appendChild(title);

          // Create conversion list
          const list = document.createElement('ul');
          list.className = 'unit-conversion-list';

          // Get all units from the same category
          const categoryUnits = unitCategories.find(c => c.name === unitCategory)?.units || [];

          let hasConversions = false;

          // Add conversions to the list
          for (const toUnit of categoryUnits) {
            if (toUnit !== unit) {
              const convertedValue = convertValue(value, unit, toUnit);

              if (convertedValue !== null) {
                const listItem = document.createElement('li');
                listItem.className = 'unit-conversion-item';

                // Format the number with a reasonable precision
                const formattedValue = convertedValue < 0.1 ?
                  convertedValue.toFixed(3) :
                  convertedValue < 1 ?
                    convertedValue.toFixed(2) :
                    convertedValue < 10 ?
                      convertedValue.toFixed(1) :
                      convertedValue.toFixed(0);

                listItem.textContent = `${formattedValue} ${toUnit}`;
                list.appendChild(listItem);
                hasConversions = true;
              }
            }
          }

          if (hasConversions) {
            popup.appendChild(list);
            document.body.appendChild(popup);

            // Store reference to popup in the span's dataset
            span.dataset.popup = 'active';
          }
        }
      }
    });

    span.addEventListener('mouseleave', () => {
      // Remove the popup when mouse leaves
      if (span.dataset.popup === 'active') {
        const popup = document.querySelector('.unit-popup');
        if (popup) {
          popup.remove();
        }
        span.dataset.popup = '';
      }
    });
  });
}

// Run the initialization when the DOM is loaded
document.addEventListener('DOMContentLoaded', initUnitPopups);

// For dynamic content, you might want to call initUnitPopups() after updating the DOM
// Example usage:
// After loading new recipe content: initUnitPopups();

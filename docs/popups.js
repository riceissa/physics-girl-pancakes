// Define unit categories
var unitCategories = [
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
var conversionFactors = [
    // Volume conversions
    { from: 'tsp', to: 'tbsp', factor: 1 / 3 },
    { from: 'tsp', to: 'fl oz', factor: 1 / 6 },
    { from: 'tsp', to: 'cup', factor: 1 / 48 },
    { from: 'tsp', to: 'ml', factor: 4.93 },
    { from: 'tbsp', to: 'tsp', factor: 3 },
    { from: 'tbsp', to: 'fl oz', factor: 0.5 },
    { from: 'tbsp', to: 'cup', factor: 1 / 16 },
    { from: 'tbsp', to: 'ml', factor: 14.79 },
    { from: 'fl oz', to: 'tsp', factor: 6 },
    { from: 'fl oz', to: 'tbsp', factor: 2 },
    { from: 'fl oz', to: 'cup', factor: 1 / 8 },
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
    { from: 'in', to: 'ft', factor: 1 / 12 },
    { from: 'in', to: 'cm', factor: 2.54 },
    { from: 'ft', to: 'in', factor: 12 },
    { from: 'ft', to: 'yd', factor: 1 / 3 },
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
function getUnitCategory(unit) {
    for (var _i = 0, unitCategories_1 = unitCategories; _i < unitCategories_1.length; _i++) {
        var category = unitCategories_1[_i];
        if (category.units.includes(unit)) {
            return category.name;
        }
    }
    return null;
}
// Function to convert a value from one unit to another
function convertValue(value, fromUnit, toUnit) {
    var conversion = conversionFactors.find(function (c) { return c.from === fromUnit && c.to === toUnit; });
    if (conversion) {
        return value * conversion.factor;
    }
    // Try to find a chain of conversions
    var fromCategory = getUnitCategory(fromUnit);
    var toCategory = getUnitCategory(toUnit);
    if (fromCategory && fromCategory === toCategory) {
        var _loop_1 = function (commonUnit) {
            if (commonUnit !== fromUnit && commonUnit !== toUnit) {
                var step1 = conversionFactors.find(function (c) { return c.from === fromUnit && c.to === commonUnit; });
                var step2 = conversionFactors.find(function (c) { return c.from === commonUnit && c.to === toUnit; });
                if (step1 && step2) {
                    return { value: value * step1.factor * step2.factor };
                }
            }
        };
        // Try to convert to a common unit and then to the target unit
        for (var _i = 0, _a = unitCategories.find(function (c) { return c.name === fromCategory; }).units; _i < _a.length; _i++) {
            var commonUnit = _a[_i];
            var state_1 = _loop_1(commonUnit);
            if (typeof state_1 === "object")
                return state_1.value;
        }
    }
    return null;
}
// Create the popup styling
var style = document.createElement('style');
style.textContent = "\n  .unit-popup {\n    position: absolute;\n    background: white;\n    border: 1px solid #ccc;\n    border-radius: 4px;\n    padding: 8px;\n    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);\n    z-index: 1000;\n    max-width: 300px;\n    font-size: 14px;\n  }\n\n  .unit-popup-title {\n    font-weight: bold;\n    margin-bottom: 6px;\n  }\n\n  .unit-conversion-list {\n    list-style-type: none;\n    padding: 0;\n    margin: 0;\n  }\n\n  .unit-conversion-item {\n    margin: 4px 0;\n  }\n\n  .amount-span {\n    border-bottom: 1px dashed #999;\n    cursor: pointer;\n  }\n";
document.head.appendChild(style);
// Function to initialize the popups
function initUnitPopups() {
    var amountSpans = document.querySelectorAll('span.amount');
    amountSpans.forEach(function (span) {
        // Mark the spans to show they are interactive
        span.classList.add('amount-span');
        span.addEventListener('mouseenter', function (event) {
            var _a, _b;
            var valueElement = span.querySelector('.value');
            var unitsElement = span.querySelector('.units');
            if (valueElement && unitsElement) {
                var value = parseFloat(valueElement.textContent || '0');
                var unit = ((_a = unitsElement.textContent) === null || _a === void 0 ? void 0 : _a.trim()) || '';
                var unitCategory_1 = getUnitCategory(unit);
                if (unitCategory_1) {
                    // Create popup element
                    var popup = document.createElement('div');
                    popup.className = 'unit-popup';
                    // Position the popup
                    var rect = span.getBoundingClientRect();
                    popup.style.left = "".concat(rect.left, "px");
                    popup.style.top = "".concat(rect.bottom + window.scrollY + 5, "px");
                    // Add title
                    var title = document.createElement('div');
                    title.className = 'unit-popup-title';
                    title.textContent = "Conversion for ".concat(value, " ").concat(unit, ":");
                    popup.appendChild(title);
                    // Create conversion list
                    var list = document.createElement('ul');
                    list.className = 'unit-conversion-list';
                    // Get all units from the same category
                    var categoryUnits = ((_b = unitCategories.find(function (c) { return c.name === unitCategory_1; })) === null || _b === void 0 ? void 0 : _b.units) || [];
                    var hasConversions = false;
                    // Add conversions to the list
                    for (var _i = 0, categoryUnits_1 = categoryUnits; _i < categoryUnits_1.length; _i++) {
                        var toUnit = categoryUnits_1[_i];
                        if (toUnit !== unit) {
                            var convertedValue = convertValue(value, unit, toUnit);
                            if (convertedValue !== null) {
                                var listItem = document.createElement('li');
                                listItem.className = 'unit-conversion-item';
                                // Format the number with a reasonable precision
                                var formattedValue = convertedValue < 0.1 ?
                                    convertedValue.toFixed(3) :
                                    convertedValue < 1 ?
                                        convertedValue.toFixed(2) :
                                        convertedValue < 10 ?
                                            convertedValue.toFixed(1) :
                                            convertedValue.toFixed(0);
                                listItem.textContent = "".concat(formattedValue, " ").concat(toUnit);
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
        span.addEventListener('mouseleave', function () {
            // Remove the popup when mouse leaves
            if (span.dataset.popup === 'active') {
                var popup = document.querySelector('.unit-popup');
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

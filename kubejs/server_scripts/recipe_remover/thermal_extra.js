/**
 * Recipe Remover for Thermal, Thermal Extra
 */
ServerEvents.recipes(event => {
  // Remove ALL Thermal Extra recipes
  const thermalExtraRemovingCont = Ingredient.of(/thermal_extra:abyssal(?:_.+?)?/).itemIds;

  thermalExtraRemovingCont.forEach(item => {
    if (/thermal_extra:abyssal_glass/.test(item)) return;
    event.remove({ output: item });
  });

  event.remove({ type: 'thermal:press', input: 'thermal:press_coin_die' });
});

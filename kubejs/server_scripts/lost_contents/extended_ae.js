/**
 * Extended AE2 recipes for Infinity Cells
 */
ServerEvents.recipes(event => {
  const {
    assembly_line: AssemblyLine
  } = event.recipes.gtceu;
  const { VA, LuV } = GTValues;

  const InfinityCellContents = [
    ['ae2:f', 'minecraft:water'],
    ['ae2:f', 'minecraft:lava'],
    ['ae2:f', 'gtceu:air'],
    ['ae2:f', 'gtceu:nether_air'],
    ['ae2:f', 'gtceu:ender_air'],
    ['ae2:f', 'gtceu:oil'],
    ['ae2:f', 'gtceu:oil_heavy'],
    ['ae2:f', 'gtceu:oil_light'],
    ['ae2:f', 'gtceu:oil_medium'],
    ['ae2:f', 'gtceu:salt_water'],
    ['ae2:f', 'gtceu:natural_gas'],
    ['ae2:f', 'industrialforegoing:latex'],
    ['ae2:f', 'industrialforegoing:essence'],
    ['ae2:i', 'minecraft:cobblestone'],
    ['ae2:i', 'minecraft:basalt'],
    ['ae2:i', 'minecraft:deepslate']
  ];

  InfinityCellContents.forEach(([type, content]) => {
    if (!type || !content || !/ae2:[fi]/.test(type)) return;
    if (/^minecraft:(?:water|cobblestone)/.test(content)) {
      event.replaceInput(
        {
          output: Item.of('expatternprovider:infinity_cell', { record: { '#c': type, id: content } })
        },
        '#forge:gems/diamond',
        Ingredient.of([
          '#forge:double_plates/silver',
          '#forge:double_plates/tin_alloy',
          '#forge:plates/polyethylene',
          '#forge:plates/polyvinyl_chloride',
          '#forge:plates/polybenzimidazole'
        ])
      );
      event.replaceInput(
        {
          output: Item.of('expatternprovider:infinity_cell', { record: { '#c': type, id: content } })
        },
        'ae2:cell_component_16k',
        'ae2omnicells:complex_omni_cell_component_256k'
      )
    }
    if (type === 'ae2:f') {
      AssemblyLine(`eae_infinity_cell_${content.replace(':', '_')}`)
        .itemInputs(
          Ingredient.of([
            '#forge:plates/polyethylene',
            '#forge:plates/polyvinyl_chloride',
            '#forge:plates/polybenzimidazole'
          ]).withCount(2),
          'ae2omnicells:complex_omni_cell_component_256k',
          '2x ae2:quartz_glass', 'projectexpansion:final_star'
        ).inputFluids(Fluid.of('gtceu:soldering_alloy', 1440), Fluid.of(content, 10000))
        .itemOutputs(Item.of('expatternprovider:infinity_cell', { record: { '#c': type, id: content } }))
        .duration(9600)
        .EUt(VA[LuV]);
    } else if (type === 'ae2:i') {
      AssemblyLine(`eae_infinity_cell_${content.replace(':', '_')}`)
        .itemInputs(
          Ingredient.of([
            '#forge:plates/polyethylene',
            '#forge:plates/polyvinyl_chloride',
            '#forge:plates/polybenzimidazole'
          ]).withCount(2),
          'ae2omnicells:complex_omni_cell_component_256k',
          '2x ae2:quartz_glass', 'projectexpansion:final_star', `16x ${content}`
        ).inputFluids(Fluid.of('gtceu:soldering_alloy', 1440), Fluid.of('minecraft:water', 5000), Fluid.of('minecraft:lava', 5000))
        .itemOutputs(Item.of('expatternprovider:infinity_cell', { record: { '#c': type, id: content } }))
        .duration(9600)
        .EUt(VA[LuV]);
    }
  });
});

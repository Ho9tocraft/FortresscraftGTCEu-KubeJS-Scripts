/**
 * Additional Recipe for GTCEU Modern
 */
ServerEvents.recipes(event => {
  const { assembler: Assembler, electrolyzer: Electrolyzer } = event.recipes.gtceu;
  // 工業用蒸気マシンケーシング
  event.shaped('2x gtceu:industrial_steam_casing', [
    'ABA',
    'ACA',
    'ADA'
  ], {
    A: '#forge:plates/brass',
    B: '#gtceu:tools/crafting_hammers',
    C: 'gtceu:steam_machine_casing',
    D: '#forge:tools/wrenches'
  });
  Assembler('addition_industrial_steam_casing')
    .itemInputs('6x #forge:plates/brass', 'gtceu:steam_machine_casing')
    .circuit(6)
    .itemOutputs('2x gtceu:industrial_steam_casing')
    .duration(50)
    .EUt(GTValues.VH[GTValues.LV]);

  // [Minecraft] ガラスレシピ改変 (この設定はGreg側config変更時でも適用)
  event.remove({ mod: 'minecraft', output: 'minecraft:glass', type: 'minecraft:smelting' });
  event.blasting('minecraft:glass', '2x #minecraft:sand');
  // [AE2] チャージャーレシピ
  Electrolyzer('ae2_certus_quartz_charging')
    .itemInputs(Ingredient.of('#forge:gems/certus_quartz').subtract('ae2:charged_certus_quartz_crystal'))
    .itemOutputs('ae2:charged_certus_quartz_crystal')
    .duration(600)
    .EUt(GTValues.VA[GTValues.LV]);
  // [AE2 Omni Cells] チャージ済みエンダースチールインゴットのアナザーレシピ
  Electrolyzer('ae2omnicells_charged_ender_ingot')
    .itemInputs('ae2omnicells:ender_ingot')
    .itemOutputs('ae2omnicells:charged_ender_ingot')
    .duration(600)
    .EUt(GTValues.VA[GTValues.LV]);
  // [Mystical Agriculture] レシピ
  event.shaped('6x gtceu:brass_ingot', [
    'AAA',
    'A A',
    'AAA'
  ], {
    A: 'mysticalagriculture:brass_essence'
  });
});

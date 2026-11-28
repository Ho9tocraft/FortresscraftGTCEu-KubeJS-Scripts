/**
 * Fusion Reactor Recipes
 */

const fluidResource = {
  Abyssal: 'gtceu:abyssal',
  Arrokothium: 'gtceu:arrokothium',
  Ascendium: 'gtceu:ascendium',
  AscendiumPlasma: 'gtceu:ascendium_plasma',
  AwakenedAbysslinkerMithril: 'gtceu:awakened_abysslinker_mithril',
  DTFuel: 'mekanismgenerators:fusion_fuel',
  Duranium: 'gtceu:duranium',
  Europium: 'gtceu:europium',
  Excerium: 'gtceu:excerium',
  ExceriumPlasma: 'gtceu:excerium_plasma',
  Gallium: 'gtceu:gallium',
  LunarAdamantium: 'gtceu:lunar_adamantium',
  Nickel: 'gtceu:nickel',
  Thorium: 'gtceu:thorium',
  UUMatter: 'gtceu:uu_matter',
};

/**
 * Form 'fluid_id buckets' form
 * @param {String} fluid_id Fluid ID
 * @param {Number} buckets Amount (mB)
 * @returns Formed String
 */
let MacroFluidStats = (fluid_id, buckets) => { return `${fluid_id} ${buckets}`; };

ServerEvents.recipes(event => {
  const {
    fusion_reactor: FusionReactor,
    assembly_line: AssemblyLine,
  } = event.recipes.gtceu;

  /**
   * Register GT Fusion Reactor Recipe
   * @param {String} recipe_id Recipe ID
   * @param {String} ingredient1 Ingredient 1 (must be Fluid)
   * @param {String} ingredient2 Ingredient 1 (must be Fluid)
   * @param {String} output Output (must be Fluid)
   * @param {Number} work_time Working Time (Tick)
   * @param {Number} energy Energy
   * @param {Number} startEU Starting EU
   */
  const GTFusionReactor = (recipe_id, ingredient1, ingredient2, output, work_time, energy, startEU) => {
    FusionReactor(recipe_id)
      .inputFluids(ingredient1, ingredient2)
      .outputFluids(output)
      .duration(work_time)
      .EUt(energy)
      .fusionStartEU(startEU);
  };
  // Abyssal
  GTFusionReactor('fusion_abyssal',
    MacroFluidStats(fluidResource.Thorium, 1296),
    MacroFluidStats(fluidResource.Europium, 144),
    MacroFluidStats(fluidResource.Abyssal, 36),
    200, 32768, 4000000);
  // Ascendium
  GTFusionReactor('fusion_ascendium',
    MacroFluidStats(fluidResource.AwakenedAbysslinkerMithril, 144),
    MacroFluidStats(fluidResource.Nickel, 144),
    MacroFluidStats(fluidResource.Ascendium, 16),
    200, 524288, 144000000);
  // Ascendium Plasma
  GTFusionReactor('fusion_ascendium_plasma',
    MacroFluidStats(fluidResource.AwakenedAbysslinkerMithril, 1296),
    MacroFluidStats(fluidResource.Gallium, 144),
    MacroFluidStats(fluidResource.AscendiumPlasma, 720),
    4, 524288, 144000000);
  // Arrokothium
  GTFusionReactor('fusion_arrokothium',
    MacroFluidStats(fluidResource.Ascendium, 1296),
    MacroFluidStats(fluidResource.Duranium, 144),
    MacroFluidStats(fluidResource.Arrokothium, 16),
    200, 524288, 196000000);
  // Excerium Plasma
  GTFusionReactor('fusion_excerium_plasma',
    MacroFluidStats(fluidResource.Ascendium, 432),
    MacroFluidStats(fluidResource.LunarAdamantium, 144),
    MacroFluidStats(fluidResource.ExceriumPlasma, 576),
    20, 524288, 144000000);
  // UUMatter from Fusion Reactor
  GTFusionReactor('fusion_uu_matter',
    MacroFluidStats(fluidResource.DTFuel, 100),
    MacroFluidStats(fluidResource.Ascendium, 16),
    MacroFluidStats(fluidResource.UUMatter, 10000),
    10, GTValues.VA[GTValues.ZPM], 4500000);
  // Oversailing Fusion Reactor Recipes
  AssemblyLine('oversailing_fusion_reactor')
    .itemInputs(
      '16x gtceu:uv_fusion_reactor',
      '16x gtceu:fusion_coil',
      '4x gtceu:gravi_star',
      '4x #gtceu:circuits/uhv',
      '4x gtceu:double_durium_plate',
      '2x gtceu:uv_field_generator',
      '64x gtceu:uhpic_chip',
      '64x gtceu:uhpic_chip',
      '64x gtceu:uhpic_chip',
      '64x gtceu:uhpic_chip',
      '32x gtceu:enriched_naquadah_trinium_europium_duranide_quadruple_wire'
    ).inputFluids(
      MacroFluidStats('gtceu:soldering_alloy', 1152),
      MacroFluidStats('gtceu:yttrium_barium_cuprate', 1152),
      MacroFluidStats(fluidResource.LunarAdamantium, 144),
      MacroFluidStats(fluidResource.Ascendium, 144)
    ).itemOutputs('gtceu:oversailing_fusion_reactor')
    .duration(1000)
    .EUt(GTValues.VA[GTValues.UV])
    .stationResearch(b => b.researchStack('gtceu:uv_fusion_reactor')
      .EUt(GTValues.VHA[GTValues.ZPM]).CWUt(256));
});

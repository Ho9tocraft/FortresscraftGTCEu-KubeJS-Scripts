// priority: 0

// Energy Generators

ServerEvents.recipes((event) => {
  // Get ALL Queue
  const { recipes } = event;
  const {
    hp_steam_turbine: HPSteamTurbineGenerator,
    gas_turbine: GasTurbineGenerator,
    large_chemical_reactor: LargeChemicalReactor,
    large_heat_exchanger: LargeHeatExchanger,
    plasma_generator: PlasmaTurbineGenerator,
    steam_turbine: SteamTurbineGenerator,
    assembler: Assembler,
  } = recipes.gtceu;
  const { V, VA, LV, HV, EV, LuV, ZPM, UV } = GTValues;
  const coolant = {
    ReactorCoolant: 'coolant',
    HDReactorCoolant: 'high_density_coolant',
  };

  // 定義系
  /**
   * MEMO
   * 蒸留水1 = 蒸気160 = 過熱蒸気12
   * また、過熱高密度冷媒1 = 過熱冷媒20, 過熱冷媒1 = 過熱蒸気960(蒸留水1)
   */
  const FuelConds = {
    steam: {},
    hp_steam: {
      superheated_steam: {
        inFluid: 'gtceu:superheated_steam 48',
        outFluid: 'gtceu:steam 960',
        coolantValue: undefined,
        duration: 10,
        outEUt: EV
      },
    },
    gas: {
      zurvanised_nitrobenzene: {
        inFluid: 'gtceu:zurvanised_nitrobenzene 1',
        outFluid: undefined,
        coolantValue: undefined,
        duration: 200,
        outEUt: LV
      },
    },
    plasma: {
      ascendium: {
        inFluid: 'gtceu:ascendium_plasma 1',
        outFluid: 'gtceu:ascendium 1',
        duration: 900,
        coolantValue: 480,
        outEUt: EV
      },
      excerium: {
        inFluid: 'gtceu:excerium_plasma 1',
        outFluid: 'gtceu:excerium 1',
        duration: 1200,
        coolantValue: 640,
        outEUt: UV
      },
    },
  };

  // タービン本体レシピ
  /* 高圧蒸気タービンのレシピ */
  event.shaped('gtceu:hp_steam_large_turbine', [
    'CGC',
    'GHG',
    'PGP'
  ], {
    C: '#gtceu:circuits/ev',
    G: '#forge:gears/titanium',
    H: 'gtceu:ev_machine_hull',
    P: 'gtceu:niobium_titanium_large_fluid_pipe'
  });
  /* 拡張型各種 */
  Assembler('gtceu:extended_steam_large_turbine')
    .itemInputs('16x gtceu:steam_large_turbine', '4x gtceu:luv_machine_hull',
      '16x #gtceu:circuits/luv', '4x gtceu:luv_energy_output_hatch_16a')
    .inputFluids('gtceu:soldering_alloy 9216')
    .itemOutputs('gtceu:extended_steam_large_turbine')
    .duration(3600)
    .EUt(VA[LuV]);
  Assembler('gtceu:extended_hp_steam_large_turbine')
    .itemInputs('16x gtceu:hp_steam_large_turbine', '4x gtceu:zpm_machine_hull',
      '16x #gtceu:circuits/zpm', '4x gtceu:zpm_energy_output_hatch_16a')
    .inputFluids('gtceu:soldering_alloy 9216')
    .itemOutputs('gtceu:extended_hp_steam_large_turbine')
    .duration(3600)
    .EUt(VA[ZPM]);
  Assembler('gtceu:extended_gas_large_turbine')
    .itemInputs('16x gtceu:gas_large_turbine', '4x gtceu:zpm_machine_hull',
      '16x #gtceu:circuits/zpm', '4x gtceu:zpm_energy_output_hatch_16a')
    .inputFluids('gtceu:soldering_alloy 9216')
    .itemOutputs('gtceu:extended_gas_large_turbine')
    .duration(3600)
    .EUt(VA[ZPM]);
  Assembler('gtceu:extended_plasma_large_turbine')
    .itemInputs('16x gtceu:plasma_large_turbine', '4x gtceu:uv_machine_hull',
      '16x #gtceu:circuits/uv', '4x gtceu:uv_energy_output_hatch_16a')
    .inputFluids('gtceu:soldering_alloy 9216')
    .itemOutputs('gtceu:extended_plasma_large_turbine')
    .duration(3600)
    .EUt(VA[UV]);

  // 燃料レシピ
  /* ---- Fuels -> EU ---- */
  // Steam Turbine
  Object.keys(FuelConds.steam).forEach((fuel) => {
    if (!fuel || !(fuel in FuelConds.steam)) return; // 空文字・無要素スキップ
    const { inFluid, outFluid, duration, outEUt } = FuelConds.steam[fuel];
    SteamTurbineGenerator(`generation_grid_${fuel}`)
      .inputFluids(inFluid)
      .outputFluids(outFluid)
      .duration(duration)
      .EUt(-V[outEUt]);
  });
  // High Pressure Steam Turbine
  Object.keys(FuelConds.hp_steam).forEach((fuel) => {
    if (!(fuel || fuel in FuelConds.hp_steam)) return; // 空文字・無要素スキップ
    const { inFluid, outFluid, duration, outEUt } = FuelConds.hp_steam[fuel];
    HPSteamTurbineGenerator(`generation_grid_${fuel}`)
      .inputFluids(inFluid)
      .outputFluids(outFluid)
      .duration(duration)
      .EUt(-V[outEUt]);
  });
  // Gas Turbine
  Object.keys(FuelConds.gas).forEach((fuel) => {
    if (!(fuel || fuel in FuelConds.gas)) return; // 空文字・無要素スキップ
    const { inFluid, duration, outEUt } = FuelConds.gas[fuel];
    GasTurbineGenerator(`generation_grid_${fuel}`)
      .inputFluids(inFluid)
      .duration(duration)
      .EUt(-V[outEUt]);
  });
  // Plasma Turbine & Large Heat Exchanger (Plasma Section)
  const defaultPlasmas = [
    'helium', 'oxygen', 'nitrogen', 'argon',
    'iron', 'tin', 'nickel', 'americium'
  ];
  /**
   * @param {string} fuel 
   * @returns {number}
   */
  const calcCoolantHeatValueSample = (fuel) => {
    const samples = {
      helium: 40,
      oxygen: 48,
      nitrogen: 64,
      argon: 96,
      iron: 112,
      tin: 128,
      nickel: 192,
      americium: 320,
    };
    return samples[fuel] || 0;
  };
  defaultPlasmas.concat(Object.keys(FuelConds.plasma)).forEach((fuel) => {
    if (!fuel) return; // 空文字スキップ
    const coolantHeatingValue = 400 * (
      fuel in FuelConds.plasma ?
        (typeof FuelConds.plasma[fuel].coolantValue === 'number' ?
          FuelConds.plasma[fuel].coolantValue : 320)
        : calcCoolantHeatValueSample(fuel));
    if (coolantHeatingValue === 0) return; // coolantHeatingValue = 0
    // Large Heat Exchanger (Plasma Section)
    LargeHeatExchanger(`plasma_cooling_${fuel}`)
      .inputFluids(`gtceu:${fuel}_plasma 1000`,
        `kubejs:${coolant.HDReactorCoolant} ${coolantHeatingValue}`)
      .outputFluids(`gtceu:${fuel} 1000`,
        `kubejs:hot_${coolant.HDReactorCoolant} ${coolantHeatingValue}`)
      .duration(1); // 1 tick
    // Plasma Turbine
    if (!(fuel in FuelConds.plasma)) return; // 無要素スキップ
    const { inFluid, outFluid, duration, outEUt } = FuelConds.plasma[fuel];
    PlasmaTurbineGenerator(`generation_grid_${fuel}`)
      .inputFluids(inFluid)
      .outputFluids(outFluid)
      .duration(duration)
      .EUt(-V[outEUt]);
  });

  /* ---- 熱交換 ---- */
  const excRateHDRCtoLDRC = 20;
  const excRateLDRCtoWater = 120;
  const coolingRate = 4000;
  // Hi → Lo
  LargeHeatExchanger('exchange_high_density_to_low_density')
    .inputFluids(`kubejs:hot_${coolant.HDReactorCoolant} ${coolingRate}`,
      `kubejs:${coolant.ReactorCoolant} ${coolingRate * excRateHDRCtoLDRC}`)
    .outputFluids(`kubejs:${coolant.HDReactorCoolant} ${coolingRate}`,
      `kubejs:hot_${coolant.ReactorCoolant} ${coolingRate * excRateHDRCtoLDRC}`)
    .duration(1);
  // Lo → 過熱蒸気
  LargeHeatExchanger('exchange_low_density_to_steam')
    .inputFluids(`kubejs:hot_${coolant.ReactorCoolant} ${coolingRate}`,
      `gtceu:distilled_water ${coolingRate * excRateLDRCtoWater}`)
    .outputFluids(`kubejs:${coolant.ReactorCoolant} ${coolingRate}`,
      `gtceu:superheated_steam ${coolingRate * excRateLDRCtoWater}`)
    .duration(1);
  // Lo → 蒸気
  LargeHeatExchanger('exchange_low_density_to_steam_normal')
    .inputFluids(`kubejs:hot_${coolant.ReactorCoolant} ${coolingRate}`,
      `gtceu:distilled_water ${coolingRate * excRateLDRCtoWater}`)
    .outputFluids(`kubejs:${coolant.ReactorCoolant} ${coolingRate}`,
      `gtceu:steam ${coolingRate * excRateLDRCtoWater}`)
    .duration(1);

  /* ---- Fuels Generating ---- */
  LargeChemicalReactor('zurvanised_nitrobenzene')
    .chancedInput('kubejs:zurvanite_carapace_fragment', 1000, 0)
    .inputFluids('gtceu:nitrobenzene 1000', 'gtceu:phosphoric_acid 1000', 'gtceu:mana 3000')
    .outputFluids('gtceu:zurvanised_nitrobenzene 4000', 'gtceu:nitration_mixture 1000')
    .duration(160)
    .EUt(GTValues.VHA[GTValues.EV]);
  
  /* ---- 蒸留水のAltレシピ ---- */
  LargeChemicalReactor('distilled_water_alt')
    .inputFluids('gtceu:hydrogen 4000', 'gtceu:oxygen 2000')
    .outputFluids('gtceu:distilled_water 4000')
    .duration(10)
    .EUt(GTValues.VHA[GTValues.EV]);
  /* ---- 水を濾過して蒸留水にする ---- */
  LargeChemicalReactor('water_filtering_from_dust')
    .itemInputs('1x gtceu:small_carbon_dust')
    .inputFluids('minecraft:water 1000')
    .outputFluids('gtceu:distilled_water 1000')
    .duration(128)
    .EUt(GTValues.VA[GTValues.IV]);
  LargeChemicalReactor('water_filtering_from_mesh')
    .itemInputs('1x gtceu:carbon_fiber_mesh')
    .inputFluids('minecraft:water 4000')
    .outputFluids('gtceu:distilled_water 4000')
    .duration(64)
    .EUt(GTValues.VA[GTValues.IV]);
});

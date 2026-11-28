// Create
ServerEvents.recipes(event => {
  const {
    assembler: Assembler,
    mixer: Mixer,
    extractor: Extractor,
    electric_blast_furnace: EBF,
    chemical_reactor: ChemicalReactor,
    sifter: Sifter,
    forge_hammer: ForgeHammer,
    bender: MetalBender,
  } = event.recipes.gtceu;
  const replacements = {
    'create:precision_mechanism': '#forge:circuits/advanced', // 精密機構 → Mekanism 発展回路
    'create:electron_tube': '#gtceu:circuits/ulv', // 電子管 → GTCEu ULV回路
    'create:fluid_pipe': 'gtceu:copper_normal_fluid_pipe', // 流体パイプ → GTCEu 銅流体パイプ(通常サイズ)
    '#forge:ingots/brass': 'gtceu:industrial_steam_casing', // 真鍮インゴット → GTCEu 工業用蒸気マシン外装
  };

  // Remove Create's Mixing Recipe, replace with GTCEu equivalents
  event.remove([
    { type: 'create:mechanical_crafting' }, // メカニカルクラフト削除
    { type: 'create:mixing' }, // Createの混合レシピ削除
    { output: 'create:mechanical_crafter' }, // メカニカルクラフター削除
    { output: 'create:mechanical_pump' }, // メカニカルポンプ削除(ホースプーリーは維持)
    { output: 'create:smart_fluid_pipe' }, // スマートパイプ削除
    { output: 'create:fluid_valve' }, // 液体バルブ削除
    { output: 'copycats:copycat_fluid_pipe' }, // コピー液体パイプ削除
  ]);
  Object.entries(replacements).forEach(([oldItem, newItem]) => {
    event.replaceInput({ input: oldItem }, oldItem, newItem);
    event.remove({ output: oldItem });
  });

  // Replacing start
  /**
   * @param {string} dye 
   */
  const replaceSteamNRailsPaintDyeDefault = (dye) => {
    Mixer(`railways_mixing_palette_${dye}`)
      .itemInputs(`#c:dyes/${dye}`, '#forge:ingots/clay')
      .inputFluids('minecraft:water')
      .outputFluids(Fluid.of('railways:paint', 1000, { Color: dye }))
      .duration(80)
      .EUt(GTValues.VA[GTValues.ULV]);
  };

  /**
   * @param {string} dye 
   */
  const replaceSteamNRailsPaintDyeRock = (dye) => {
    const dyeCategory = dye.replace('minecraft:', '').replace('create:', '').replace('_block', '');
    Mixer(`railways_mixing_palette_${dyeCategory}`)
      .itemInputs(dye, '#forge:ingots/clay')
      .inputFluids('minecraft:water')
      .outputFluids(Fluid.of('railways:paint', 1000, { Color: dyeCategory }))
      .duration(160)
      .EUt(GTValues.VA[GTValues.ULV]);
  };

  const dyesDefault = [
    'white',
    'orange',
    'magenta',
    'light_blue',
    'yellow',
    'lime',
    'pink',
    'gray',
    'light_gray',
    'cyan',
    'purple',
    'blue',
    'brown',
    'green',
    'red',
    'black'
  ];
  dyesDefault.forEach(dye => replaceSteamNRailsPaintDyeDefault(dye));
  const dyesRock = [
    'minecraft:tuff',
    'minecraft:diorite',
    'minecraft:granite',
    'minecraft:dripstone_block',
    'create:limestone',
    'create:ochrum',
    'create:scorchia',
  ];
  dyesRock.forEach(dye => replaceSteamNRailsPaintDyeRock(dye));
  // Mixing palettes from Create Steam 'n' Rails Paints
  Mixer('railways_mixing_palette_maroon')
    .inputFluids(Fluid.of('railways:paint', 125, { Color: 'red' }), Fluid.of('railways:paint', 125, { Color: 'black' }))
    .outputFluids(Fluid.of('railways:paint', 250, { Color: 'maroon' }))
    .duration(80)
    .EUt(GTValues.VA[GTValues.ULV]);
  Mixer('railways_mixing_palette_vermilion')
    .inputFluids(Fluid.of('railways:paint', 125, { Color: 'red' }), Fluid.of('railways:paint', 125, { Color: 'orange' }))
    .outputFluids(Fluid.of('railways:paint', 250, { Color: 'vermilion' }))
    .duration(80)
    .EUt(GTValues.VA[GTValues.ULV]);
  Mixer('railways_mixing_palette_pine_green')
    .inputFluids(Fluid.of('railways:paint', 125, { Color: 'green' }), Fluid.of('railways:paint', 125, { Color: 'black' }))
    .outputFluids(Fluid.of('railways:paint', 250, { Color: 'pine_green' }))
    .duration(80)
    .EUt(GTValues.VA[GTValues.ULV]);
  Mixer('railways_mixing_palette_chartreuse')
    .inputFluids(Fluid.of('railways:paint', 125, { Color: 'green' }), Fluid.of('railways:paint', 125, { Color: 'yellow' }))
    .outputFluids(Fluid.of('railways:paint', 250, { Color: 'chartreuse' }))
    .duration(80)
    .EUt(GTValues.VA[GTValues.ULV]);
  Mixer('railways_mixing_palette_olive_green')
    .inputFluids(Fluid.of('railways:paint', 125, { Color: 'green' }), Fluid.of('railways:paint', 125, { Color: 'lime' }))
    .outputFluids(Fluid.of('railways:paint', 250, { Color: 'olive_green' }))
    .duration(80)
    .EUt(GTValues.VA[GTValues.ULV]);
  Mixer('railways_mixing_palette_turquoise')
    .inputFluids(Fluid.of('railways:paint', 125, { Color: 'cyan' }), Fluid.of('railways:paint', 125, { Color: 'white' }))
    .outputFluids(Fluid.of('railways:paint', 250, { Color: 'turquoise' }))
    .duration(80)
    .EUt(GTValues.VA[GTValues.ULV]);
  Mixer('railways_mixing_palette_sea_green')
    .inputFluids(Fluid.of('railways:paint', 125, { Color: 'cyan' }), Fluid.of('railways:paint', 125, { Color: 'black' }))
    .outputFluids(Fluid.of('railways:paint', 250, { Color: 'sea_green' }))
    .duration(80)
    .EUt(GTValues.VA[GTValues.ULV]);
  Mixer('railways_mixing_palette_royal_blue')
    .inputFluids(Fluid.of('railways:paint', 125, { Color: 'blue' }), Fluid.of('railways:paint', 125, { Color: 'black' }))
    .outputFluids(Fluid.of('railways:paint', 250, { Color: 'royal_blue' }))
    .duration(80)
    .EUt(GTValues.VA[GTValues.ULV]);
  const colors = [
    'default', 'brown', 'maroon', 'red', 'vermilion', 'orange', 'granite', 'dripstone', 'ochrum',
    'yellow', 'chartreuse', 'olive_green', 'lime', 'green', 'pine_green', 'cyan', 'sea_green',
    'turquoise', 'light_blue', 'blue', 'royal_blue', 'purple', 'magenta', 'pink', 'white', 'diorite',
    'limestone', 'light_gray', 'tuff', 'gray', 'scorchia', 'black'
  ]
  colors.forEach(color => {
    if (color !== 'default') {
      ChemicalReactor(`railways_paint_riveted_locometal_to_${color}`)
        .itemInputs('#railways:palettes/dye_groups/riveted')
        .inputFluids(Fluid.of('railways:paint', 125, { Color: color }))
        .itemOutputs(`railways:${color}_riveted_locometal`)
        .duration(120)
        .EUt(GTValues.VHA[GTValues.LV]);
    }
    const locometal = 'railways:' + (color === 'default' ? 'riveted_locometal' : `${color}_riveted_locometal`);
    const flywheel = color === 'default' ? 'railways:locometal_flywheel' : `railways:${color}_locometal_flywheel`;
    Assembler(`railways_locometal_flywheel_${color}`)
      .itemInputs('create:flywheel', locometal)
      .itemOutputs(flywheel)
      .circuit(22)
      .duration(120)
      .EUt(GTValues.VHA[GTValues.LV]);
    const wrapped = ['default', 'brass', 'copper', 'iron'];
    wrapped.forEach(wrap => {
      const tmpColor = color === 'default' ? '' : `${color}_`;
      const tmpWrap = wrap === 'default' ? 'riveted_' : `${wrap}_wrapped_`;
      const tmpWrapDist = wrap === 'default' ? '' : `${wrap}_wrapped_`;
      Assembler(`railways_${color}_locometal_boiler_${wrap}`)
        .itemInputs(`8x railways:${tmpColor}${tmpWrap}locometal`,
          '4x minecraft:blaze_rod', 'minecraft:bucket')
        .itemOutputs(`railways:${tmpColor}${tmpWrapDist}locometal_boiler`)
        .duration(240)
        .EUt(GTValues.VHA[GTValues.LV]);
    });
  });

  // Mixing recipes from Create
  Mixer('create_netherrack')
    .itemInputs('#forge:cobblestone', '#forge:dusts/netherrack')
    .inputFluids('minecraft:lava 25')
    .itemOutputs('minecraft:netherrack')
    .duration(240)
    .EUt(GTValues.VHA[GTValues.LV]);
  Mixer('create_builders_tea')
    .itemInputs('#minecraft:leaves')
    .inputFluids('minecraft:water 250', 'minecraft:milk 250')
    .outputFluids('create:tea 500')
    .duration(100)
    .EUt(GTValues.VH[GTValues.ULV]);
  Mixer('create_chocolate')
    .itemInputs('minecraft:sugar', 'minecraft:cocoa_beans')
    .inputFluids('minecraft:milk 250')
    .outputFluids('create:chocolate 250')
    .duration(100)
    .EUt(GTValues.VH[GTValues.ULV]);
  Extractor('create_chocolate_from_bar')
    .itemInputs('create:bar_of_chocolate')
    .outputFluids('create:chocolate 250')
    .duration(80)
    .EUt(GTValues.VA[GTValues.ULV]);
  Extractor('create_honey_from_block')
    .itemInputs('minecraft:honey_block')
    .outputFluids('create:honey 1000')
    .duration(80)
    .EUt(GTValues.VA[GTValues.ULV]);

  // Mixing recipes from Create Crafts & Additions
  Mixer('createaddition_biomass')
    .itemInputs('#minecraft:leaves')
    .inputFluids('gtceu:seed_oil 100')
    .itemOutputs('createaddition:biomass')
    .duration(120)
    .EUt(GTValues.VHA[GTValues.LV]);

  // Mixing recipes from Create Big Cannon
  Mixer('createbigcannons_congealed_nitro')
    .itemInputs('#forge:dusts/blaze', 'minecraft:magma_cream', '#forge:dusts/gunpowder')
    .itemOutputs('createbigcannons:congealed_nitro')
    .duration(120)
    .EUt(GTValues.VHA[GTValues.LV]);
  EBF('createbigcannons_nethersteel')
    .itemInputs('minecraft:netherite_scrap', '#forge:ingots/steel')
    .inputFluids('#forge:nitrogen 8000')
    .itemOutputs('createbigcannons:nethersteel_ingot')
    .blastFurnaceTemp(3000)
    .duration(800)
    .EUt(GTValues.VHA[GTValues.HV]);

  // Mechanical Crafting recipes
  /* ---- Create Big Cannons ---- */
  Assembler('createbigcannons_ap_shell')
    .itemInputs('4x #forge:ingots/iron', '2x #forge:ingots/cast_iron',
      'createbigcannons:packed_guncotton', '#minecraft:wooden_slabs')
    .itemOutputs('createbigcannons:ap_shell')
    .duration(800)
    .EUt(GTValues.VHA[GTValues.LV]);
  Assembler('createbigcannons_he_shell')
    .itemInputs('5x #forge:ingots/iron', '2x createbigcannons:packed_guncotton', '#minecraft:wooden_slabs')
    .itemOutputs('createbigcannons:he_shell')
    .duration(800)
    .EUt(GTValues.VHA[GTValues.LV]);
  Assembler('createbigcannons_fluid_shell')
    .itemInputs('5x #forge:ingots/iron', '2x gtceu:copper_normal_fluid_pipe', '#minecraft:wooden_slabs')
    .itemOutputs('createbigcannons:fluid_shell')
    .duration(800)
    .EUt(GTValues.VHA[GTValues.LV]);
  Assembler('createbigcannons_shrapnel_shell')
    .itemInputs('5x #forge:ingots/iron', 'createbigcannons:shot_balls',
      '#forge:dusts/gunpowder', '#minecraft:wooden_slabs')
    .itemOutputs('createbigcannons:shrapnel_shell')
    .duration(800)
    .EUt(GTValues.VHA[GTValues.LV]);

  /* ---- Create Crafts & Additions ---- */
  Assembler('createaddition_tesla_coil')
    .itemInputs('3x #forge:fine_wires/copper', 'create:andesite_alloy',
      'create:brass_casing', '2x #gtceu:batteries/ulv', '2x #forge:plates/brass', '#gtceu:circuits/ulv')
    .itemOutputs('createaddition:tesla_coil')
    .duration(200)
    .EUt(GTValues.VA[GTValues.LV]);
  Assembler('createaddition_electric_motor')
    .itemInputs('6x #forge:plates/brass', '3x #forge:fine_wires/copper', 'create:andesite_alloy',
      '#forge:rods/iron', '#gtceu:batteries/ulv')
    .itemOutputs('createaddition:electric_motor')
    .duration(200)
    .EUt(GTValues.VA[GTValues.ULV]);
  Assembler('createaddition_alternator')
    .itemInputs('6x #forge:plates/iron', '3x #forge:fine_wires/copper', 'create:andesite_alloy',
      '#forge:rods/iron', '#gtceu:batteries/ulv')
    .itemOutputs('createaddition:alternator')
    .duration(200)
    .EUt(GTValues.VA[GTValues.ULV]);

  /* ---- Create Better Motors: Motor Upgrades ---- */
  Assembler('create_better_motors_starter_tier_upgrade')
    .itemInputs('create:andesite_alloy', '3x #forge:fine_wires/copper',
      '4x #forge:plates/brass', '2x #forge:plates/reggarfonite', 'create_better_motors:lava_tube')
    .itemOutputs('create_better_motors:starter_tier_upgrade')
    .duration(200)
    .EUt(GTValues.VA[GTValues.LV]);
  Assembler('create_better_motors_basic_tier_upgrade')
    .itemInputs('#forge:storage_blocks/iron', '3x #forge:fine_wires/gold',
      '4x #forge:plates/brass', '2x #forge:plates/reggarfonite', 'create_better_motors:lava_tube')
    .itemOutputs('create_better_motors:basic_tier_upgrade')
    .duration(200)
    .EUt(GTValues.VA[GTValues.MV]);
  Assembler('create_better_motors_hardened_tier_upgrade')
    .itemInputs('#forge:storage_blocks/reggarfonite', '3x #forge:fine_wires/gold',
      '4x #forge:plates/brass', '2x #forge:plates/reggarfonite', 'create_better_motors:lava_tube')
    .itemOutputs('create_better_motors:hardened_tier_upgrade')
    .duration(200)
    .EUt(GTValues.VA[GTValues.HV]);
  Assembler('create_better_motors_blazing_tier_upgrade')
    .itemInputs('#forge:storage_blocks/gold', '3x #forge:fine_wires/gold',
      '4x #forge:plates/brass', '2x #forge:plates/reggarfonite', 'create_better_motors:lava_tube')
    .itemOutputs('create_better_motors:blazing_tier_upgrade')
    .duration(200)
    .EUt(GTValues.VA[GTValues.EV]);
  Assembler('create_better_motors_niotic_tier_upgrade')
    .itemInputs('#forge:ingots/netherite', '3x #forge:fine_wires/electrum',
      '4x #forge:plates/brass', '2x #forge:plates/reggarfonite', 'create_better_motors:lava_tube')
    .itemOutputs('create_better_motors:niotic_tier_upgrade')
    .duration(200)
    .EUt(GTValues.VA[GTValues.IV]);
  Assembler('create_better_motors_spirited_tier_upgrade')
    .itemInputs('minecraft:dragon_head', '3x #forge:fine_wires/electrum',
      '4x #forge:plates/brass', '2x #forge:plates/reggarfonite', 'create_better_motors:lava_tube')
    .itemOutputs('create_better_motors:spirited_tier_upgrade')
    .duration(200)
    .EUt(GTValues.VA[GTValues.LuV]);
  Assembler('create_better_motors_nitro_tier_upgrade')
    .itemInputs('#forge:gems/nether_star', '3x #forge:fine_wires/electrum',
      '4x #forge:plates/brass', '2x #forge:plates/reggarfonite', 'create_better_motors:lava_tube')
    .itemOutputs('create_better_motors:nitro_tier_upgrade')
    .duration(200)
    .EUt(GTValues.VA[GTValues.ZPM]);

  /* ---- Create Better Motors: Alternator Upgrades ---- */
  Assembler('create_better_motors_andesite_alternator_tier_upgrade')
    .itemInputs('create:andesite_alloy', '3x #forge:fine_wires/copper',
      '4x #forge:plates/iron', '2x #forge:plates/reggarfonite', '#gtceu:batteries/ulv')
    .itemOutputs('create_better_motors:andesite_alternator_tier_upgrade')
    .duration(200)
    .EUt(GTValues.VHA[GTValues.LV]);
  Assembler('create_better_motors_copper_alternator_tier_upgrade')
    .itemInputs('#forge:ingots/copper', '3x #forge:fine_wires/copper',
      '4x #forge:plates/copper', '2x #forge:plates/reggarfonite', 'create_better_motors:lava_tube')
    .itemOutputs('create_better_motors:copper_alternator_tier_upgrade')
    .duration(200)
    .EUt(GTValues.VHA[GTValues.MV]);
  Assembler('create_better_motors_brass_alternator_tier_upgrade')
    .itemInputs('#forge:ingots/brass', '3x #forge:fine_wires/copper',
      '4x #forge:plates/brass', '2x #forge:plates/reggarfonite', 'create_better_motors:lava_tube')
    .itemOutputs('create_better_motors:brass_alternator_tier_upgrade')
    .duration(200)
    .EUt(GTValues.VHA[GTValues.HV]);
  
  /* ---- Create Power Loader: Empty Brass Chunk Loader ---- */
  Assembler('create_power_loader_empty_brass_chunk_loader')
    .itemInputs('9x #forge:glass', '6x create:brass_casing', 'create:shaft', 'minecraft:respawn_anchor')
    .itemOutputs('create_power_loader:empty_brass_chunk_loader')
    .duration(200)
    .EUt(GTValues.VA[GTValues.LV]);

  /* ---- Create Railways Navigator Recipes ---- */
  Assembler('create_railways_navigator_smartphone')
    .itemInputs('4x #forge:ingots/polytetrafluoroethylene', '5x #forge:plates/polyethylene',
      'gtceu:computer_monitor_cover', '#forge:circuits/advanced', '#gtceu:batteries/hv')
    .itemOutputs('createrailwaysnavigator:navigator')
    .duration(1200)
    .EUt(GTValues.VA[GTValues.HV]);

  /* ---- Create: Mechanical Crafting Recipes ---- */
  Assembler('create_wand_of_symmetry')
    .itemInputs('3x #forge:glass', '#forge:gems/ender_pearl',
      '#forge:ingots/brass', '#forge:circuits/advanced', '#forge:obsidian')
    .itemOutputs('create:wand_of_symmetry')
    .duration(200)
    .EUt(GTValues.VA[GTValues.LV]);
  Assembler('create_potato_cannon')
    .itemInputs('2x #forge:ingots/copper', '3x gtceu:copper_normal_fluid_pipe',
      'create:andesite_alloy', '#forge:circuits/advanced')
    .itemOutputs('create:potato_cannon')
    .duration(200)
    .EUt(GTValues.VA[GTValues.LV]);
  Assembler('create_extendo_grip')
    .itemInputs('6x #c:rods/wooden', '#forge:ingots/brass',
      '#forge:circuits/advanced', 'create:brass_hand', 'kubejs:zurvanite_carapace_fragment')
    .itemOutputs('create:extendo_grip')
    .duration(200)
    .EUt(GTValues.VA[GTValues.LV]);
  Assembler('create_crushing_wheel')
    .itemInputs('16x create:andesite_alloy', '4x #minecraft:planks', '#forge:stone')
    .itemOutputs('create:crushing_wheel')
    .duration(200)
    .EUt(GTValues.VA[GTValues.LV]);

  /* ---- AE2 Crystal Science ---- */
  Assembler('ae2cs_rose_quartz_seed')
    .itemInputs('create:polished_rose_quartz')
    .circuit(22)
    .itemOutputs('ae2cs:rose_quartz_seed')
    .duration(1800)
    .EUt(GTValues.VA[GTValues.ULV]);
  
  // Pressing recipes
  ForgeHammer('create_better_motors_reggarfonite_sheet_forgehammer')
    .itemInputs('3x create_better_motors:reggarfonite_gem')
    .itemOutputs('2x create_better_motors:reggarfonite_sheet')
    .duration(200)
    .EUt(GTValues.VHA[GTValues.ULV]);
  MetalBender('create_better_motors_reggarfonite_sheet_metalbender')
    .itemInputs('create_better_motors:reggarfonite_gem')
    .circuit(1)
    .itemOutputs('create_better_motors:reggarfonite_sheet')
    .duration(200)
    .EUt(GTValues.VHA[GTValues.MV]);
  ForgeHammer('create_cardboard')
    .itemInputs('8x #forge:paper')
    .itemOutputs('create:cardboard')
    .duration(200)
    .EUt(GTValues.VA[GTValues.LV]);
  
  // Casings
  const CreateCasings = [
    { tgt: 'create:andesite_casing', src: 'create:andesite_alloy', useto: '#forge:stripped_logs' },
    { tgt: 'create:brass_casing', src: '#forge:ingots/brass', useto: '#forge:stripped_logs' },
    { tgt: 'create:copper_casing', src: '#forge:ingots/copper', useto: '#forge:stripped_logs' },
    { tgt: 'create:railway_casing', src: '#forge:ingots/iron', useto: 'create:brass_casing' },
    { tgt: 'createcasing:creative_casing', src: 'createcasing:chorium_ingot', useto: 'create:industrial_iron_block' },
    { tgt: 'create:shadow_steel_casing', src: 'create:shadow_steel', useto: '#forge:stripped_logs' },
    { tgt: 'create:refined_radiance_casing', src: 'create:refined_radiance', useto: '#forge:stripped_logs' }
  ];
  CreateCasings.forEach(casing => {
    Assembler(casing.tgt.replace(':', '_'))
      .itemInputs(casing.src, casing.useto)
      .circuit(22)
      .itemOutputs(casing.tgt)
      .duration(200)
      .EUt(GTValues.VA[GTValues.LV]);
  });
  // Radiance / Shadow / Compound
  EBF('create_chromatic_compound')
    .itemInputs('3x #forge:dusts/glowstone', '3x #forge:dusts/obsidian', 'create:polished_rose_quartz')
    .itemOutputs('create:chromatic_compound')
    .blastFurnaceTemp(2100)
    .duration(200)
    .EUt(GTValues.VA[GTValues.EV]);
  ChemicalReactor('create_shadow_steel')
    .itemInputs('create:chromatic_compound')
    .inputFluids('gtceu:black_dye 144', 'gtceu:mana 1000')
    .itemOutputs('create:shadow_steel')
    .duration(200)
    .EUt(GTValues.VA[GTValues.EV]);
  ChemicalReactor('create_refined_radiance')
    .itemInputs('create:chromatic_compound')
    .inputFluids('gtceu:white_dye 144', 'gtceu:mana 1000')
    .itemOutputs('create:refined_radiance')
    .duration(200)
    .EUt(GTValues.VA[GTValues.EV]);
});

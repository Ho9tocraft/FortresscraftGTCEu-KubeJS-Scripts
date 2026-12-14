//requires: gtceu
GTCEuStartupEvents.registry('gtceu:recipe_type', event => {
  const { $IO: GTIO } = global.loadingStartupClasses.GTCEu;
  const {
    MatterFabricator: MatterFab,
    ReplicationChamber: RepChamber
  } = global.FGTCEuAddedRecipeType;

  event.create(MatterFab)
    .category('multiblock')
    .setEUIO(GTIO.IN)
    .setMaxIOSize(1, 0, 1, 1)
    .setProgressBar(GuiTextures.PROGRESS_BAR_EXTRACT, FillDirection.LEFT_TO_RIGHT)
    .setSound(GTSoundEntries.ELECTROLYZER);
  event.create(RepChamber)
    .category('multiblock')
    .setEUIO(GTIO.IN)
    .setMaxIOSize(3, 2, 3, 1)
    .setProgressBar(GuiTextures.PROGRESS_BAR_EXTRACT, FillDirection.LEFT_TO_RIGHT)
    .setSound(GTSoundEntries.REPLICATOR);
});

GTCEuStartupEvents.registry('gtceu:machine', event => {
  const {
    MatterFabricator: MatterFab,
    ReplicationChamber: RepChamber
  } = global.FGTCEuAddedRecipeType;
  const { outTranslatableString } = global.FGTCEuCommonStartupFunctions;
  const { Casings, Controllers } = global.FGTCEuResLocCode.GTCEu;

  event.create('matter_fabricator', 'multiblock')
    .rotationState(RotationState.ALL)
    .recipeTypes(MatterFab, RepChamber)
    .recipeModifiers([
      GTRecipeModifiers.PARALLEL_HATCH,
      GTRecipeModifiers.BATCH_MODE,
      GTRecipeModifiers.OC_NON_PERFECT_SUBTICK,
      GTRecipeModifiers.DEFAULT_ENVIRONMENT_REQUIREMENT
    ])
    .appearanceBlock(GTBlocks.CASING_HSSE_STURDY)
    .pattern(definition => FactoryBlockPattern.start()
      .aisle('HHHHH', 'HHHHH', 'H   H', 'H   H', 'H   H', 'H   H', 'HHHHH')
      .aisle('HHHHH', 'HPPPH', '     ', ' CCC ', '     ', ' PPP ', 'HHHHH')
      .aisle('HHHHH', 'HPQPH', '  Q  ', ' CQC ', '  Q  ', ' PQP ', 'HHHHH')
      .aisle('HHHHH', 'HPPPH', '     ', ' CCC ', '     ', ' PPP ', 'HHHHH')
      .aisle('HHHHH', 'HH@HH', 'H   H', 'H   H', 'H   H', 'H   H', 'HHHHH')
      .where('@', Predicates.controller(Predicates.blocks(definition.get())))
      .where('C', Predicates.blocks(GTBlocks.MACHINE_CASING_LuV.get()))
      .where('H', Predicates.blocks(GTBlocks.CASING_HSSE_STURDY.get())
        .or(Predicates.abilities(PartAbility.IMPORT_ITEMS).setMaxGlobalLimited(1))
        .or(Predicates.abilities(PartAbility.IMPORT_FLUIDS).setMaxGlobalLimited(1))
        .or(Predicates.abilities(PartAbility.EXPORT_ITEMS).setExactLimit(1))
        .or(Predicates.abilities(PartAbility.EXPORT_FLUIDS).setExactLimit(1))
        .or(Predicates.abilities(PartAbility.INPUT_ENERGY, PartAbility.SUBSTATION_INPUT_ENERGY, PartAbility.INPUT_LASER).setMinGlobalLimited(1).setMaxGlobalLimited(2))
        .or(Predicates.abilities(PartAbility.MAINTENANCE).setExactLimit(1))
        .or(Predicates.abilities(PartAbility.PARALLEL_HATCH).setMaxGlobalLimited(1)))
      .where('P', Predicates.blocks(GTBlocks.CASING_TUNGSTENSTEEL_PIPE.get()))
      .where('Q', Predicates.blocks(GTBlocks.SUPERCONDUCTING_COIL.get()))
      .where(' ', Predicates.any())
      .build())
    .workableCasingModel(
      GTCEu.id(Casings.SturdyHSSE),
      GTCEu.id(Controllers.ResearchStation)
    )['tooltips(net.minecraft.network.chat.Component[])']([
      Component.translatable(outTranslatableString('gtceu', 'machine.available_recipe_map_2'),
        Component.translatable(`gtceu.${MatterFab}`),
        Component.translatable(`gtceu.${RepChamber}`)
      ), Component.translatable(outTranslatableString('gtceu', 'multiblock.matter_fabricator', 0)),
    ]);
});

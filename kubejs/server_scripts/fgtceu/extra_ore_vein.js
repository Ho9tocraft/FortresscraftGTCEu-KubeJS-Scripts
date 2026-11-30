GTCEuServerEvents.oreVeins(event => {
  // ミスライト鉱脈 (深層)
  event.add('gtceu:mithrite_vein_deepslate', vein => {
    vein.weight(120);
    vein.clusterSize(60);
    vein.density(0.375);
    vein.discardChanceOnAirExposure(0);

    vein.layer('deepslate');
    vein.dimensions('minecraft:overworld');
    vein.biomes('#minecraft:is_overworld');

    vein.heightRangeUniform(-55, 5);

    vein.classicVeinGenerator(generator => generator
      .primary(l => l.mat(GTMaterials.get('mithrite')).size(6))
      .secondary(l => l.mat(GTMaterials.get('eikon_mithrite')).size(4))
      .between(l => l.mat(GTMaterials.get('lumithrite')).size(3))
      .sporadic(l => l.mat(GTMaterials.get('durium')))
    );

    vein.surfaceIndicatorGenerator(indicator => indicator
      .surfaceRock(GTMaterials.get('mithrite'))
      .placement('above')
      .density(0.375)
      .radius(7)
    );
  });

  // ミスライト鉱脈 (表層)
  event.add('gtceu:mithrite_vein_surface', vein => {
    vein.weight(120);
    vein.clusterSize(60);
    vein.density(0.25);
    vein.discardChanceOnAirExposure(0);

    vein.layer('stone');
    vein.dimensions('minecraft:overworld');
    vein.biomes('#minecraft:is_overworld');

    vein.heightRangeUniform(10, 100);

    vein.classicVeinGenerator(generator => generator
      .primary(l => l.mat(GTMaterials.get('mithrite')).size(6))
      .secondary(l => l.mat(GTMaterials.get('eikon_mithrite')).size(4))
      .between(l => l.mat(GTMaterials.get('lumithrite')).size(3))
      .sporadic(l => l.mat(GTMaterials.get('durium')))
    );

    vein.surfaceIndicatorGenerator(indicator => indicator
      .surfaceRock(GTMaterials.get('mithrite'))
      .placement('surface')
      .density(0.25)
      .radius(7)
    );
  });

  // 赫霊銀鉱脈
  event.add('gtceu:blood_starved_mithril_vein', vein => {
    vein.weight(80);
    vein.clusterSize(40);
    vein.density(0.375);
    vein.discardChanceOnAirExposure(0);

    vein.layer('stone');
    vein.dimensions('minecraft:overworld');
    vein.biomes('#minecraft:is_overworld');

    vein.heightRangeUniform(0, 60);

    vein.classicVeinGenerator(generator => generator
      .primary(l => l.mat(GTMaterials.get('lumithrite')).size(6))
      .secondary(l => l.mat(GTMaterials.get('eikon_mithrite')).size(4))
      .between(l => l.mat(GTMaterials.get('blood_starved_mithril')).size(3))
      .sporadic(l => l.mat(GTMaterials.get('durium')))
    );

    vein.surfaceIndicatorGenerator(indicator => indicator
      .surfaceRock(GTMaterials.get('blood_starved_mithril'))
      .placement('above')
      .density(0.5)
      .radius(5)
    );
  });

  // コンドライト鉱脈
  event.add('gtceu:chondrite_vein', vein => {
    vein.weight(100);
    vein.clusterSize(50);
    vein.density(0.375);
    vein.discardChanceOnAirExposure(1);

    vein.layer('stone');
    vein.dimensions('minecraft:overworld');
    vein.biomes('#minecraft:is_overworld');

    vein.heightRangeUniform(10, 100);

    vein.classicVeinGenerator(generator => generator
      .primary(l => l.mat(GTMaterials.get('chondrite')).size(6))
      .secondary(l => l.mat(GTMaterials.get('cobalt_tungsten')).size(4))
      .between(l => l.mat(GTMaterials.get('eikon_metal')).size(3))
      .sporadic(l => l.mat(GTMaterials.get('blood_starved_mithril')))
    );

    vein.surfaceIndicatorGenerator(indicator => indicator
      .surfaceRock(GTMaterials.get('chondrite'))
      .placement('above')
      .density(0.375)
      .radius(7)
    );
  });

  // 偏属性クリスタル鉱脈
  event.add('gtceu:element_crystal_vein_ow', vein => {
    vein.weight(160);
    vein.clusterSize(60);
    vein.density(0.4);
    vein.discardChanceOnAirExposure(0);

    vein.layer('stone');
    vein.dimensions('minecraft:overworld');
    vein.biomes('#minecraft:is_overworld');

    vein.heightRangeUniform(40, 130);

    vein.dikeVeinGenerator(generator => generator
      .withBlock(GTMaterials.get('ice_gem'), 1, 40, 80)
      .withBlock(GTMaterials.get('water_gem'), 1, 40, 100)
      .withBlock(GTMaterials.get('earth_gem'), 2, 40, 120)
      .withBlock(GTMaterials.get('wind_gem'), 2, 50, 130)
      .withBlock(GTMaterials.get('lightning_gem'), 3, 70, 130)
      .withBlock(GTMaterials.get('fire_gem'), 3, 90, 130)
    );
  });
});

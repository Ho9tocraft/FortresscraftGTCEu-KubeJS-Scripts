// Elements Duplicates
ServerEvents.recipes(event => {
  const {
    assembly_line: AssemblyLine,
    matter_fabricator: MatterFabricator,
    replication_chamber: ReplicationChamber,
  } = event.recipes.gtceu;

  /**
   * @type {Array<{type: 'item' | 'fluid', elem: string, matter: number}>}
   * matter: 原子量
   */
  const FGTCEuDuplicatableElements = [
    { type: 'item', elem: 'gtceu:lithium', matter: 7 },
    { type: 'item', elem: 'gtceu:beryllium', matter: 9 },
    { type: 'fluid', elem: 'gtceu:neon', matter: 20 },
    { type: 'fluid', elem: 'gtceu:argon', matter: 40 },
    { type: 'item', elem: 'gtceu:vanadium', matter: 51 },
    { type: 'item', elem: 'gtceu:chromium', matter: 52 },
    { type: 'item', elem: 'gtceu:gallium', matter: 70 },
    { type: 'fluid', elem: 'gtceu:krypton', matter: 84 },
    { type: 'fluid', elem: 'gtceu:xenon', matter: 131 },
    { type: 'fluid', elem: 'gtceu:radon', matter: 222 },
    { type: 'item', elem: 'gtceu:abyssal', matter: 4250 },
    { type: 'item', elem: 'gtceu:durium', matter: 5250 },
  ];

  // 本体

  // マター生成
  MatterFabricator('matter_fabrication')
    .circuit(1)
    .outputFluids(Fluid.of('gtceu:uu_matter', 100))
    .duration(800)
    .EUt(GTValues.VA[GTValues.LuV]);

  // 元素生成
  FGTCEuDuplicatableElements.forEach(element => {
    const { type, elem: target, matter: amount } = element;
    let outputByproduct;
    if (amount <= 56) outputByproduct = Item.of('gtceu:ash_dust', 4); // ～鉄
    else if (amount <= 244) outputByproduct = Item.of('gtceu:dark_ash_dust', 4); // ～プルトニウム
    else outputByproduct = Item.of('gtceu:naquadria_dust', 8); // アメリシウム以上のやべーやつら

    switch (type) {
      case 'fluid':
        ReplicationChamber(`replication_${target.split(':')[1]}`)
          .inputFluids(Fluid.of('gtceu:uu_matter', amount), Fluid.of('gtceu:helium_plasma', amount * 500))
          .notConsumableFluid(Fluid.of(target, 1000))
          .outputFluids(Fluid.of(target, 1000))
          .chancedOutput(outputByproduct, 1000, 500)
          .duration(1200)
          .EUt(GTValues.VA[GTValues.UV]);
        break;
      case 'item':
        ReplicationChamber(`replication_${target.split(':')[1]}`)
          .notConsumable(Item.of(`${target}_dust`, 1))
          .inputFluids(Fluid.of('gtceu:uu_matter', amount), Fluid.of('gtceu:helium_plasma', amount * 500))
          .itemOutputs(Item.of(`${target}_dust`, 1))
          .chancedOutput(outputByproduct, 1000, 500)
          .duration(1200)
          .EUt(GTValues.VA[GTValues.UV]);
        break;
    }
  });
});

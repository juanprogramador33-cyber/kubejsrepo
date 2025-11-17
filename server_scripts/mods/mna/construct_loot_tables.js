ServerEvents.tags('item', tag => {
    tag.add('mna:constructs/mining_overworld_common', [
        'mekanism:raw_lead',
        'mekanism:raw_tin',
        'mekanism:raw_osmium',
        'immersiveengineering:raw_nickel',
        'immersiveengineering:raw_bauxite',
        'create:raw_zinc',
    ])
    tag.add('mna:constructs/mining_overworld_rare', [
        'mekanism:raw_uranium',
        'rftoolsbase:dimensionalshard',
    ])

    tag.add('mna:constructs/mining_end_rare', ['rftoolsbase:dimensionalshard'])
    tag.add('mna:constructs/mining_nether_rare', [
        'rftoolsbase:dimensionalshard',
    ])

    // tag.add('mna:constructs/adventure_overworld_common', [])
    // tag.add('mna:constructs/adventure_end_common', [])
    // tag.add('mna:constructs/adventure_nether_common', [])
})

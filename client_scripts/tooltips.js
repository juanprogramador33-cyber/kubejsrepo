let withComma = i => i.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')

ItemEvents.tooltip(event => {
    //Compressium
    for (let i = 1; i <= 9; i++) {
        event.add(
            RegExp(`compressium.*_${i}`),
            Text.gray(`Holds ${withComma(Math.pow(9, i))}`)
        )
    }

    event.addAdvanced('naturesaura:effect_powder', (item, advanced, text) => {
        const type = item?.nbt?.effect

        if (type == 'naturesaura:ore_spawn') {
            text.add(Text.aqua('Enables "Mineral Emassing"'))
        } else if (type == 'naturesaura:plant_boost') {
            text.add(Text.red('Prevents "Vegetational Increase"'))
        } else if (type == 'naturesaura:animal') {
            text.add(Text.aqua('Enables "Increase of Fertility"'))
        } else if (type == 'naturesaura:cache_recharge') {
            text.add(Text.red('Prevents "Natural Storage"'))
        } else if (type == 'naturesaura:nether_grass') {
            text.add(Text.red('Prevents "Crimson Overgrowth"'))
        }
    })

    event.addAdvanced('naturesaura:aura_bottle', (item, advanced, text) => {
        const type = item?.nbt?.stored_type
        text.add(Text.gray('Contains Aura from:'))
        if (type == 'naturesaura:overworld') {
            text.add(Text.green('• Overworld'))
        } else if (type == 'naturesaura:nether') {
            text.add(Text.red('• Nether'))
        } else if (type == 'naturesaura:end') {
            text.add(Text.lightPurple('• End'))
        } else if (type == 'naturesaura:other') {
            text.add(Text.gold('• Other'))
        } else {
            text.add(Text.gray('• Unknown'))
        }
    })

    event.addAdvanced('soulshards:soul_shard', (item, advanced, text) => {
        const kills = item?.nbt?.binding?.kills

        let tier =
            kills >= 1024
                ? 5
                : kills >= 512
                ? 4
                : kills >= 256
                ? 3
                : kills >= 128
                ? 2
                : kills >= 64
                ? 1
                : 0

        if (tier == 0) {
            text.add(Text.red("• Can't spawn mobs until tier 1!"))
            return
        }

        let checksPlayer = [1, 2, 3].includes(tier)
        let checksLight = [1, 2, 3, 4].includes(tier)
        let checksRedstone = tier == 5

        let spawnCount =
            tier == 1
                ? 2
                : tier == 2
                ? 4
                : tier == 3
                ? 4
                : tier == 4
                ? 4
                : tier == 5
                ? 6
                : 0

        let cooldown =
            tier == 1
                ? 400
                : tier == 2
                ? 200
                : tier == 3
                ? 100
                : tier == 4
                ? 100
                : tier == 5
                ? 40
                : 0

        if (checksLight) {
            text.add(Text.red('• Checks light'))
        } else {
            text.add(Text.gold("• Doesn't check light"))
        }

        if (checksPlayer) {
            text.add(Text.red('• Needs player nearby'))
        } else {
            text.add(Text.gold("• Doesn't need player"))
        }

        if (checksRedstone) {
            text.add(Text.gold('• Can be disabled with Redstone'))
        }

        text.add(Text.gold(`• Spawns ${spawnCount}`))
        text.add(Text.gold(`• Cooldown is ${cooldown}t`))
    })

    for (let item of global.removedBecauseBugged) {
        event.add(item, Text.red('Item disabled due to bugs'))
    }

    event.add(
        'mekanismgenerators:solar_generator',
        Text.green('Generates 17.6 FE/t')
    )
    event.add(
        'mekanismgenerators:advanced_solar_generator',
        Text.green('Generates 105.6 FE/t')
    )

    let moreSolars = [
        ['advanced', 52.8],
        ['hybrid', 158.4],
        ['ultimate_hybrid', 475.2],
        ['quantum', 1425.6],
        ['spectral', 4276.8],
        ['singular', 12830.4],
        ['light_absorbing', 38491.2],
        ['photonic', 115473.6],
        ['creative', 346420.8],
    ]
    for (let [tier, amount] of moreSolars) {
        event.add(
            `solarpanels:${tier}_solar_panel`,
            Text.green(`Generates ${withComma(amount)} FE/t`)
        )
    }

    event.add(
        'advancedperipherals:inventory_manager',
        Text.red('Disabled to prevent stealing from Schools')
    )

    event.add('mna:pedestal', [
        'For information on what "Pedestal Charging" is,',
        'see the "Mana Crystal" quest',
    ])

    event.add(
        [
            'mna:hellfire_trident',
            'mna:demon_armor_head',
            'mna:demon_armor_chest',
            'mna:demon_armor_leggings',
            'mna:demon_armor_boots',
            'mna:hellfire_staff',
            'mna:emberglow_bracelet',
            'kubejs:demons_backdraft_spell',
            'kubejs:demons_crucible_spell',
            'kubejs:demons_cauterize_spell',
            'kubejs:demons_explosion_spell',
            'kubejs:demons_nethergate_spell',
            'kubejs:demons_absorption_spell',
            'kubejs:demons_flame_cloak_spell',
            'kubejs:demons_life_tap_spell',
            'kubejs:demons_living_bomb_spell',
        ],
        Text.of('Part of the faction ').append(
            Text.of('The Demons of the Nether').color(Color.RED)
        )
    )

    event.add(
        [
            'mna:eldrin_bracelet',
            'mna:eldrin_sight_unguent',
            'mna:arcane_crown',
            'mna:council_armor_head',
            'mna:council_armor_chest',
            'mna:council_armor_leggings',
            'mna:council_armor_boots',
            'kubejs:wizards_animus_spell',
            'kubejs:wizards_arcane_damage_spell',
            'kubejs:wizards_eldrin_flight_spell',
            'kubejs:wizards_recall_spell',
            'kubejs:wizards_shield_spell',
            'kubejs:wizards_amplify_magic_spell',
            'kubejs:wizards_dampen_magic_spell',
            'kubejs:wizards_mana_shield_spell',
            'kubejs:wizards_mana_transfer_spell',
        ],
        Text.of('Part of the faction ').append(
            Text.of('The Ancient Council of Wizards').color(Color.DARK_AQUA)
        )
    )

    event.add(
        [
            'mna:trickery_bracelet',
            'mna:spectral_elytra',
            'mna:fey_armor_head',
            'mna:fey_armor_chest',
            'mna:fey_armor_leggings',
            'mna:fey_armor_boots',
            'kubejs:faerie_briarthorn_barrier_spell',
            'kubejs:faerie_confuse_spell',
            'kubejs:faerie_decoy_spell',
            'kubejs:faerie_sunder_spell',
            'kubejs:faerie_wind_shear_spell',
            'kubejs:faerie_greater_invisibility_spell',
            'kubejs:faerie_heal_spell',
            'kubejs:faerie_mind_control_spell',
        ],
        Text.of('Part of the faction ').append(
            Text.of('The Faerie Courts').color(Color.GREEN)
        )
    )

    event.add(
        [
            'mna:coffin',
            'mna:bone_ring',
            'mna:cowl_of_consumption',
            'mna:bone_armor_head',
            'mna:bone_armor_chest',
            'mna:bone_armor_leggings',
            'mna:bone_armor_boots',
            'kubejs:undead_insect_swarm_spell',
            'kubejs:undead_mind_vision_spell',
            'kubejs:undead_purge_spell',
            'kubejs:undead_summon_skeletal_horse_spell',
            'kubejs:undead_fossilize_spell',
            'kubejs:undead_mist_form_spell',
            'kubejs:undead_sacrifice_spell',
            'kubejs:undead_posession_spell',
        ],
        Text.of('Part of the faction ').append(
            Text.of('The Undead').color(Color.GRAY)
        )
    )

    const mnaArmorTorsos = [
        ['wood', 2, 0],
        ['stone', 3, 0],
        ['iron', 8, 3],
        ['gold', 4, 0],
        ['diamond', 6, 1],
        ['obsidian', 5, 0],
    ]

    for (let [material, armor, toughness] of mnaArmorTorsos) {
        event.add(`mna:constructs/construct_armor_torso_${material}`, [
            `• Armor: ${armor}`,
            `• Toughness: ${toughness}`,
        ])
    }

    const mnaCannonArms = [
        ['wood', 3],
        ['stone', 5],
        ['iron', 7],
        ['gold', 10],
        ['diamond', 15],
        ['obsidian', 20],
    ]

    for (let [material, damage] of mnaCannonArms) {
        for (let arm of ['left', 'right']) {
            event.add(
                `mna:constructs/construct_mana_cannon_${arm}_${material}`,
                `• Damage: ${damage}`
            )
        }
    }

    const mnaManaTorso = [
        ['wood', 500],
        ['stone', 500],
        ['iron', 400],
        ['gold', 4000],
        ['diamond', 2000],
        ['obsidian', 1000],
    ]

    for (let [material, mana] of mnaManaTorso) {
        event.add(
            `mna:constructs/construct_mana_torso_${material}`,
            `• Mana: ${mana}`
        )
    }

    const mnaShieldArms = [
        ['wood', 3, 0],
        ['stone', 4, 0],
        ['iron', 8, 3],
        ['gold', 3, 0],
        ['diamond', 6, 1],
        ['obsidian', 5, 0],
    ]

    for (let [material, armor, toughness] of mnaShieldArms) {
        for (let arm of ['left', 'right']) {
            event.add(
                `mna:constructs/construct_shield_arm_${arm}_${material}`,
                [`• Armor: ${armor}`, `• Toughness: ${toughness}`]
            )
        }
    }

    const mnaSmartHeads = [
        ['wood', 8],
        ['stone', 12],
        ['iron', 16],
        ['gold', 20],
        ['diamond', 30],
        ['obsidian', 50],
    ]

    for (let [material, smartness] of mnaSmartHeads) {
        event.add(
            `mna:constructs/construct_smart_head_${material}`,
            `• Intelligence: ${smartness}`
        )
    }
})

let factionSpells = [
    [
        'wizards',
        [
            [
                'animus',
                'Brings a block to life for a short time.\n\nIt attacks enemies, then turns back into a block.',
            ],
            [
                'arcane_damage',
                'Damages the target, and drains their Mana.\n\nDouble damage to summoned creatures.',
            ],
            [
                'eldrin_flight',
                'Sends the target flying towards the Eldrin\nWellspring they are looking at.',
            ],
            [
                'recall',
                'Teleports the target to the location set\nby their held Rune of Marking',
            ],
            ['shield', 'Creates a barrier around the target'],
            [
                'amplify_magic',
                "Increases the target's Mana regeneration,\nbut also increases incoming magic damage",
            ],
            [
                'dampen_magic',
                "Decreases the target's Mana regeneration,\nbut also decreases incoming magic damage",
            ],
            ['mana_shield', 'Creates a shield around the target'],
            ['mana_transfer', 'Transfers Mana from the user to the target'],
        ],
    ],
    [
        'demons',
        [
            [
                'backdraft',
                'When cast on a burning target,\nends the fire and deals damage\nbased on the remaining burn time.\n\nAlso spreads the fire to nearby targets.',
            ],
            [
                'crucible',
                'Smelts the target block.\n\nIf used on an entity, smelts their held item.',
            ],
            ['cauterize', 'Damages, then heals, the target.'],
            ['explosion', 'Explodes. Duh.'],
            [
                'nethergate',
                'Teleports the target (which must be the caster)\nto/from the Nether.',
            ],
            ['absorption', 'Grants the target Absorption.'],
            ['flame_cloak', 'Reduces incoming fire damage. Burns attackers.'],
            ['life_tap', 'Damages the target, heals the caster'],
            [
                'living_bomb',
                'Deals repeated fire damage on the target.\n\nIf they die while the spell is active,\nthey explode.\n\nAnything hit by this gets Living\nBomb as well.',
            ],
        ],
    ],
    [
        'faerie',
        [
            [
                'briarthorn_barrier',
                'Protects the target from\nphysical attacks and thorny blocks,\nand damages attackers.',
            ],
            [
                'confuse',
                'Causes the target to attack nearby entities at random.',
            ],
            [
                'decoy',
                'Creates a clone of the caster,\nwhich runs forward and draws attention.',
            ],
            ['sunder', "Reduces the target's armor."],
            ['wind_shear', 'Shoots a damaging projectile.'],
            [
                'greater_invisibility',
                'Makes the target, as well as their\narmor and items, invisible.',
            ],
            ['heal', 'Heals living targets, damages undead targets.'],
            [
                'mind_control',
                'Causes the target to ally itself with the caster.',
            ],
        ],
    ],
    [
        'undead',
        [
            ['insect_swarm', 'Summons insects to protect the caster.'],
            [
                'mind_vision',
                'Allows the caster to see through the eyes of the target.',
            ],
            [
                'purge',
                'Removes buffs from the target, dealing dammage for each one.',
            ],
            ['summon_skeletal_horse', 'Summons a skeletal horse.'],
            [
                'fossilize',
                'All incoming damage gets set to 2 hearts,\nregardless of the original value.',
            ],
            [
                'mist_form',
                "Allows the target to\nfly, pass through non-solid\nblocks, and take reduced damage.\n\nCan't interact with\nblocks, and water is damaging.",
            ],
            ['sacrifice', 'Kills the target summon,\nand heals the summoner.'],
            [
                'posession',
                'Take over the mind of the target,\nand control their actions.\n\nSome mobs have special\nabilities on left-click.',
            ],
        ],
    ],
]

StartupEvents.registry('item', (item) => {
    item.create('modpack_logo')
        .rarity('epic')
        .texture('ftbuniversity:items/crest')

    for (const [faction, spells] of factionSpells) {
        for (const [spell, description] of spells) {
            let name = spell
                .split('_')
                .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                .join(' ')

            item.create(`${faction}_${spell}_spell`)
                .displayName(name)
                .texture(`ftbuniversity:items/spells/${spell}`)
                .tooltip(Text.of(description).color(Color.GRAY))
        }
    }
})

StartupEvents.registry('block', (block) => {
    block.create('leave_school', 'detector').detectorId('leave_school')
})

// priority: 999

function getCustomItems() {
    const customItems = [
        Item.of(
            'akashictome:tome',
            '{"akashictome:data":{advancedperipherals:{Count:1b,id:"patchouli:guide_book",tag:{"patchouli:book":"advancedperipherals:manual"}},ae2:{Count:1b,id:"ae2:guide"},alexsmobs:{Count:1b,id:"alexsmobs:animal_dictionary"},apotheosis:{Count:1b,id:"patchouli:guide_book",tag:{"patchouli:book":"apotheosis:apoth_chronicle"}},ars_nouveau:{Count:1b,id:"ars_nouveau:worn_notebook"},botania:{Count:1b,id:"botania:lexicon"},engineersdecor:{Count:1b,id:"patchouli:guide_book",tag:{"patchouli:book":"engineersdecor:engineersdecor_manual"}},evilcraft:{Count:1b,id:"evilcraft:origins_of_darkness"},ftbquests:{Count:1b,id:"ftbquests:book"},hexcasting:{Count:1b,id:"patchouli:guide_book",tag:{"patchouli:book":"hexcasting:thehexbook"}},immersiveengineering:{Count:1b,id:"immersiveengineering:manual"},integratedtunnels:{Count:1b,id:"integrateddynamics:on_the_dynamics_of_integration",tag:{"akashictome:displayName":{text:\'{"translate":"item.integrateddynamics.on_the_dynamics_of_integration"}\'},"akashictome:is_morphing":1b,display:{Name:\'{"translate":"akashictome.sudo_name","with":[{"color":"green","translate":"item.integrateddynamics.on_the_dynamics_of_integration"}]}\'}}},laserio:{Count:1b,id:"patchouli:guide_book",tag:{"patchouli:book":"laserio:laseriobook"}},littlelogistics:{Count:1b,id:"patchouli:guide_book",tag:{"patchouli:book":"littlelogistics:guide"}},modularrouters:{Count:1b,id:"patchouli:guide_book",tag:{"patchouli:book":"modularrouters:book"}},naturesaura:{Count:1b,id:"patchouli:guide_book",tag:{"patchouli:book":"naturesaura:book"}},pneumaticcraft:{Count:1b,id:"patchouli:guide_book",tag:{"patchouli:book":"pneumaticcraft:book"}},rftoolsbase:{Count:1b,id:"rftoolsbase:manual",tag:{"akashictome:displayName":{text:\'{"translate":"item.rftoolsbase.manual"}\'},"akashictome:is_morphing":1b,display:{Name:\'{"translate":"akashictome.sudo_name","with":[{"color":"green","translate":"item.rftoolsbase.manual"}]}\'}}},statues:{Count:1b,id:"patchouli:guide_book",tag:{"patchouli:book":"statues:statues"}}},"akashictome:is_morphing":1b}'
        ),
        Item.of(
            'tetra:modular_sword',
            '{Damage:0,id:"5fc9fae8-6c21-4cb0-a465-f039ee94c800","sword/basic_hilt_material":"basic_hilt/stick","sword/blade":"sword/stonecutter","sword/hilt":"sword/basic_hilt","sword/stonecutter_material":"stonecutter/stonecutter"}'
        ),
        Item.of(
            'tetra:modular_single',
            '{Damage:0,id:"a6fba635-4540-4c6e-8719-b097e9a49cf4","single/basic_handle_material":"basic_handle/stick","single/earthpiercer_material":"earthpiercer/earthpiercer","single/handle":"single/basic_handle","single/head":"single/earthpiercer"}'
        ),

        // Hex Casting

        // Basics
        Item.of(
            'hexcasting:scroll_small',
            '{RepairCost:0,display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pushes the caster as","italic":false,"color":"gray"}]\',\'[{"text":"an Entity to the Stack","italic":false,"color":"gray"}]\'],Name:\'{"text":"Mind\\\'s Reflection"}\'},pattern:{angles:[B;5B,4B,5B],start_dir:0b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops an Entity and","italic":false,"color":"gray"}]\',\'[{"text":"pushes its eye position Vector","italic":false,"color":"gray"}]\'],Name:\'{"text":"Compass\\\' Purification"}\'},pattern:{angles:[B;4B,4B],start_dir:1b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops an Entity, and","italic":false,"color":"gray"}]\',\'[{"text":"pushes its foot location Vector","italic":false,"color":"gray"}]\'],Name:\'{"text":"Compass\\\' Purification II"}\'},pattern:{angles:[B;2B,2B],start_dir:0b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{RepairCost:0,display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops an entity and pushes","italic":false,"color":"gray"}]\',\'[{"text":"the direction it\\\'s looking","italic":false,"color":"gray"}]\',\'[{"text":"as a Vector","italic":false,"color":"gray"}]\'],Name:\'{"text":"Alidade\\\'s Purification"}\'},pattern:{angles:[B;0B,4B],start_dir:0b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops a position Vector and a","italic":false,"color":"gray"}]\',\'[{"text":"direction Vector, and pushes","italic":false,"color":"gray"}]\',\'[{"text":"the location Vector of the first","italic":false,"color":"gray"}]\',\'[{"text":"block in that direction","italic":false,"color":"gray"}]\'],Name:\'{"text":"Archer\\\'s Distillation"}\'},pattern:{angles:[B;0B,5B,4B,4B,0B,2B,2B],start_dir:1b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{RepairCost:0,display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops a location Vector and","italic":false,"color":"gray"}]\',\'[{"text":"a look-direction Vector, and","italic":false,"color":"gray"}]\',\'[{"text":"pushes the side of the block","italic":false,"color":"gray"}]\',\'[{"text":"that\\\'s being aimed at","italic":false,"color":"gray"}]\'],Name:\'{"text":"Architect\\\'s Distillation"}\'},pattern:{angles:[B;0B,5B,4B,4B,0B,2B,2B],start_dir:1b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{RepairCost:0,display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops a location Vector and","italic":false,"color":"gray"}]\',\'[{"text":"a look-direction Vector, and","italic":false,"color":"gray"}]\',\'[{"text":"pushes the Entity being looked at","italic":false,"color":"gray"}]\'],Name:\'{"text":"Scout\\\'s Distillation"}\'},pattern:{angles:[B;0B,1B,4B,5B,4B],start_dir:1b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops an Entity, and pushes","italic":false,"color":"gray"}]\',\'[{"text":"its height as a Number","italic":false,"color":"gray"}]\'],Name:\'{"text":"Stadiometer\\\'s Purification"}\'},pattern:{angles:[B;4B,0B,5B],start_dir:0b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops an Entity, and pushes","italic":false,"color":"gray"}]\',\'[{"text":"a Vector of its movement, with","italic":false,"color":"gray"}]\',\'[{"text":"magnitude matching speed","italic":false,"color":"gray"}]\'],Name:\'{"text":"Pace Purification"}\'},pattern:{angles:[B;0B,5B],start_dir:1b}}'
        ),
        // Constants
        Item.of(
            'hexcasting:scroll_small',
            '{RepairCost:0,display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pushes a Vector of [0,1,0].","italic":false,"color":"gray"}]\',\'[{"text":"For example, when used as a","italic":false,"color":"gray"}]\',\'[{"text":"look-direction Vector, this points up","italic":false,"color":"gray"}]\'],Name:\'{"text":"[0,1,0] Vector"}\'},pattern:{angles:[B;5B,5B,5B,5B,5B,1B,0B],start_dir:5b}}'
        ),
        // Stack manipulation
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops the top iota","italic":false,"color":"gray"}]\',\'[{"text":"Basically, an \\\\"undo\\\\"","italic":false,"color":"gray"}]\'],Name:\'{"text":"Novice\\\'s Gambit"}\'},pattern:{angles:[B;4B],start_dir:1b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Swaps the top two iotas","italic":false,"color":"gray"}]\'],Name:\'{"text":"Jester\\\'s Gambit"}\'},pattern:{angles:[B;4B,4B,0B,2B,2B],start_dir:1b}}'
        ),
        // Math
        // Item.of(
        //     'hexcasting:scroll_small',
        //     '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Adds either:","italic":false,"color":"gray"}]\',\'[{"text":"• Two Numbers","italic":false,"color":"gray"}]\',\'[{"text":"• A Number to a Vector\'s elements","italic":false,"color":"gray"}]\',\'[{"text":"• Two Vectors","italic":false,"color":"gray"}]\'],Name:\'{"text":"Additive Distillation"}\'},pattern:{angles:[B;0B,4B,4B,0B],start_dir:0b}}'
        // ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Subtracts either","italic":false,"color":"gray"}]\',\'[{"text":"• Two Numbers","italic":false,"color":"gray"}]\',\'[{"text":"• A Number from a Vector\\\'s elements","italic":false,"color":"gray"}]\',\'[{"text":"• Two Vectors","italic":false,"color":"gray"}]\'],Name:\'{"text":"Subtractive Distillation"}\'},pattern:{angles:[B;0B,2B,2B,0B],start_dir:5b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Multiplies either","italic":false,"color":"gray"}]\',\'[{"text":"• Two Numbers","italic":false,"color":"gray"}]\',\'[{"text":"• A Number and a Vector","italic":false,"color":"gray"}]\',\'[{"text":"• Dot product of two Vectors","italic":false,"color":"gray"}]\'],Name:\'{"text":"Multiplicative Distillation"}\'},pattern:{angles:[B;0B,4B,5B,4B,0B],start_dir:2b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Either","italic":false,"color":"gray"}]\',\'[{"text":"• Divides the first Number by the second","italic":false,"color":"gray"}]\',\'[{"text":"• Divides the Vector\\\'s components by the Number","italic":false,"color":"gray"}]\',\'[{"text":"• Performs a cross product of two Vectors","italic":false,"color":"gray"}]\'],Name:\'{"text":"Division Distillation"}\'},pattern:{angles:[B;0B,2B,1B,2B,0B],start_dir:0b}}'
        ),
        // Entities
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops a location Vector and","italic":false,"color":"gray"}]\',\'[{"text":"pushes the first Entity there","italic":false,"color":"gray"}]\'],Name:\'{"text":"Entity Purification"}\'},pattern:{angles:[B;5B,5B,5B,5B,5B,2B,4B,5B,4B],start_dir:2b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops a location Vector and","italic":false,"color":"gray"}]\',\'[{"text":"a Number, and pushes a","italic":false,"color":"gray"}]\',\'[{"text":"list of Entities within that","italic":false,"color":"gray"}]\',\'[{"text":"distance from the location","italic":false,"color":"gray"}]\'],Name:\'{"text":"Zone Distillation: Any"}\'},pattern:{angles:[B;5B,5B,5B,5B,5B,0B,2B,1B,2B],start_dir:2b}}'
        ),
        // Patterns as iotas
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops a location Vector and","italic":false,"color":"gray"}]\',\'[{"text":"a Number, and pushes a","italic":false,"color":"gray"}]\',\'[{"text":"list of Entities within that","italic":false,"color":"gray"}]\',\'[{"text":"distance from the location","italic":false,"color":"gray"}]\'],Name:\'{"text":"Zone Distillation: Any"}\'},pattern:{angles:[B;5B,5B,5B,5B,5B,0B,2B,1B,2B],start_dir:2b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Begins a pattern list.","italic":false,"color":"gray"}]\',\'[{"text":"All patterns drawn after are added to it,","italic":false,"color":"gray"}]\',\'[{"text":"until Retrospection is drawn.","italic":false,"color":"gray"}]\'],Name:\'{"text":"Introspection"}\'},pattern:{angles:[B;5B,5B,5B],start_dir:4b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Ends the pattern list started","italic":false,"color":"gray"}]\',\'[{"text":"by Introspection, pushing the list","italic":false,"color":"gray"}]\'],Name:\'{"text":"Retrospection"}\'},pattern:{angles:[B;1B,1B,1B],start_dir:1b}}'
        ),
        // Reading and Writing
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Copies the iota from the","italic":false,"color":"gray"}]\',\'[{"text":"item in your other hand, and","italic":false,"color":"gray"}]\',\'[{"text":"pushes it","italic":false,"color":"gray"}]\'],Name:\'{"text":"Scribe\\\'s Reflection"}\'},pattern:{angles:[B;4B,5B,5B,5B,5B,5B],start_dir:1b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops an iota, and copies","italic":false,"color":"gray"}]\',\'[{"text":"it to the item in your other hand","italic":false,"color":"gray"}]\'],Name:\'{"text":"Scribe\\\'s Gambit"}\'},pattern:{angles:[B;2B,1B,1B,1B,1B,1B],start_dir:1b}}'
        ),
        // Spells
        Item.of(
            'hexcasting:scroll_small',
            '{RepairCost:0,display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops either a dropped item Entity, or","italic":false,"color":"gray"}]\',\'[{"text":"the location Vector of a block,","italic":false,"color":"gray"}]\',\'[{"text":"then smelts it","italic":false,"color":"gray"}]\'],Name:\'{"text":"Cast Smelt Spell"}\'},pattern:{angles:[B;0B,5B,5B,5B,0B,5B,5B,4B,2B,4B,2B],start_dir:1b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{RepairCost:0,display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops a location Vector, and","italic":false,"color":"gray"}]\',\'[{"text":"either places a water source or","italic":false,"color":"gray"}]\',\'[{"text":"fills a tank with up to 1000mb of water","italic":false,"color":"gray"}]\'],Name:\'{"text":"Cast Water Spell"}\'},pattern:{angles:[B;4B,5B,4B,0B,5B,4B,2B,4B,5B],start_dir:2b}}'
        ),
        Item.of(
            'hexcasting:scroll_small',
            '{RepairCost:0,display:{Lore:[\'[{"text":"","italic":false,"color":"gray"}]\',\'[{"text":"Pops a location Vector and,","italic":false,"color":"gray"}]\',\'[{"text":"if there\\\'s a sapling there,","italic":false,"color":"gray"}]\',\'[{"text":"grows an Edified Tree","italic":false,"color":"gray"}]\'],Name:\'{"text":"Cast Edify Sapling Spell"}\'},pattern:{angles:[B;0B,5B,4B,5B,0B,2B],start_dir:0b}}'
        ),

        // Mana and Artifice
        Item.of(
            'mna:rune_earth',
            '{display:{Name:\'{"color":"gray","translate":"enchantment.mna.bouncing"}\'}}'
        ).enchant('mna:bouncing', 1),
        Item.of(
            'mna:rune_air',
            '{display:{Name:\'{"color":"gray","extra":[{"text":" "},{"translate":"enchantment.level.1"}],"translate":"enchantment.mna.cloudstep"}\'}}'
        ).enchant('mna:cloudstep', 1),
        Item.of(
            'mna:rune_air',
            '{display:{Name:\'{"color":"gray","extra":[{"text":" "},{"translate":"enchantment.level.2"}],"translate":"enchantment.mna.cloudstep"}\'}}'
        ).enchant('mna:cloudstep', 2),
        Item.of(
            'mna:rune_air',
            '{display:{Name:\'{"color":"gray","extra":[{"text":" "},{"translate":"enchantment.level.3"}],"translate":"enchantment.mna.cloudstep"}\'}}'
        ).enchant('mna:cloudstep', 3),

        Item.of(
            'mna:rune_aura',
            '{display:{Name:\'{"color":"gray","translate":"enchantment.mna.aura-healing"}\'}}'
        ).enchant('mna:aura-healing', 1),
        Item.of(
            'mna:rune_aura',
            '{display:{Name:\'{"color":"gray","translate":"enchantment.mna.aura-depths"}\'}}'
        ).enchant('mna:aura-depths', 1),
        Item.of(
            'mna:rune_aura',
            '{display:{Name:\'{"color":"gray","translate":"enchantment.mna.aura-jumping"}\'}}'
        ).enchant('mna:aura-jumping', 1),
        Item.of(
            'mna:rune_aura',
            '{display:{Name:\'{"color":"gray","translate":"enchantment.mna.aura-running"}\'}}'
        ).enchant('mna:aura-running', 1),
        Item.of(
            'mna:rune_aura',
            '{display:{Name:\'{"color":"gray","translate":"enchantment.mna.aura-repair"}\'}}'
        ).enchant('mna:aura-repair', 1),
        Item.of(
            'mna:rune_aura',
            '{display:{Name:\'{"color":"gray","translate":"enchantment.mna.aura-pilgrim"}\'}}'
        ).enchant('mna:aura-pilgrim', 1),
        Item.of(
            'mna:rune_aura',
            '{display:{Name:\'{"color":"gray","translate":"enchantment.mna.aura-mining"}\'}}'
        ).enchant('mna:aura-mining', 1),
        Item.of(
            'mna:thaumaturgic_link',
            '{link_type:"structure",linked_position:"mna:faction/boss/cathedral"}'
        ),
        Item.of(
            'mna:thaumaturgic_link',
            '{link_type:"structure",linked_position:"mna:faction/boss/fey_tree"}'
        ),
        Item.of(
            'mna:thaumaturgic_link',
            '{link_type:"structure",linked_position:"mna:faction/boss/council_island"}'
        ),
        Item.of(
            'mna:thaumaturgic_link',
            '{link_type:"structure",linked_position:"mna:faction/boss/demon_arena"}'
        ),
        Item.of(
            'mna:thaumaturgic_compass',
            '{LodestoneDimension:"minecraft:overworld",LodestonePos:{X:-6896,Y:0,Z:-2336},LodestoneTracked:1b,tracking_key:"mna:faction/boss/council_island",tracking_mode:1b,tracking_type:1}'
        ),
        Item.of(
            'mna:thaumaturgic_compass',
            '{LodestoneDimension:"minecraft:overworld",LodestonePos:{X:-4176,Y:0,Z:-1840},LodestoneTracked:1b,tracking_key:"mna:faction/boss/fey_tree",tracking_mode:1b,tracking_type:1}'
        ),
        Item.of(
            'mna:thaumaturgic_compass',
            '{LodestoneDimension:"minecraft:overworld",LodestonePos:{X:-1264,Y:0,Z:-3680},LodestoneTracked:1b,tracking_key:"mna:faction/boss/cathedral",tracking_mode:1b,tracking_type:1}'
        ),
        Item.of(
            'mna:thaumaturgic_compass',
            '{LodestoneDimension:"minecraft:the_nether",LodestonePos:{X:-3520,Y:0,Z:960},LodestoneTracked:1b,tracking_key:"mna:faction/boss/demon_arena",tracking_mode:1b,tracking_type:1}'
        ),
    ]

    return customItems
}

// JEI does a bad job of showing items with NBT, so we're manually (read: automatically) adding them here
function getJeiOnlyItems() {
    const jeiOnlyItems = [
        Item.of('ae2:facade', '{item:"minecraft:stone"}'),
        Item.of(
            'tetra:modular_double',
            '{Damage:0,"double/basic_hammer_left_material":"basic_hammer/oak","double/basic_hammer_right_material":"basic_hammer/oak","double/basic_handle_material":"basic_handle/stick","double/handle":"double/basic_handle","double/head_left":"double/basic_hammer_left","double/head_right":"double/basic_hammer_right",id:"85eae421-c1e8-4f34-b9f6-00ecdc6228f4"}'
        ),
        Item.of(
            'tetra:modular_double',
            '{Damage:0,"double/basic_hammer_left_material":"basic_hammer/stone","double/basic_hammer_right_material":"basic_hammer/stone","double/basic_handle_material":"basic_handle/stick","double/handle":"double/basic_handle","double/head_left":"double/basic_hammer_left","double/head_right":"double/basic_hammer_right",id:"5e132b1f-f860-4244-b027-df75804ac097"}'
        ),
        Item.of(
            'tetra:modular_double',
            '{Damage:0,"double/basic_hammer_left_material":"basic_hammer/iron","double/basic_hammer_right_material":"basic_hammer/iron","double/basic_handle_material":"basic_handle/spruce","double/handle":"double/basic_handle","double/head_left":"double/basic_hammer_left","double/head_right":"double/basic_hammer_right",id:"2e064b20-ae8c-4c9b-97f1-dd68189d29d8"}'
        ),
        Item.of(
            'tetra:modular_double',
            '{Damage:0,"double/basic_hammer_left_material":"basic_hammer/blackstone","double/basic_hammer_right_material":"basic_hammer/blackstone","double/basic_handle_material":"basic_handle/spruce","double/handle":"double/basic_handle","double/head_left":"double/basic_hammer_left","double/head_right":"double/basic_hammer_right",id:"d604f4d0-c50e-4015-926b-3f7b007c36e7"}'
        ),
        Item.of(
            'tetra:modular_double',
            '{Damage:0,"double/basic_hammer_left_material":"basic_hammer/obsidian","double/basic_hammer_right_material":"basic_hammer/obsidian","double/basic_handle_material":"basic_handle/iron","double/handle":"double/basic_handle","double/head_left":"double/basic_hammer_left","double/head_right":"double/basic_hammer_right",id:"611bfca6-0e47-4668-b215-384b06057cc4"}'
        ),
        Item.of(
            'tetra:modular_double',
            '{Damage:0,"double/basic_hammer_left_material":"basic_hammer/netherite","double/basic_hammer_right_material":"basic_hammer/netherite","double/basic_handle_material":"basic_handle/forged_beam","double/handle":"double/basic_handle","double/head_left":"double/basic_hammer_left","double/head_right":"double/basic_hammer_right",id:"14aa886d-9c09-4f88-91fe-87b9ed6c59ee"}'
        ),
        Item.of(
            'tetra:modular_sword',
            '{Damage:0,HideFlags:1,honing_progress:305,id:"87f12176-abdd-4d89-a0a3-edd46f47f77d","sword/basic_hilt_material":"basic_hilt/stick","sword/blade":"sword/short_blade","sword/blade:arrested":0,"sword/hilt":"sword/basic_hilt","sword/hilt:basic_hilt/soot":0,"sword/short_blade_material":"short_blade/obsidian"}'
        ),
        Item.of(
            'tetra:modular_double',
            '{Damage:0,HideFlags:1,"double/basic_handle_material":"basic_handle/iron","double/butt_right_material":"butt/netherite","double/claw_left_material":"claw/netherite","double/handle":"double/basic_handle","double/head_left":"double/claw_left","double/head_right":"double/butt_right",honing_progress:365,id:"35d5e2f0-efff-42a6-9971-c0919f20aef5"}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{glyphs:[3,2,2,1],intricate:0b,key:"sword/sturdy_guard",material:1,ribbon:"bcb8b5",schematics:["tetra:sword/sturdy_guard"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{glyphs:[4,1,0,5],intricate:0b,key:"sword/throwing_knife",material:1,ribbon:"b8ced9",schematics:["tetra:sword/throwing_knife"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{glyphs:[8,9,10,5],intricate:0b,key:"sword/howling",material:1,ribbon:"faf396",schematics:["tetra:sword/howling"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{details:"warforge",glyphs:[6,7,11,7],intricate:0b,key:"warforge/adze",material:2,ribbon:"8559b3",schematics:["tetra:warforge/adze"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{details:"warforge",glyphs:[5,10,8,9],intricate:0b,key:"warforge/axe",material:2,ribbon:"b35973",schematics:["tetra:warforge/axe"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{details:"warforge",glyphs:[9,8,11,10],intricate:0b,key:"warforge/hammer",material:2,ribbon:"3d4299",schematics:["tetra:warforge/hammer"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{details:"warforge",glyphs:[6,11,8,7],intricate:0b,key:"warforge/pickaxe",material:2,ribbon:"508cb3",schematics:["tetra:warforge/pickaxe"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{details:"warforge",glyphs:[8,10,5,11],intricate:0b,key:"warforge/claw",material:2,ribbon:"1d262f",schematics:["tetra:warforge/claw"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{details:"warforge",glyphs:[10,7,9,5],intricate:0b,key:"warforge/hoe",material:2,ribbon:"93b350",schematics:["tetra:warforge/hoe"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{details:"warforge",glyphs:[5,9,6,10],intricate:0b,key:"warforge/sickle",material:2,ribbon:"d99e4c",schematics:["tetra:warforge/sickle"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{details:"warforge",glyphs:[11,5,8,9],intricate:0b,key:"warforge/butt",material:2,ribbon:"b33636",schematics:["tetra:warforge/butt"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:cut_efficiency"],glyphs:[4,0,3,5],intricate:0b,key:"cut_efficiency",material:0,ribbon:"6666ff"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:axe_efficiency"],glyphs:[0,1,3,3],intricate:0b,key:"axe_efficiency",material:0,ribbon:"66ff66"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:hammer_efficiency"],glyphs:[6,7,6,11],intricate:0b,key:"hammer_efficiency",material:0,ribbon:"ff6666"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:scale_expertise"],glyphs:[6,7,6,8],intricate:0b,key:"scale_expertise",material:0,ribbon:"75a03e"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:fabric_expertise"],glyphs:[5,3,6,4],intricate:0b,key:"fabric_expertise",material:0,ribbon:"ff3333"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:bone_expertise"],glyphs:[12,14,12,14],intricate:0b,key:"bone_expertise",material:0,ribbon:"fff193"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:skin_expertise"],glyphs:[0,1,1,1],intricate:0b,key:"skin_expertise",material:0,ribbon:"bf6930"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:fibre_expertise"],glyphs:[5,10,11,4],intricate:0b,key:"fibre_expertise",material:0,ribbon:"a88054"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:stone_expertise"],glyphs:[2],intricate:0b,key:"stone_expertise",material:0,ribbon:"9a9a9a"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:wood_expertise"],glyphs:[2,1,2,1],intricate:0b,key:"wood_expertise",material:0,ribbon:"bf934b"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:metal_expertise"],glyphs:[4,6,6,5],intricate:0b,key:"metal_expertise",material:0,ribbon:"ffffff"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{effects:["tetra:gem_expertise"],glyphs:[14,13,14,15],intricate:0b,key:"gem_expertise",material:0,ribbon:"2bffee"}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{glyphs:[15,14,15,15],intricate:1b,key:"hone/gild_1",material:2,ribbon:"c9ae69",schematics:["tetra:hone/gild_1"]}]}}'
        ),
        Item.of(
            'tetra:scroll_rolled',
            '{BlockEntityTag:{data:[{glyphs:[12,12,12,12],intricate:1b,key:"hone/gild_5",material:2,ribbon:"f2b313",schematics:["tetra:hone/gild_1","tetra:hone/gild_2","tetra:hone/gild_3","tetra:hone/gild_4","tetra:hone/gild_5"]}]}}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:brush_honey"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:brush_leaves"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:brush_twig"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:brush_feather"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:brush_wool"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:brush_wheat"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:brush_bare"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_bamboo"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_purpur"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_endstone"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_sponge"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_ice"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_prismarine"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_undead"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_obsidian"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_netherrack"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_reed"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_blaze"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_bone"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_stone"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_slime"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_metal_cobalt"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_metal_manyullyn"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_metal_ardite"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_metal_alubrass"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_metal_iron"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_metal_gold"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_metal_copper"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_metal_silver"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_head_wither"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_head_creeper"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_head_player"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_head_zombie"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_gem_quartz"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_gem_dark_power"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_head_skeleton"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_head_witherskeleton"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_gem_emerald"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_gem_diamond"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_gem_dark"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:cap_bare"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_wood"]}'
        ),
        Item.of(
            'evilcraft:broom_part',
            '{broom_parts_tag:["evilcraft:rod_bare"]}'
        ),
        Item.of('evilcraft:weather_container', '{weather:"RAIN"}'),
        Item.of('evilcraft:weather_container', '{weather:"LIGHTNING"}'),
        Item.of('evilcraft:weather_container', '{weather:"CLEAR"}'),
    ]

    return jeiOnlyItems
}

function getJeiItems() {
    const jeiItems = getCustomItems().concat(getJeiOnlyItems())

    return jeiItems
}

function getItemsToRemove() {
    const itemsToRemove = [/ae2:facade/]
    return itemsToRemove
}

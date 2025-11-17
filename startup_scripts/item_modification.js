ItemEvents.modification(event => {
    event.modify([/mna:mark/, 'mna:spell_part_thesis'], item => {
        item.fireResistant = true
    })
})

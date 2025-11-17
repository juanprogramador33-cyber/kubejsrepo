FTBSchools.enterSchool((event) => {
    // 5% chance
    if (Math.random() > 0.05) return

    const url = 'https://www.youtube.com/watch?v=2WPCLda_erI'

    event.player.tell(
        Text.of('You hear a faint sound in the distance...')
            .clickOpenUrl(url)
            .underlined()
            .aqua()
            .hover('Click!')
    )
})

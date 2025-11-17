// priority: 0

if (Platform.isLoaded('emi')) {
    ClientEvents.highPriorityAssets((event) => {
        const toAdd = []
        const toRemove = []
        const toFilter = []

        for (let itemStack of getCustomItems()) {
            if (typeof itemStack == 'undefined') {
                continue
            }

            let itemId = itemStack.getId()

            let itemString
            if (itemStack.nbtString) {
                itemString = `item:${itemId}${itemStack.nbtString}`
            } else {
                itemString = `item:${itemId}`
            }

            toAdd.push({
                stack: itemString,
            })
        }

        for (let itemStack of getItemsToRemove()) {
            if (itemStack instanceof RegExp) {
                toFilter.push(`/${itemStack.source}/`)
            } else {
                let itemId = itemStack.getId()

                let itemString
                if (itemStack.nbtString) {
                    itemString = `item:${itemId}${itemStack.nbtString}`
                } else {
                    itemString = `item:${itemId}`
                }

                toRemove.push(itemString)
            }
        }

        const theFile = {
            added: toAdd,
            removed: toRemove,
            filters: toFilter,
        }

        event.add('emi:index/stacks/custom', theFile)

        console.log(
            `EMI: Added ${toAdd.length} items, removed ${toRemove.length}, and filtered ${toFilter.length} items.`
        )

        console.log('The EMI json:\n' + JSON.stringify(theFile, null, 2))
    })
}

JEIEvents.addItems((event) => {
    event.add(getJeiItems())
})

JEIEvents.hideItems((event) => {
    event.hide(getItemsToRemove())
})

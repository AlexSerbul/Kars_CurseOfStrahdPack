Hooks.once('ready', () => {
  setTimeout(() => {
    game.modules.get('kars-3d-support')?.api?.registerAssets?.('kars-curse-of-strahd', {
      "strahd-von-zarovich": "Unique/StrahdvonZarovich.glb",
      "strahd-von-zarovich-idle": "Unique/StrahdvonZarovich.glb",
      "ireena-kolyana": "Unique/IreenaKolyana.glb",
      "ireena-kolyana-idle": "Unique/IreenaKolyana.glb",
      "ismark-kolyanovich": "Unique/IsmarkKolyanovich.glb",
      "ismark-kolyanovich-idle": "Unique/IsmarkKolyanovich.glb",
      "rouvy": "Players/Rouvy.glb",
      "rouvy-idle": "Players/Rouvy.glb",
      "rouvy-werewolf": "Players/RouvyWolf.glb",
      "rouvy-werewolf-idle": "Players/RouvyWolf.glb",
      "kael": "Players/Kael.glb",
      "kael-idle": "Players/Kael.glb"
    })
  }, 0)
})

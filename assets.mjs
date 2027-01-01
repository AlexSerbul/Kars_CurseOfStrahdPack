Hooks.once('ready', () => {
  setTimeout(() => {
    game.modules.get('kars-3d-support')?.api?.registerAssets?.('kars-curse-of-strahd', {
      "strahd-von-zarovich": "Unique/StrahdvonZarovich.glb",
      "strahd-von-zarovich-idle": "Unique/StrahdvonZarovich.glb",
      "ireena-kolyana": "Unique/IreenaKolyana.glb",
      "ireena-kolyana-idle": "Unique/IreenaKolyana.glb",
      "ismark-kolyanovich": "Unique/IsmarkKolyanovich.glb",
      "ismark-kolyanovich-idle": "Unique/IsmarkKolyanovich.glb",
      "beatrix": "Players/Beatrix.glb",
      "beatrix-idle": "Players/Beatrix.glb",
      "kael": "Players/Kael.glb",
      "kael-idle": "Players/Kael.glb",
      "rouvy": "Players/Rouvy.glb",
      "rouvy-idle": "Players/Rouvy.glb",
      "rouvy-werewolf": "Players/RouvyWolf.glb",
      "rouvy-werewolf-idle": "Players/RouvyWolf.glb",
      "lady-wachter": "Unique/LadyWachter.glb",
      "lady-wachter-idle": "Unique/LadyWachter.glb",
      "zombie-hollow": "Zombies/Hollow.glb",
      "zombie-hollow-idle": "Zombies/Hollow.glb",
      "zombie-warden": "Zombies/Warden.glb",
      "zombie-warden-idle": "Zombies/Warden.glb",
      "zombie-revenant": "Zombies/Revenant.glb",
      "zombie-revenant-idle": "Zombies/Revenant.glb",
      "zombie-raker": "Zombies/Raker.glb",
      "zombie-raker-idle": "Zombies/Raker.glb",
      "zombie-headsman": "Zombies/Headsman.glb",
      "zombie-headsman-idle": "Zombies/Headsman.glb",
      "zombie-bride": "Zombies/Bride.glb",
      "zombie-bride-idle": "Zombies/Bride.glb",
      "zombie-penitent": "Zombies/Penitent.glb",
      "zombie-penitent-idle": "Zombies/Penitent.glb",
      "zombie-widow": "Zombies/Widow.glb",
      "zombie-widow-idle": "Zombies/Widow.glb"
    })
  }, 0)
})

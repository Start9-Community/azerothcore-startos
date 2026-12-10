import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '#playerbots:16.0.0:11',
  releaseNotes: {
    en_US: `- Backups no longer include the game client data. After a restore, it is downloaded again on the first start.`,
    es_ES: `- Las copias de seguridad ya no incluyen los datos del cliente del juego. Tras una restauración, se descargan de nuevo en el primer inicio.`,
    de_DE: `- Backups enthalten die Spiel-Client-Daten nicht mehr. Nach einer Wiederherstellung werden sie beim ersten Start erneut heruntergeladen.`,
    pl_PL: `- Kopie zapasowe nie zawierają już danych klienta gry. Po przywróceniu są pobierane ponownie przy pierwszym uruchomieniu.`,
    fr_FR: `- Les sauvegardes n'incluent plus les données du client de jeu. Après une restauration, elles sont téléchargées à nouveau au premier démarrage.`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
    // Cross-flavor switch from the vanilla flavor (unflavored `16.x` versions).
    // No data movement is needed: the auth/world/character databases live in the
    // shared `main` volume and the fork's db-import applies its own schema on the
    // next boot (and creates acore_playerbots). Declared so StartOS offers the
    // in-place flavor switch.
    other: {
      ['^16']: {
        // vanilla -> playerbots
        up: async ({ effects }) => {},
        // playerbots -> vanilla: no-op by design. The acore_playerbots database
        // and any bot characters in acore_characters persist; the vanilla image
        // simply ignores them. They can be removed manually if desired.
        down: async ({ effects }) => {},
      },
    },
  },
}).satisfies('16.0.0:9')

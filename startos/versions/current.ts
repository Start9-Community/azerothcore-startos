import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '#playerbots:16.0.0:11',
  releaseNotes: {
    en_US: `- Backups skip the game client data. The first start after restoring a backup made with this release needs internet access to download the data again.`,
    es_ES: `- Las copias de seguridad omiten los datos del cliente del juego. El primer inicio tras restaurar una copia hecha con esta versión requiere acceso a Internet para volver a descargar esos datos.`,
    de_DE: `- Sicherungen lassen die Spiel-Client-Daten aus. Der erste Start nach der Wiederherstellung einer mit dieser Version erstellten Sicherung benötigt Internetzugang, um die Daten erneut herunterzuladen.`,
    pl_PL: `- Kopie zapasowe pomijają dane klienta gry. Pierwsze uruchomienie po przywróceniu kopii utworzonej w tej wersji wymaga dostępu do internetu, aby ponownie pobrać te dane.`,
    fr_FR: `- Les sauvegardes omettent les données du client de jeu. Le premier démarrage après la restauration d'une sauvegarde créée avec cette version nécessite un accès à Internet pour télécharger à nouveau ces données.`,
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

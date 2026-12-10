import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '16.0.0:9',
  releaseNotes: {
    en_US: 'Backups leave out the game client data. On first start after restoring one of these backups, the world server needs internet access to download the data again.',
    es_ES: 'Las copias de seguridad omiten los datos del cliente del juego. Al arrancar por primera vez tras restaurar una de estas copias, el servidor de mundo necesita acceso a Internet para volver a descargar los datos.',
    de_DE: 'Backups lassen die Spiel-Client-Daten aus. Beim ersten Start nach der Wiederherstellung eines solchen Backups braucht der Weltserver Internetzugang, um die Daten erneut herunterzuladen.',
    pl_PL: 'Kopie zapasowe pomijają dane klienta gry. Przy pierwszym uruchomieniu po przywróceniu takiej kopii serwer świata potrzebuje dostępu do internetu, aby ponownie pobrać dane.',
    fr_FR: 'Les sauvegardes omettent les données du client de jeu. Au premier démarrage après la restauration d’une de ces sauvegardes, le serveur de monde a besoin d’un accès à Internet pour télécharger à nouveau les données.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})

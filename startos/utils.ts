import { T } from '@start9labs/start-sdk'
import { createConnection, Connection } from 'mysql2/promise'
import { storeJson } from './fileModels/store.json'
import { sdk } from './sdk'

// Auth server, WoW client connects here first for login + realm list.
export const authPort = 3724

// World server, the actual game server the client connects to after auth.
export const worldPort = 8085

// MySQL, internal only, never exposed as an interface.
export const dbPort = 3306

// The core databases AzerothCore uses. The Playerbots flavor adds a fourth
// (acore_playerbots) for the mod-playerbots fork.
export const dbName = {
  auth: 'acore_auth',
  world: 'acore_world',
  characters: 'acore_characters',
  playerbots: 'acore_playerbots',
} as const

// Host ids (the sdk.MultiHost.of groups) — distinct from the interface ids
// exported on them.
export const authHostId = 'auth-multi'
export const worldHostId = 'world-multi'
export const authInterfaceId = 'authserver'
export const worldInterfaceId = 'worldserver'

// Default playerbots settings. Referenced by the store schema fallback and the
// configure-playerbots action prefill.
export const PLAYERBOTS_DEFAULTS = {
  enabled: true,
  minBots: 20,
  maxBots: 40,
} as const

// Optional gameplay modules compiled into the image, off by default and toggled
// at runtime via the Modules action. Each maps to an AC_* config override in
// main.ts (e.g. autoRevive -> AC_AUTO_REVIVE_ENABLE). GM-account-only by design.
export const MODULE_DEFAULTS = {
  autoRevive: false,
  transmog: false,
  learnSpells: false,
  individualXp: false,
  aoeLoot: false,
  npcBuffer: false,
  npcEnchanter: false,
} as const

// A realm address must be a plain IPv4/IPv6 literal or DNS hostname. Reject
// anything outside this charset so it can't break out of the SQL string it's
// interpolated into in main.ts.
const realmAddressPattern = /^[A-Za-z0-9.:-]+$/

export function validateRealmAddress(value: string): string {
  const trimmed = value.trim()
  if (!realmAddressPattern.test(trimmed)) {
    throw new Error(
      'Invalid realm address: only letters, digits, dots, colons, and hyphens are allowed.',
    )
  }
  return trimmed
}

// Escape a string for safe interpolation into a single-quoted MySQL literal:
// escape backslashes first, then double single quotes (MySQL's documented
// string escaping) so it can't break out of the literal passed to `mysql -e`.
export function sqlString(value: string): string {
  return `'${value.replace(/\\/g, '\\\\').replace(/'/g, "''")}'`
}

// Resolve the realm address: an explicit user choice (store.realmAddress) wins;
// otherwise auto-pick a non-local IPv4. With multiple networks (LAN + tunnel)
// the auto-pick may be wrong, that's what the override is for.
export async function resolveRealmHost(
  effects: T.Effects,
  override?: string,
): Promise<string> {
  const chosen = override?.trim()
  if (chosen) return chosen
  const resolved = await sdk.host
    .getOwn(effects, authHostId, (host) => {
      const addr =
        host?.bindings[authPort]?.interfaces[authInterfaceId]?.addressInfo
      if (!addr) return null
      // AzerothCore resolves realm addresses as IPv4 only.
      const candidates = addr.nonLocal.filter({ exclude: { kind: 'ipv6' } })
      const ipv4s = candidates
        .filter({ kind: 'ipv4' })
        .hostnames.map((h) => h.hostname)
      // Prefer a typical home-LAN address (192.168.x) over VPN/tunnel ranges
      // (10.x, 172.16-31.x) that the game client usually can't reach.
      const homeLan = ipv4s.find((h) => h.startsWith('192.168.'))
      if (homeLan) return homeLan
      if (ipv4s[0]) return ipv4s[0]
      return candidates.hostnames[0]?.hostname ?? null
    })
    .once()
  return resolved ?? '127.0.0.1'
}

// Connect to the running MySQL daemon from an action context. Actions don't
// share the daemon's loopback, so (as the Minecraft package does for RCON) we
// try 127.0.0.1, then the container IP, then the OS IP.
export async function dbConnect(
  effects: T.Effects,
  database?: string,
): Promise<Connection> {
  const password = (await storeJson.read((s) => s.dbPassword).once()) ?? ''
  const hosts = ['127.0.0.1']
  const [containerIp, osIp] = await Promise.all([
    effects.getContainerIp({}).catch(() => null),
    effects.getOsIp().catch(() => null),
  ])
  for (const h of [containerIp, osIp]) {
    if (h && !hosts.includes(h)) hosts.push(h)
  }

  let lastErr: unknown
  for (const host of hosts) {
    try {
      return await createConnection({
        host,
        port: dbPort,
        user: 'root',
        password,
        database,
        connectTimeout: 5_000,
      })
    } catch (e) {
      lastErr = e
    }
  }
  throw new Error(
    `Could not connect to the database. ${
      lastErr instanceof Error ? lastErr.message : String(lastErr)
    }`,
  )
}

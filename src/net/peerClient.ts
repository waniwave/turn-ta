import type { GameAction, GameState, Side } from '../types.ts';
import type { OnlineMatchConfig, OnlineSeriesState } from './onlineSeries.ts';

export type { OnlineMatchConfig, OnlineSeriesState } from './onlineSeries.ts';
export { ONLINE_PROTOCOL_VERSION } from './onlineSeries.ts';

export type OnlineMessage =
  | {
      type: 'HELLO';
      version: string;
      protocolVersion?: number;
      reconnectMatchId?: string | null;
    }
  | {
      type: 'VERSION_MISMATCH';
      hostVersion: string;
      hostProtocolVersion: number;
      guestVersion: string;
      guestProtocolVersion?: number | null;
      message: string;
    }
  | {
      type: 'ROOM_CONFIG';
      version: string;
      protocolVersion: number;
      configRevision: number;
      config: OnlineMatchConfig;
    }
  | {
      type: 'GUEST_READY';
      ready: boolean;
      configRevision: number;
    }
  | {
      type: 'MATCH_INIT';
      version: string;
      protocolVersion: number;
      matchId: string;
      config: OnlineMatchConfig;
      series: OnlineSeriesState;
      seed: number;
      battleFirst: Side;
      initialPool: string[];
    }
  | { type: 'ACTION'; matchId: string; seq: number; action: GameAction }
  | {
      type: 'STATE_SYNC';
      version: string;
      protocolVersion: number;
      matchId: string;
      seq: number;
      state: GameState;
      config: OnlineMatchConfig;
      series: OnlineSeriesState | null;
    }
  | { type: 'NEXT_GAME_READY'; matchId: string; gameNumber: number }
  | { type: 'REMATCH_REQUEST'; matchId: string }
  | { type: 'LEAVE' }
  | { type: 'PING'; ts: number }
  | { type: 'PONG'; ts: number };

const ROOM_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const PEER_PREFIX = 'turnta-room-v1-';

const PEERJS_CDN_URLS = [
  'https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',
  'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js',
];

export function generateRoomCode(length = 6): string {
  const bytes = new Uint8Array(length);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let code = '';
  for (let i = 0; i < length; i++) {
    code += ROOM_ALPHABET[bytes[i] % ROOM_ALPHABET.length];
  }
  return code;
}

export function normalizeRoomCode(raw: string): string {
  const half = raw.replace(/[Ａ-Ｚａ-ｚ０-９]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0),
  );
  return half
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 6);
}

export function generateMatchId(): string {
  return `m_${Date.now().toString(36)}_${generateRoomCode(4)}`;
}

// Minimal runtime typings for global window.Peer from PeerJS CDN
interface PeerDataConnectionLike {
  peer: string;
  open: boolean;
  send(data: unknown): void;
  close(): void;
  on(event: string, cb: (...args: unknown[]) => void): void;
}

interface PeerLike {
  id: string;
  destroyed: boolean;
  disconnected: boolean;
  connect(id: string, opts?: Record<string, unknown>): PeerDataConnectionLike;
  reconnect(): void;
  destroy(): void;
  on(event: string, cb: (...args: unknown[]) => void): void;
}

type PeerCtor = new (id?: string, opts?: Record<string, unknown>) => PeerLike;

function getGlobalPeerCtor(): PeerCtor | null {
  if (typeof window === 'undefined') return null;
  const ctor = (window as unknown as { Peer?: PeerCtor }).Peer;
  return typeof ctor === 'function' ? ctor : null;
}

let peerLoadPromise: Promise<PeerCtor> | null = null;

function loadScript(url: string, timeoutMs = 9000): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    let settled = false;
    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      script.remove();
      reject(new Error(`Timeout loading ${url}`));
    }, timeoutMs);

    script.onload = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      resolve();
    };
    script.onerror = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      script.remove();
      reject(new Error(`Failed loading ${url}`));
    };
    document.head.appendChild(script);
  });
}

export async function ensurePeerJsLoaded(): Promise<PeerCtor> {
  const existing = getGlobalPeerCtor();
  if (existing) return existing;

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error(
      'オフラインのためオンライン対戦を利用できません。通信環境を確認するか、CPU対戦へお戻りください。',
    );
  }

  if (peerLoadPromise) return peerLoadPromise;

  peerLoadPromise = (async () => {
    for (const url of PEERJS_CDN_URLS) {
      try {
        await loadScript(url, 9000);
        const ctor = getGlobalPeerCtor();
        if (ctor) return ctor;
      } catch {
        // Try next CDN mirror
      }
    }
    throw new Error(
      'PeerJSライブラリの読み込みに失敗しました（オフラインまたはCDN障害の可能性があります）。CPU対戦へ戻って遊べます。',
    );
  })();

  try {
    return await peerLoadPromise;
  } catch (err) {
    peerLoadPromise = null;
    throw err;
  }
}

function getPeerOptions(): Record<string, unknown> {
  const custom =
    typeof window !== 'undefined'
      ? (window as unknown as { __TURN_TA_PEER_OPTIONS__?: Record<string, unknown> })
          .__TURN_TA_PEER_OPTIONS__
      : undefined;
  return {
    debug: 0,
    config: {
      iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
      ],
    },
    ...(custom ?? {}),
  };
}

function describePeerError(err: unknown): string {
  const type =
    err && typeof err === 'object' && 'type' in err ? String((err as { type?: unknown }).type) : '';
  switch (type) {
    case 'peer-unavailable':
      return '指定されたルームコードが見つかりませんでした。コードを確認してもう一度お試しください。';
    case 'network':
    case 'socket-error':
    case 'socket-closed':
    case 'server-error':
      return 'シグナリングサーバーへの接続に失敗しました。通信環境を確認するか、CPU対戦へお戻りください。';
    case 'browser-incompatible':
      return 'お使いのブラウザはWebRTC（P2P通信）に対応していません。';
    case 'webrtc':
      return '相手とのP2P接続を確立できませんでした（ファイアウォールまたはNAT制限の可能性があります）。';
    case 'unavailable-id':
      return 'ルームコードが重複しました。もう一度ルームを作成してください。';
    default:
      if (err instanceof Error && err.message) return err.message;
      return '通信エラーが発生しました。時間をおいて再度お試しください。';
  }
}

export interface PeerRoomCallbacks {
  onRoomReady?: (roomCode: string) => void;
  onPeerConnected: () => void;
  onMessage: (msg: OnlineMessage) => void;
  onPeerDisconnected: (reason: string) => void;
  onError: (message: string) => void;
}

export class PeerRoomClient {
  private peer: PeerLike | null = null;
  private conn: PeerDataConnectionLike | null = null;
  private role: 'host' | 'guest';
  private roomCode: string;
  private callbacks: PeerRoomCallbacks;
  private destroyed = false;
  private heartbeatTimer: number | null = null;
  private connectTimeout: number | null = null;
  private intentionalLeave = false;

  constructor(role: 'host' | 'guest', roomCode: string, callbacks: PeerRoomCallbacks) {
    this.role = role;
    this.roomCode = normalizeRoomCode(roomCode);
    this.callbacks = callbacks;
  }

  getRoomCode(): string {
    return this.roomCode;
  }

  isConnected(): boolean {
    return Boolean(this.conn && this.conn.open && !this.destroyed);
  }

  async startHost(): Promise<void> {
    const Peer = await ensurePeerJsLoaded();
    if (this.destroyed) return;

    let attempts = 0;
    const openWithRetry = (): Promise<void> =>
      new Promise((resolve, reject) => {
        if (this.destroyed) {
          resolve();
          return;
        }
        const peerId = `${PEER_PREFIX}${this.roomCode}`;
        const peer = new Peer(peerId, getPeerOptions());
        this.peer = peer;
        let opened = false;

        const openTimer = window.setTimeout(() => {
          if (!opened && !this.destroyed) {
            try {
              peer.destroy();
            } catch {
              // ignore
            }
            reject(
              new Error(
                'シグナリングサーバーへの接続がタイムアウトしました。通信環境を確認するか、CPU対戦へお戻りください。',
              ),
            );
          }
        }, 12000);

        peer.on('open', () => {
          opened = true;
          window.clearTimeout(openTimer);
          if (this.destroyed) return;
          this.callbacks.onRoomReady?.(this.roomCode);
          resolve();
        });

        peer.on('connection', (rawConn: unknown) => {
          const incoming = rawConn as PeerDataConnectionLike;
          if (this.destroyed) {
            try {
              incoming.close();
            } catch {
              // ignore
            }
            return;
          }
          if (this.conn && this.conn.open) {
            // Room already occupied by an active opponent
            try {
              incoming.close();
            } catch {
              // ignore
            }
            return;
          }
          this.attachConnection(incoming);
        });

        peer.on('error', (err: unknown) => {
          const errType =
            err && typeof err === 'object' && 'type' in err
              ? String((err as { type?: unknown }).type)
              : '';
          if (!opened) {
            window.clearTimeout(openTimer);
            try {
              peer.destroy();
            } catch {
              // ignore
            }
            if (errType === 'unavailable-id' && attempts < 2) {
              attempts++;
              this.roomCode = generateRoomCode(6);
              openWithRetry().then(resolve, reject);
              return;
            }
            reject(new Error(describePeerError(err)));
            return;
          }
          this.callbacks.onError(describePeerError(err));
        });

        peer.on('disconnected', () => {
          if (!this.destroyed && !peer.destroyed) {
            try {
              peer.reconnect();
            } catch {
              // ignore
            }
          }
        });
      });

    await openWithRetry();
  }

  async startGuest(): Promise<void> {
    const Peer = await ensurePeerJsLoaded();
    if (this.destroyed) return;
    if (this.roomCode.length < 4) {
      throw new Error('ルームコードを入力してください（6文字の英数字）。');
    }

    await new Promise<void>((resolve, reject) => {
      if (this.destroyed) {
        resolve();
        return;
      }
      const peer = new Peer(undefined, getPeerOptions());
      this.peer = peer;
      let settled = false;

      const failOnce = (msg: string) => {
        if (settled) return;
        settled = true;
        this.clearConnectTimeout();
        reject(new Error(msg));
      };

      this.connectTimeout = window.setTimeout(() => {
        failOnce(
          'ルームへの接続がタイムアウトしました。コードが正しいか、ホストが待機中か確認してください。',
        );
      }, 12000);

      peer.on('open', () => {
        if (this.destroyed) return;
        const targetId = `${PEER_PREFIX}${this.roomCode}`;
        const conn = peer.connect(targetId, { reliable: true });
        this.attachConnection(conn, () => {
          if (!settled) {
            settled = true;
            this.clearConnectTimeout();
            resolve();
          }
        });
      });

      peer.on('error', (err: unknown) => {
        const msg = describePeerError(err);
        if (!settled) {
          failOnce(msg);
          return;
        }
        this.callbacks.onError(msg);
      });
    });
  }

  private attachConnection(conn: PeerDataConnectionLike, onInitialOpen?: () => void): void {
    this.conn = conn;
    let notifiedOpen = false;
    const handleOpen = () => {
      if (this.destroyed || notifiedOpen) return;
      notifiedOpen = true;
      this.startHeartbeat();
      onInitialOpen?.();
      this.callbacks.onPeerConnected();
    };

    if (conn.open) {
      handleOpen();
    } else {
      conn.on('open', handleOpen);
    }

    conn.on('data', (raw: unknown) => {
      if (this.destroyed || !raw || typeof raw !== 'object') return;
      const msg = raw as OnlineMessage;
      if (msg.type === 'PING') {
        this.send({ type: 'PONG', ts: msg.ts });
        return;
      }
      if (msg.type === 'PONG') {
        return;
      }
      this.callbacks.onMessage(msg);
    });

    conn.on('close', () => {
      this.stopHeartbeat();
      if (this.conn === conn) {
        this.conn = null;
      }
      if (!this.destroyed && !this.intentionalLeave) {
        this.callbacks.onPeerDisconnected(
          this.role === 'host'
            ? 'ゲストとの接続が切れました。'
            : 'ホストとの接続が切れました。',
        );
      }
    });

    conn.on('error', (err: unknown) => {
      if (!this.destroyed) {
        this.callbacks.onError(describePeerError(err));
      }
    });
  }

  send(msg: OnlineMessage): boolean {
    if (!this.conn || !this.conn.open || this.destroyed) return false;
    try {
      this.conn.send(msg);
      return true;
    } catch {
      return false;
    }
  }

  /** Closes the active peer data connection while keeping the host room open for future peers. */
  closeActiveConnection(): void {
    this.stopHeartbeat();
    if (this.conn) {
      const target = this.conn;
      this.conn = null;
      try {
        target.close();
      } catch {
        // ignore
      }
    }
  }

  leaveAndDestroy(): void {
    this.intentionalLeave = true;
    if (this.conn && this.conn.open) {
      try {
        this.conn.send({ type: 'LEAVE' } satisfies OnlineMessage);
      } catch {
        // ignore
      }
    }
    this.destroy();
  }

  private startHeartbeat(): void {
    this.stopHeartbeat();
    this.heartbeatTimer = window.setInterval(() => {
      if (this.conn && this.conn.open && !this.destroyed) {
        this.send({ type: 'PING', ts: Date.now() });
      }
    }, 10000);
  }

  private stopHeartbeat(): void {
    if (this.heartbeatTimer !== null) {
      window.clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  private clearConnectTimeout(): void {
    if (this.connectTimeout !== null) {
      window.clearTimeout(this.connectTimeout);
      this.connectTimeout = null;
    }
  }

  destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;
    this.stopHeartbeat();
    this.clearConnectTimeout();
    if (this.conn) {
      try {
        this.conn.close();
      } catch {
        // ignore
      }
      this.conn = null;
    }
    if (this.peer) {
      try {
        this.peer.destroy();
      } catch {
        // ignore
      }
      this.peer = null;
    }
  }
}

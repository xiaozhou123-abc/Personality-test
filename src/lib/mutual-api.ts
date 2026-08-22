import cloudbase from '@cloudbase/js-sdk'

const env = import.meta.env.VITE_CLOUDBASE_ENV || 'personality-test-d1el84x532371b9'
const app = cloudbase.init({ env })
let authTask: Promise<void> | undefined

type RoomStatus = 'open' | 'completed'

export interface PublicRoom {
  roomId: string
  questionIds: string[]
  status: RoomStatus
  score?: number
  total?: number
  label?: string
}

export interface SubmitResult { score: number; total: number; label: string }
export interface AdminRoom { roomId: string; status: RoomStatus; questionCount: number; score?: number; completedAt?: number; unlockIssued: boolean }
export interface UnlockResult { ownerAnswers: Record<string, string>; guestAnswers: Record<string, string>; scoreDetails: { id: string; points: number }[] }

async function ensureAnonymousAuth() {
  if (!authTask) {
    authTask = (async () => {
      const auth = app.auth()
      const state = await auth.getLoginState()
      if (!state?.user) {
        const { error } = await auth.signInAnonymously()
        if (error) throw new Error(error.message || '匿名登录失败')
      }
    })().catch((error) => {
      authTask = undefined
      throw error
    })
  }
  return authTask
}

async function call<T>(data: Record<string, unknown>) {
  await ensureAnonymousAuth()
  try {
    const response = await app.callFunction({ name: 'mutualRoom', data })
    return response.result as T
  } catch (error) {
    const message = error instanceof Error ? error.message : '请求失败，请稍后重试'
    throw new Error(message.replace(/^Error:\s*/, ''))
  }
}

export const mutualApi = {
  create: (ownerAnswers: Record<string, string>) => call<{ roomId: string }>({ action: 'create', ownerAnswers }),
  publicRoom: (roomId: string) => call<PublicRoom>({ action: 'publicRoom', roomId }),
  submit: (roomId: string, guestAnswers: Record<string, string>) => call<SubmitResult>({ action: 'submit', roomId, guestAnswers }),
  adminLookup: (roomId: string, password: string) => call<AdminRoom>({ action: 'adminLookup', roomId, password }),
  issueUnlock: (roomId: string, password: string) => call<{ code: string; expiresAt: number }>({ action: 'issueUnlock', roomId, password }),
  unlock: (roomId: string, code: string) => call<UnlockResult>({ action: 'unlock', roomId, code }),
}

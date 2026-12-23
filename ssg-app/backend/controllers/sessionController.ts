// controllers/sessionController.ts
import {
  getAllSessions,
  getSessionById,
  getSessionByNumberAndType,
  insertSession,
  insertSessionAgendaBulk,
  insertSessionAttendanceBulk,
} from "@/backend/repositories/sessionRepo";
import { SessionModelPlus, SessionType } from "@/backend/models/sessionModel";
import { SessionAgendaCreateFromRow } from "@/backend/models/sessionAgendaModel";
import { SessionAttendanceCreateFromRow } from "@/backend/models/sessionAttendanceModel";

const FOURTEEN_DAYS_MS = 14 * 24 * 60 * 60 * 1000;

export async function fetchAllSessionsSorted(): Promise<SessionModelPlus[]> {
  const sessions = await getAllSessions();

  const datedByType = new Map<SessionType, { number: number; ts: number }[]>();
  let maxDatedTs = 0;

  for (const s of sessions) {
    if (!s.rawDate) continue;
    const ts = Date.parse(s.rawDate);
    if (Number.isNaN(ts)) continue;
    if (ts > maxDatedTs) maxDatedTs = ts;
    const list = datedByType.get(s.type) || [];
    list.push({ number: s.number, ts });
    datedByType.set(s.type, list);
  }

  for (const list of datedByType.values()) {
    list.sort((a, b) => a.number - b.number);
  }

  const getSortTimestamp = (s: SessionModelPlus): number => {
    if (s.rawDate) {
      const ts = Date.parse(s.rawDate);
      if (!Number.isNaN(ts)) return ts;
    }
    const refs = datedByType.get(s.type);
    if (refs && refs.length > 0) {
      let best = refs[0];
      for (const r of refs) {
        if (Math.abs(r.number - s.number) < Math.abs(best.number - s.number)) {
          best = r;
        }
      }
      return best.ts + (s.number - best.number) * FOURTEEN_DAYS_MS;
    }
    return maxDatedTs + s.number * FOURTEEN_DAYS_MS;
  };

  return sessions.sort((a, b) => {
    const diff = getSortTimestamp(b) - getSortTimestamp(a);
    if (diff !== 0) return diff;
    return b.number - a.number;
  });
}

export async function fetchSessionById(id: string): Promise<SessionModelPlus | null> {
  return await getSessionById(id);
}

export async function fetchSessionByNumberAndType(number: number, type: SessionType): Promise<SessionModelPlus | null> {
  return await getSessionByNumberAndType(number, type);
}

export async function createSession(params: {
  number: number;
  type: SessionType;
  summary?: string | null;
  date: string; // YYYY-MM-DD
  livestream?: string | null;
}): Promise<SessionModelPlus> {
  // basic normalization/validation
  const normalizedType = params.type.toUpperCase() as SessionType;
  const summary = (params.summary ?? '').trim() || null;

  return await insertSession({
    number: params.number,
    type: normalizedType,
    summary,
    date: params.date,
    livestream: params.livestream ?? null,
  });
}

export async function createAgendaFromRows(sessionId: string, rows: SessionAgendaCreateFromRow[]) {
  const payload = rows.map(r => ({ 
    session_id: sessionId, 
    item: r.item, 
    number: r.number ?? null 
  }));
  await insertSessionAgendaBulk(payload);
}

export async function createAttendanceFromRows(sessionId: string, rows: SessionAttendanceCreateFromRow[]) {
  const payload = rows.map(r => ({ 
    session_id: sessionId, 
    officer_id: r.officer_id, 
    attendance: r.attendance ?? null 
  }));
  await insertSessionAttendanceBulk(payload);
}


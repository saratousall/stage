const API_BASE_URL = 'http://localhost:8000/api';

export function getAccessToken(): string | null {
  try {
    return localStorage.getItem('access') || localStorage.getItem('access_token');
  } catch {
    return null;
  }
}

export async function apiGet<T>(endpoint: string): Promise<T> {
  const token = getAccessToken();
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(txt || `GET ${endpoint} failed (${res.status})`);
  }
  return res.json();
}

export async function apiPost<T>(endpoint: string, body: unknown): Promise<T> {
  const token = getAccessToken();
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    credentials: 'include',
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(txt || `POST ${endpoint} failed (${res.status})`);
  }
  return res.json();
}

export type MissionDto = {
  id: number;
  title: string;
  description: string;
  requirements?: string;
  start_date?: string;
  end_date?: string;
  location?: string;
  is_remote?: boolean;
  status?: string;
  created_at?: string;
};

export type DashboardStudentStats = {
  missions_applied?: number;
  missions_accepted?: number;
  reports_submitted?: number;
  evaluations_pending?: number;
};




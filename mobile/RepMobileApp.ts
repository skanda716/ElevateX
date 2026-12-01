/**
 * PharmaLead AI — Sales Representative Mobile Companion (React Native)
 * Consumes /integrations/mobile/sync and /auth/token OAuth 2.0 endpoints.
 */
import React, { useEffect, useState } from 'react';

export interface MobileStop {
  lead_id: string;
  doctor: string;
  hospital: string;
  city: string;
  lat: number;
  lon: number;
  tier: string;
  score: number;
  status: string;
}

export async function fetchRepMobileSync(apiBase: string, repId: string, bearerToken?: string) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (bearerToken) headers['Authorization'] = `Bearer ${bearerToken}`;
  const res = await fetch(`${apiBase}/integrations/mobile/sync?rep_id=${encodeURIComponent(repId)}`, { headers });
  if (!res.ok) throw new Error('Mobile sync failed');
  return res.json();
}

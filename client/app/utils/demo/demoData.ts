// ============================================================
// Demo Data for Overbeck Museum Volunteer App
// All dates are generated relative to today so the demo
// always looks fresh regardless of when it's opened.
// ============================================================

// --- Helpers ---

function getNextDates(count: number): Date[] {
  const dates: Date[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  for (let i = 0; i < count; i++) {
    d.setDate(d.getDate() + 1);
    dates.push(new Date(d));
  }
  return dates;
}

function fmt(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function makeDateTime(date: Date, time: string): string {
  const [h, min] = time.split(':');
  const dt = new Date(date);
  dt.setHours(Number(h), Number(min), 0, 0);
  return dt.toISOString();
}

// --- Upcoming dates (21 days = 3 weeks) ---
const upcomingDays = getNextDates(21);

// --- Demo Users ---

export const DEMO_ADMIN = {
  uid: 'demo-admin-001',
  email: 'admin@demo.com',
  displayName: 'Anna Schmidt',
  isAdmin: true,
};

export const DEMO_VOLUNTEER = {
  uid: 'demo-volunteer-001',
  email: 'volunteer@demo.com',
  displayName: 'Max Mueller',
  isAdmin: false,
};

// --- Slots ---

export interface Slot {
  slotId: string;
  name: string;
  startTime: string;
  endTime: string;
  displayText: string;
}

export const DEMO_SLOTS: Slot[] = [
  { slotId: 'slot-1', name: 'Vormittag', startTime: '11:00', endTime: '13:00', displayText: '11:00 - 13:00' },
  { slotId: 'slot-2', name: 'Nachmittag I', startTime: '13:00', endTime: '15:00', displayText: '13:00 - 15:00' },
  { slotId: 'slot-3', name: 'Nachmittag II', startTime: '15:00', endTime: '17:00', displayText: '15:00 - 17:00' },
];

// --- Appointments (calendar events) ---

const volunteers = [
  { name: 'Max Mueller', email: 'volunteer@demo.com' },
  { name: 'Lisa Weber', email: 'lisa@example.de' },
  { name: 'Thomas Fischer', email: 'thomas@example.de' },
  { name: 'Sabine Hoffmann', email: 'sabine@example.de' },
  { name: 'Karl Becker', email: 'karl@example.de' },
  { name: 'Maria Braun', email: 'maria@example.de' },
  { name: 'Jan Schulz', email: 'jan@example.de' },
  { name: 'Eva Wagner', email: 'eva@example.de' },
  { name: 'Petra Lang', email: 'petra@example.de' },
  { name: 'Stefan Koch', email: 'stefan@example.de' },
];

const slotDefs = [
  { id: 'slot-1', name: 'Vormittag', start: '11:00', end: '13:00' },
  { id: 'slot-2', name: 'Nachmittag I', start: '13:00', end: '15:00' },
  { id: 'slot-3', name: 'Nachmittag II', start: '15:00', end: '17:00' },
];

export interface Appointment {
  applicationId: string;
  startTime: string;
  endTime: string;
  volunteerName: string;
  volunteerEmail?: string;
  slotId: string;
  slotName?: string;
  date?: string;
  status?: string;
}

// Generate a densely populated calendar: 2-3 volunteers per slot per day
function generateAppointments(): Appointment[] {
  const apts: Appointment[] = [];
  let id = 1;

  for (let di = 0; di < upcomingDays.length; di++) {
    const day = upcomingDays[di];
    for (let si = 0; si < slotDefs.length; si++) {
      const slot = slotDefs[si];
      // Pick 2-3 volunteers per slot using a rotating pattern
      const count = (di + si) % 3 === 0 ? 2 : 3;
      for (let vi = 0; vi < count; vi++) {
        const v = volunteers[(di * 3 + si * 4 + vi) % volunteers.length];
        apts.push({
          applicationId: `apt-${String(id++).padStart(3, '0')}`,
          startTime: makeDateTime(day, slot.start),
          endTime: makeDateTime(day, slot.end),
          volunteerName: v.name,
          volunteerEmail: v.email,
          slotId: slot.id,
          slotName: slot.name,
          date: fmt(day),
          status: 'Approved',
        });
      }
    }
  }
  return apts;
}

export const DEMO_APPOINTMENTS: Appointment[] = generateAppointments();

// --- Pending Applications (admin reviews these) ---

export interface Application {
  applicationId: string;
  date: string;
  startTime: string;
  endTime: string;
  volunteerId: string;
  status: string;
  note: string;
  volunteerName: string;
}

export const DEMO_PENDING_APPLICATIONS: Application[] = [
  { applicationId: 'pend-001', date: makeDateTime(upcomingDays[4], '11:00'), startTime: makeDateTime(upcomingDays[4], '11:00'), endTime: makeDateTime(upcomingDays[4], '13:00'), volunteerId: 'vol-003', status: 'Pending', note: '', volunteerName: 'Maria Braun' },
  { applicationId: 'pend-002', date: makeDateTime(upcomingDays[4], '13:00'), startTime: makeDateTime(upcomingDays[4], '13:00'), endTime: makeDateTime(upcomingDays[4], '15:00'), volunteerId: 'vol-004', status: 'Pending', note: '', volunteerName: 'Karl Becker' },
  { applicationId: 'pend-003', date: makeDateTime(upcomingDays[5], '15:00'), startTime: makeDateTime(upcomingDays[5], '15:00'), endTime: makeDateTime(upcomingDays[5], '17:00'), volunteerId: 'vol-001', status: 'Pending', note: '', volunteerName: 'Max Mueller' },
];

// --- Pending New Volunteers (admin approves registration) ---

export interface Volunteer {
  volunteerId: string;
  email: string;
  firstName: string;
  lastName: string;
  accountStatus: string;
}

export const DEMO_PENDING_VOLUNTEERS: Volunteer[] = [
  { volunteerId: 'newvol-001', email: 'peter.klein@example.de', firstName: 'Peter', lastName: 'Klein', accountStatus: 'Pending' },
  { volunteerId: 'newvol-002', email: 'claudia.wolf@example.de', firstName: 'Claudia', lastName: 'Wolf', accountStatus: 'Pending' },
];

// --- Approved Volunteers (for admin assignment dropdown) ---

export const DEMO_APPROVED_VOLUNTEERS = [
  { volunteerId: 'vol-001', email: 'volunteer@demo.com', firstName: 'Max', lastName: 'Mueller' },
  { volunteerId: 'vol-002', email: 'lisa@example.de', firstName: 'Lisa', lastName: 'Weber' },
  { volunteerId: 'vol-003', email: 'maria@example.de', firstName: 'Maria', lastName: 'Braun' },
  { volunteerId: 'vol-004', email: 'karl@example.de', firstName: 'Karl', lastName: 'Becker' },
  { volunteerId: 'vol-005', email: 'thomas@example.de', firstName: 'Thomas', lastName: 'Fischer' },
];

// --- Cancellation Requests (Admin view) ---

export interface CancellationRequest {
  applicationId: string;
  startTime: string;
  endTime: string;
  volunteerName: string;
  slotName?: string;
  cancellationReason?: string;
  cancellationRequestedAt?: string;
}

export const DEMO_ADMIN_CANCELLATION_REQUESTS: CancellationRequest[] = [
  {
    applicationId: 'apt-004',
    startTime: makeDateTime(upcomingDays[0], '15:00'),
    endTime: makeDateTime(upcomingDays[0], '17:00'),
    volunteerName: 'Sabine Hoffmann',
    slotName: 'Nachmittag II',
    cancellationReason: 'Familienfeier - kann leider nicht kommen',
    cancellationRequestedAt: new Date().toISOString(),
  },
];

// --- Cancellation Requests (Volunteer view - Max's) ---

export const DEMO_VOLUNTEER_CANCELLATION_REQUESTS: CancellationRequest[] = [
  {
    applicationId: 'apt-010',
    startTime: makeDateTime(upcomingDays[2], '15:00'),
    endTime: makeDateTime(upcomingDays[2], '17:00'),
    volunteerName: 'Max Mueller',
    slotName: 'Nachmittag II',
    cancellationReason: 'Arzttermin',
    cancellationRequestedAt: new Date().toISOString(),
  },
];

// --- Volunteer's Pending Timeslot Applications (Max's pending apps) ---

export const DEMO_VOLUNTEER_PENDING_TIMESLOTS: Application[] = [
  { applicationId: 'pend-003', date: makeDateTime(upcomingDays[5], '15:00'), startTime: makeDateTime(upcomingDays[5], '15:00'), endTime: makeDateTime(upcomingDays[5], '17:00'), volunteerId: 'vol-001', status: 'Pending', note: '', volunteerName: 'Max Mueller' },
  { applicationId: 'pend-004', date: makeDateTime(upcomingDays[6], '11:00'), startTime: makeDateTime(upcomingDays[6], '11:00'), endTime: makeDateTime(upcomingDays[6], '13:00'), volunteerId: 'vol-001', status: 'Rejected', note: 'Slot bereits vergeben', volunteerName: 'Max Mueller' },
];

// --- Holidays (German public holidays 2025-2026) ---

export const DEMO_HOLIDAYS: string[] = [
  // 2025
  '2025-01-01', '2025-04-18', '2025-04-21', '2025-05-01', '2025-05-29',
  '2025-06-09', '2025-10-03', '2025-10-31', '2025-12-25', '2025-12-26',
  // 2026
  '2026-01-01', '2026-04-03', '2026-04-06', '2026-05-01', '2026-05-14',
  '2026-05-25', '2026-10-03', '2026-10-31', '2026-12-25', '2026-12-26',
];

// --- Admin Recommendations (AI scheduling suggestions) ---

export interface SlotRecommendation {
  date: string;
  slot: number;
  slotDisplay: string;
  dayOfWeek: string;
  volunteers: Array<{
    name: string;
    email: string;
    reason: string;
  }>;
}

const dayNames = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];

export const DEMO_ADMIN_RECOMMENDATIONS: SlotRecommendation[] = [
  {
    date: fmt(upcomingDays[4]),
    slot: 1,
    slotDisplay: '11:00 - 13:00',
    dayOfWeek: dayNames[upcomingDays[4].getDay()],
    volunteers: [
      { name: 'Lisa Weber', email: 'lisa@example.de', reason: 'Hat regelmäßig Vormittags-Schichten übernommen' },
      { name: 'Jan Schulz', email: 'jan@example.de', reason: 'Bevorzugt Samstage, hohe Zuverlässigkeit' },
    ],
  },
  {
    date: fmt(upcomingDays[5]),
    slot: 2,
    slotDisplay: '13:00 - 15:00',
    dayOfWeek: dayNames[upcomingDays[5].getDay()],
    volunteers: [
      { name: 'Eva Wagner', email: 'eva@example.de', reason: 'Freie Kapazität, kennt die Ausstellung gut' },
      { name: 'Thomas Fischer', email: 'thomas@example.de', reason: 'Hat sich für diesen Zeitraum verfügbar gemeldet' },
    ],
  },
  {
    date: fmt(upcomingDays[6]),
    slot: 3,
    slotDisplay: '15:00 - 17:00',
    dayOfWeek: dayNames[upcomingDays[6].getDay()],
    volunteers: [
      { name: 'Maria Braun', email: 'maria@example.de', reason: 'Erfahrene Freiwillige, lange nicht eingeteilt' },
    ],
  },
];

// --- Volunteer Smart Recommendations (personalized for Max) ---

export interface Recommendation {
  date: string;
  slotId: string;
  slotName: string;
  slotDisplay: string;
}

export const DEMO_SMART_RECOMMENDATIONS: Recommendation[] = [
  { date: fmt(upcomingDays[4]), slotId: 'slot-2', slotName: 'Nachmittag I', slotDisplay: '13:00 - 15:00' },
  { date: fmt(upcomingDays[5]), slotId: 'slot-1', slotName: 'Vormittag', slotDisplay: '11:00 - 13:00' },
  { date: fmt(upcomingDays[7]), slotId: 'slot-3', slotName: 'Nachmittag II', slotDisplay: '15:00 - 17:00' },
];

export const SHOP_HOURS = {
  weekday: { label: 'Mon–Fri', open: 7, close: 18, text: '7:00–18:00' },
  saturday: { label: 'Saturday', open: 8, close: 17, text: '8:00–17:00' },
  sunday: { label: 'Sunday', open: 8, close: 15, text: '8:00–15:00' },
};

export function getLondonOpenStatus() {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/London',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value || 'Mon';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 10);
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
    const current = hour + minute / 60;

    let schedule = SHOP_HOURS.weekday;
    let dayKey = 'weekday';
    if (weekday === 'Sat') {
      schedule = SHOP_HOURS.saturday;
      dayKey = 'saturday';
    } else if (weekday === 'Sun') {
      schedule = SHOP_HOURS.sunday;
      dayKey = 'sunday';
    }

    const isOpen = current >= schedule.open && current < schedule.close;
    return {
      isOpen,
      dayKey,
      badgeText: isOpen
        ? `Open until ${schedule.close}:00`
        : current < schedule.open
        ? `Opens at ${schedule.open}:00`
        : 'Closed • Opens tomorrow',
      navLabel: isOpen ? 'Open now' : 'Hours',
    };
  } catch {
    return {
      isOpen: true,
      dayKey: 'weekday',
      badgeText: 'Open until 18:00',
      navLabel: 'Open now',
    };
  }
}

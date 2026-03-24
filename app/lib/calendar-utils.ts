export function generateGoogleCalendarUrl(): string {
  const title = encodeURIComponent('Aniversário do Andrey Felipe 🎬🎉');
  const location = encodeURIComponent('Estação NET Rio, Rua Voluntários da Pátria, 35 Botafogo, Rio de Janeiro, RJ');
  const details = encodeURIComponent('Party Open Bar no Cinema! Garanta seu ingresso: https://www.sympla.com.br/evento/playground-tema-em-breve-no-cinema-estacao-net-rio-botafogo-full-open-bar/3347906?d=OTACRIA');
  // May 9, 2026 23:30 to May 10, 2026 05:00 (Sao Paulo time)
  const startDate = '20260510T023000Z'; // 23:30 BRT = 02:30 UTC (next day)
  const endDate = '20260510T080000Z';   // 05h BRT = 08h UTC
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startDate}/${endDate}&location=${location}&details=${details}`;
}

export function generateIcsContent(): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Andrey Birthday//EN',
    'BEGIN:VEVENT',
    'DTSTART:20260510T023000Z',
    'DTEND:20260510T080000Z',
    'SUMMARY:Aniversário do Andrey Felipe 🎬🎉',
    'LOCATION:Estação NET Rio\\, Rua Voluntários da Pátria\\, 35 Botafogo\\, Rio de Janeiro\\, RJ',
    'DESCRIPTION:Party Open Bar no Cinema! Garanta seu ingresso: https://www.sympla.com.br/evento/playground-tema-em-breve-no-cinema-estacao-net-rio-botafogo-full-open-bar/3347906?d=OTACRIA',
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.join('\r\n');
}

export function downloadIcsFile(): void {
  const content = generateIcsContent();
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'aniversario-andrey.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

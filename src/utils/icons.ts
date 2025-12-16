// Brand color for SuperStaff
const color = "#c41e3a";

// We define simple, bold, filled paths for maximum visibility in email clients.
// 24x24 ViewBox
const paths = {
  // Solid Phone Receiver
  phone: `<path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-2.2 2.2a15.161 15.161 0 01-6.59-6.59l2.2-2.21c.28-.26.36-.65.25-1.01A11.36 11.36 0 018.59 3.99C8.59 3.44 8.14 3 7.59 3H4.03c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.55c0-.55-.45-1-1-1-1.04-.05-2.05-.27-3.02-.62z"/>`,
  
  // Solid Envelope
  emailSolid: `<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>`,
  
  // Globe/Website
  website: `<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>`,
  
  // Map Pin
  pin: `<path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>`
};

const createSvg = (path: string) => 
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="${color}">${path}</svg>`;

export const ICONS = {
  phone: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(createSvg(paths.phone))}`,
  emailSolid: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(createSvg(paths.emailSolid))}`,
  website: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(createSvg(paths.website))}`,
  pin: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(createSvg(paths.pin))}`
};
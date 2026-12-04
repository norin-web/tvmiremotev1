export const site = {
  brand: 'TV Mi',
  email: null as string | null,
  operator: null as string | null,
  disclaimer: null as string | null,
  appStoreId: null as string | null,
  heroTitle: 'Mi TV control, from your iPhone.',
  heroDescription: 'Remote buttons, a touchpad and a number pad. All in reach.',
  aboutTitle: 'About TV Mi.',
  aboutDescription: 'TV Mi brings familiar TV controls to your iPhone. Use the remote buttons, switch to a touchpad or open the number pad.',
};

export const nav = [
  { to: '/', label: 'Home' }, { to: '/app', label: 'App' },
  { to: '/about', label: 'About' }, { to: '/support', label: 'Support' },
  { to: '/contact', label: 'Contact' },
];

export const features = [
  { id: 'remote', tab: 'Remote', title: 'The controls you know.', description: 'Change channels, adjust the volume and control playback from one screen.', image: 'phone-remote.webp', alt: 'The TV Mi remote, with its orange direction ring and volume and channel buttons', cropped: true },
  { id: 'touchpad', tab: 'Touchpad', title: 'A swipe takes you there.', description: 'Switch to the touchpad to navigate your TV with swipes.', image: 'phone-touchpad.webp', alt: 'TV Mi touchpad mode, with a large swipe area and playback controls', cropped: true },
  { id: 'numbers', tab: 'Number pad', title: 'Numbers, one tap away.', description: 'Tap 123 on the remote to open the number pad.', image: 'phone-numbers.webp', alt: 'The number pad in TV Mi', cropped: false },
  { id: 'cast', tab: 'Cast', title: 'Ready to start casting.', description: 'Open Cast and follow the instructions to connect your iPhone and TV.', image: 'phone-cast.webp', alt: 'TV Mi Cast instructions showing the same Wi-Fi network requirement', cropped: false },
];

export const faq = [
  { group: 'Connection', question: 'How do I connect my TV?', answer: 'Make sure your TV is active and connected to the same Wi-Fi network as your iPhone. Open the connection screen and select your TV from the list.' },
  { group: 'Connection', question: 'My TV is not in the list. What should I check?', answer: 'Check that your TV is active and on the same Wi-Fi network as your iPhone. Then use Refresh on the connection screen.' },
  { group: 'Controls', question: 'Can I use a touchpad instead of the remote buttons?', answer: 'Yes. Switch to the touchpad mode to use the swipe area. The volume, channel and playback controls remain below it.' },
  { group: 'Controls', question: 'Where is the number pad?', answer: 'Tap the 123 button on the remote to open Numpad. Use its close button to return to the remote.' },
  { group: 'Cast', question: 'How do I start casting?', answer: 'Open the Cast tab and follow the instructions. Connect your iPhone or iPad to the same Wi-Fi network as your TV, then tap Start casting.' },
];

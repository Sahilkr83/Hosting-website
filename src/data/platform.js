import { Cloud, Gamepad2, Globe2, Server } from 'lucide-react'

export const locations = [
  ['Noida', 'India'],
  ['Mumbai', 'India'],
  ['Singapore', 'Southeast Asia'],
  ['Germany', 'Europe'],
  ['United States', 'North America'],
]

export const hostingProducts = [
  { title: 'Web hosting', description: 'Run websites, stores and content platforms.', icon: Globe2, to: '/web' },
  { title: 'VPS hosting', description: 'Isolated KVM compute with full root access.', icon: Server, to: '/vps' },
  { title: 'Cloud hosting', description: 'Infrastructure for applications and migrations.', icon: Cloud, to: '/cloud' },
  { title: 'Game servers', description: 'Host dedicated worlds and multiplayer communities.', icon: Gamepad2, to: '/game-server-hosting' },
]

export const questions = [
  ['Where can I host my server?', 'Explore Noida, Mumbai, Singapore, Germany and the United States. Availability depends on the product and configuration.'],
  ['How do I choose between web hosting and a VPS?', 'Web hosting suits a website or store. Pick a VPS when you need root access or control over the operating system.'],
  ['How does Serververse Shield work?', 'The protection model uses three layers: upstream mitigation, network filtering and Serververse filtering before traffic reaches the origin.'],
  ['What payment methods are supported?', 'Card, UPI, PayPal and crypto are listed in the service information. Ask about availability for your order.'],
  ['What should I back up before a migration?', 'Back up files, databases and configuration. Verify a restore before switching DNS or moving live traffic.'],
]

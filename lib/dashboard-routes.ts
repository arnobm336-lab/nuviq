export const DASHBOARD_ROUTES=[
 {label:"Home",href:"/dashboard",icon:"⌂"},
 {label:"Calls",href:"/dashboard/calls",icon:"▦"},
 {label:"Careers",href:"/dashboard/careers",icon:"▣"},
 {label:"Documents",href:"/dashboard/documents",icon:"▤"},
 {label:"Quotations",href:"/dashboard/quotations",icon:"▧"},
 {label:"Profile / Settings",href:"/dashboard/profile",icon:"◎"},
] as const;
export const QUICK_LINKS=[
 {label:"Book a call",href:"/contact"},
 {label:"See open roles",href:"/dashboard/careers"},
 {label:"Join our Discord",href:process.env.NEXT_PUBLIC_DISCORD_URL||"https://discord.com"},
 {label:"WhatsApp community",href:process.env.NEXT_PUBLIC_WHATSAPP_URL||"https://whatsapp.com"},
];

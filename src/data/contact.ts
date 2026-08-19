import type { SiteContact } from "@/types/content";

export const contact = {
  whatsapp: { id: "whatsapp", label: "WhatsApp", value: null, href: null },
  phone: { id: "telefone", label: "Telefone", value: null, href: null },
  email: { id: "email", label: "E-mail", value: null, href: null },
  address: { id: "endereco", label: "Endereço", value: null, href: null },
  cityState: null,
  schedule: null,
} satisfies SiteContact;

export type EnquiryPrefill = {
  vehicle?: string
  destination?: string
  passengers?: number
  message?: string
  driver?: boolean
}

export const SAMAHIR_EVENT = "kt:samahir"
export const ENQUIRY_EVENT = "kt:enquiry"

export function openSamahir(prompt?: string) {
  if (typeof window === "undefined") return
  window.dispatchEvent(new CustomEvent<string | undefined>(SAMAHIR_EVENT, { detail: prompt }))
}

export function openEnquiry(prefill?: EnquiryPrefill) {
  if (typeof window === "undefined") return
  window.dispatchEvent(new CustomEvent<EnquiryPrefill | undefined>(ENQUIRY_EVENT, { detail: prefill }))
}

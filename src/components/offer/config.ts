// Configuración de la oferta (compartida entre el quiz y la página /oferta).
// El Client ID es público (va en el SDK del navegador). El precio real del cobro
// se define en el servidor (PAYPAL_PRICE); aquí solo son valores para mostrar.
export const PAYPAL_CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "";
export const OFFER_CURRENCY = process.env.NEXT_PUBLIC_PAYPAL_CURRENCY || "USD";
export const OFFER_PRICE = "49";
export const OFFER_PRICE_OLD = "497";
export const OFFER_PRODUCT = "Programa Iglesia Digital";
// Precio: $49 USD + IVA. Hotmart lo convierte a $1,019 MXN + IVA = $1,182.04 MXN en México.
// Si cambias el precio en Hotmart, cámbialo también aquí y en los correos (lib/email-sequence.ts).
export const OFFER_PRICE_DISPLAY = "$1,182 MXN";
// Precio real al que se vendió en 2025 (confirmado por Pedro). Solo se tacha porque sí existió.
export const OFFER_PRICE_BEFORE = "$497 USD";
export const OFFER_PRICE_NOTE = "IVA incluido · Un solo pago, no es mensual";
export const OFFER_PRICE_INTL = "Equivale a $49 USD + IVA. Fuera de México, Hotmart cobra el equivalente en tu moneda.";
// Asesoría gratuita de 20 min (la cita de «onboarding» es para alumnos que ya compraron).
export const BOOKING_URL = "https://calendly.com/tecnoiglesianetwork/asesoria-iglesia-digital";

// Checkout de Hotmart (redirect a pantalla completa: checkoutMode=10).
// El pago se procesa en Hotmart; el botón solo lleva al comprador allá.
export const HOTMART_CHECKOUT_URL =
  process.env.NEXT_PUBLIC_HOTMART_CHECKOUT_URL ||
  "https://pay.hotmart.com/H100082383K?checkoutMode=10&bid=1788979190330";

export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/misurf-chat";

export const OPEN_CHAT_EVENT = "misurf-open-chat";

export function openSurfChat(prompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}

export function scrollToCalculator() {
  if (typeof window === "undefined") return;
  const el = document.getElementById("calculadora");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", "#calculadora");
  } else {
    window.location.href = "/calculadora-volumen-tabla/";
  }
}

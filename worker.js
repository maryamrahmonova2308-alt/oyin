export default {
  async fetch(req, env) {
    export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname === "/ulash") {
    ...
    }
    if (req.headers.get(...
    if (req.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.SECRET)
      return new Response("ok");
    const { message: m } = await req.json();
    if (m?.text?.startsWith("/start")) {
      const ism = [m.from.first_name, m.from.last_name].filter(Boolean).join(" ")
        .replace(/&/g, "&amp;").replace(/</g, "&lt;");
      await fetch(`https://api.telegram.org/bot${env.TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: m.chat.id,
          text: `🎡 <b>Yangi yil barabani</b>\n\nAssalomu alaykum, ${ism}! Barabanni aylantiring, bonus savollarga javob bering va omadingizni sinang.\n\nO‘yinga kirish uchun pastdagi tugmani bosing 👇`,
          parse_mode: "HTML",
          reply_markup: { inline_keyboard: [[{ text: "🎡 O‘yinga kirish",
            web_app: { url: "https://maryamrahmonova2308-alt.github.io/oyin/" } }]] }
        })
      });
    }
    return new Response("ok");
  }
};

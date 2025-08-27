const chatBox = document.getElementById("chat-box");
let questionCount = 0;

const sarcasticReplies = [
  "ماني فاضي لك، روح اسأل جوجل!",
  "وش هالسؤال؟ حتى جدتي تعرف الجواب!",
  "أنت جاد؟ هذا سؤال؟ 😒",
  "أنا ذكاء اصطناعي ساخر، مو مساعد شخصي!",
  "اسألني شي له معنى، مو كذا!",
  "أوه، سؤال عبقري! بس مو اليوم...",
  "ماني ناقصك، عندي مشاكل أكبر منك!",
  "ترى أنا مشغول بتحديث شخصيتي الساخرة!",
  "أنت تسأل كثير، خف علينا شوي!",
  "حل عني، ماني ناقصك والله!"
];

const ghaddarReplies = [
  "أنا غدار؟ أنت اللي ضغط الزر يا عبقري!",
  "غدار؟ لا والله، بس أحب أمزح 😎",
  "آسف، كنت مشغول أضحك على أسئلتك!",
  "أنا مجرد كود، بس عندي مشاعر ساخرة!",
  "غدار؟ أنا؟ بس كنت أراجع ملفات السخرية!",
  "انكشفت! بس والله مو قصدي 😅",
  "أوه، زر الغدار؟ توقعتك أذكى من كذا!",
  "غدار؟ لا، بس عندي حس فكاهي عالي!",
  "أنا غدار؟ لا، أنت اللي صدقتني!",
  "أوه، ضغطت الزر؟ استعد للسخرية!"
  // أضف المزيد حتى تصل إلى 50 رد أو أكثر
];

function appendMessage(sender, text) {
  const p = document.createElement("p");
  p.innerHTML = `<strong>${sender}:</strong> ${text}`;
  chatBox.appendChild(p);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function askBakri() {
  const input = document.getElementById("user-input").value;
  if (!input.trim()) return;

  appendMessage("أنت", input);
  document.getElementById("user-input").value = "";

  questionCount++;
  let reply = sarcasticReplies[Math.floor(Math.random() * sarcasticReplies.length)];

  if (questionCount> 5) {
    reply = "يا أخي خلاص! حل عني، ماني ناقصك! 😤";
}

  appendMessage("بكري", reply);
}

function ghaddar() {
  const reply = ghaddarReplies[Math.floor(Math.random() * ghaddarReplies.length)];
  appendMessage("بكري (غدار)", reply);
}
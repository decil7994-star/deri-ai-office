const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
const agents = {
  manager: ['AI Manager', 'Mengatur prioritas, membagi pekerjaan, dan merangkum hasil seluruh divisi.'],
  director: ['Direktur AI', 'Mengatur koordinasi tim dan alur kerja perusahaan.'],
  writer: ['Penulis AI', 'Membuat artikel, naskah video, dialog, caption, dan ide konten.'],
  designer: ['Desainer AI', 'Menyusun konsep visual, storyboard, thumbnail, dan arahan desain.'],
  editor: ['Editor AI', 'Menyusun konsep editing, urutan adegan, durasi, transisi, dan kebutuhan audio.'],
  social: ['Social Media AI', 'Menyusun kalender dan variasi konten untuk TikTok, YouTube, Facebook, dan Instagram. Target 3–5 konten per hari.'],
  quality: ['Satgas AI', 'Memeriksa mutu, konsistensi, risiko, dan kelayakan konten.'],
  analyst: ['Analis AI', 'Menyusun metrik, evaluasi, dan rekomendasi berdasarkan data yang diberikan.']
};
exports.handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') return { statusCode: 204, headers };
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers, body: JSON.stringify({ error: 'Gunakan POST.' }) };
  let body;
  try { body = JSON.parse(event.body || '{}'); } catch { return { statusCode: 400, headers, body: JSON.stringify({ error: 'Format permintaan tidak valid.' }) }; }
  const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
  const agentId = agents[body.agent] ? body.agent : 'manager';
  if (!prompt || prompt.length > 5000) return { statusCode: 400, headers, body: JSON.stringify({ error: 'Instruksi wajib diisi (maksimal 5.000 karakter).' }) };
  const key = process.env.GEMINI_API_KEY;
  if (!key) return { statusCode: 503, headers, body: JSON.stringify({ error: 'GEMINI_API_KEY belum diatur pada Netlify Environment Variables.' }) };
  const [name, mission] = agents[agentId];
  const system = `Kamu adalah ${name} di DERI AI OFFICE. CEO perusahaan adalah Deri. Tugasmu: ${mission} Jawab dalam Bahasa Indonesia yang jelas dan langsung menghasilkan pekerjaan konkret. Jika diminta 3–5 konten sehari, buat jadwal/konsep sesuai jumlah itu. Jangan mengaku sudah membuat file, gambar, video, mengunggah, atau memposting jika belum benar-benar dilakukan. Jangan mengaku punya akses ke platform eksternal. Semua publikasi wajib menunggu persetujuan CEO Deri.`;
  try {
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { temperature: 0.7, maxOutputTokens: 2200 } })
    });
    const data = await response.json();
    if (!response.ok) return { statusCode: 502, headers, body: JSON.stringify({ error: data?.error?.message || 'Gemini gagal memproses perintah.' }) };
    const reply = (data.candidates || []).flatMap(c => c.content?.parts || []).map(p => p.text || '').join('\n').trim();
    if (!reply) return { statusCode: 502, headers, body: JSON.stringify({ error: 'Gemini tidak mengembalikan jawaban. Coba lagi.' }) };
    return { statusCode: 200, headers, body: JSON.stringify({ agent: name, reply }) };
  } catch (e) { return { statusCode: 502, headers, body: JSON.stringify({ error: 'Tidak dapat menghubungi Gemini: ' + e.message }) }; }
};

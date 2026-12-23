// ★GASのウェブアプリURL（末尾が /exec）を貼る。設定はこの1か所だけです
const GAS_URL = 'ここに/execで終わるURLを貼る';

// Googleのログイン情報を送らずに通信する（複数アカウントの端末でも使えるように）
async function api(body){
  const res = await fetch(GAS_URL, { method: 'POST', credentials: 'omit', body: JSON.stringify(body) });
  const data = await res.json();
  if (data.failed) throw new Error('通信に失敗しました。もう一度お試しください');
  return data;
}

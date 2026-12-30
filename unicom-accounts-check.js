// 只读检查：列出已存联通账号的尾号（脱敏），不输出完整号码/凭证
const raw = $persistentStore.read("UNICOM_SIGN_ACCOUNTS_V1");
let list = [];
try { list = JSON.parse(raw || "[]"); } catch (e) {}
console.log("共 " + list.length + " 个账号");
list.forEach((a, i) => {
  const m = String(a.mobile || a.tokenUid || a.uid || "");
  const tail = m.length >= 4 ? m.slice(-4) : (m ? "非手机号:" + m.slice(0, 12) : "无号码字段");
  console.log("账号 " + (i + 1) + " 尾号 " + tail + " 有续期凭证=" + Boolean(a.onlineBody) + " 有cookie=" + Boolean(a.cookie));
});
$done();

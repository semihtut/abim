# Instagram açıklaması (kopyala-yapıştır)

Sentinel'deki incident'lar Jira'ya otomatik ticket olarak düşsün 🔐➡️🎫

Gerekenler:
✅ Azure: Sentinel açık bir Log Analytics workspace, Microsoft Sentinel Contributor ve Logic App Contributor rolleri
✅ Jira: Jira Cloud site URL'i, servis hesabının e-postası, id.atlassian.com'dan alınan API token, proje anahtarı (örn. SOC)

Adımlar:
1️⃣ Logic App (playbook) oluştur. Tetikleyici: "Microsoft Sentinel incident". Kısayol olarak Content Hub'daki Jira playbook şablonunu da kurabilirsin.
2️⃣ Jira connector'ında "Create a new issue" aksiyonunu ekle. Title → Summary, Severity → Priority, incident linki → Description.
3️⃣ Automation rule ekle: "When incident is created" → Run playbook. Sentinel'e playbook'un resource group'u için izin vermeyi unutma.
4️⃣ Çift yönlü yap: Jira issue key'ini incident'a yorum olarak yaz, Logic App'in managed identity'sine Sentinel Responder rolü ver, Jira'da kayıt kapanınca webhook ile incident'ı kapat.

🧪 Test incident oluştur, Jira'da ticket'ı gör.

Kaydet 📌 Paylaş 🔁 Takip et 👉

#MicrosoftSentinel #Jira #SOC #SIEM #SOAR #Azure #LogicApps #CyberSecurity #SiberGüvenlik #SecurityAutomation #Atlassian #BlueTeam

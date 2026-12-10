# نشر DIP Master Hub على Railway

## اللي اتعمل في الكود
- `server.js`: سيرفر Node من غير أي مكتبات خارجية. بيعرض الموقع، وبيشغّل نفس `api/chat.js` على `/api/chat`، وفيه `/api/arena` (لوحة المتسابقين في الذاكرة) و `/healthz` لفحص السيرفر. بيرفض يعرض `.env` والنسخ الاحتياطية وملفات السيرفر.
- `package.json`: أمر التشغيل `npm start` (Node 20 أو أحدث).
- `.env.example`: أسماء المتغيرات المطلوبة من غير قيم.
- `.gitignore`: بيستبعد `.env` ومجلدات `_backup*` والمذكرة الأصلية (71 MB) وملف الكويز ومجلد السنين الماضية (الموقع مش بيستخدمهم).
- منطق الموقع نفسه ما اتغيرش.

## 1) رفع الكود على GitHub
من PowerShell جوه فولدر المشروع (لازم تكون مسجّل دخول بحساب `bbbaaa637849-cmyk` أو حساب عنده صلاحية كتابة على الريبو):

```powershell
git push -u origin main
```

لو طلع شباك تسجيل دخول GitHub، سجّل بحساب صاحب الريبو.

## 2) النشر على Railway
1. ادخل railway.com وسجّل دخول بـ GitHub.
2. New Project ← Deploy from GitHub repo ← اختار `bbbaaa637849-cmyk/website` (لو مش ظاهر اضغط Configure GitHub App واديله صلاحية على الريبو).
3. Railway هيكتشف `package.json` لوحده ويشغّل `npm start`. مفيش Build command محتاج.
4. افتح الـ service ← تبويب **Variables** وضيف:
   - `GEMINI_API_KEYS` = مفاتيح Gemini مفصولة بفاصلة `,`
   - `OPENROUTER_API_KEYS` = مفاتيح OpenRouter مفصولة بفاصلة (اختياري، احتياطي)
   - ما تضيفش `PORT`، Railway بيحطه لوحده.
5. Settings ← Networking ← **Generate Domain** هيديك رابط زي `xxxx.up.railway.app`.
6. افتح الرابط وجرّب تبويب المساعد الذكي. لو الشات مش بيرد، شوف Deployments ← View Logs.

## 3) دومين خاص (اختياري)
1. اشتري دومين من أي مسجّل (Namecheap أو Cloudflare Registrar أو Porkbun...)، أو من Railway نفسه لو متاح في حسابك (وده بيظبط الـ DNS لوحده).
2. في Railway: الـ service ← Settings ← Networking ← **Custom Domain** ← اكتب الدومين (مثلاً `www.example.com`).
3. Railway هيديك سجلّين: **CNAME** (الهدف بيكون حاجة زي `xxxx.up.railway.app`) و **TXT** للتحقق. انسخهم زي ما هما من الداشبورد.
4. في لوحة الـ DNS عند المسجّل ضيف السجلين:
   - CNAME: Name = `www` ، Value = الهدف اللي Railway اداهولك.
   - TXT: الاسم والقيمة زي ما Railway كاتبهم بالظبط. من غيره الدومين هيدي 404.
5. لو عاوز الدومين من غير www (`example.com`): لازم المسجّل يدعم CNAME Flattening أو ALIAS/ANAME (Cloudflare بيدعمه). لو مش بيدعم، انقل الـ nameservers لـ Cloudflare، أو استخدم www بس واعمل redirect من الجذر.
6. استنى التحقق (غالباً دقايق، وممكن يوصل 72 ساعة). Railway بيعمل شهادة SSL (https) لوحده.
7. لو بتستخدم Cloudflare: خلي السحابة البرتقالي (Proxy) مقفولة لحد ما الدومين يتحقق.

مراجع: [Working with Domains](https://docs.railway.com/networking/domains/working-with-domains) · [Public Networking](https://docs.railway.com/networking/public-networking)

## تشغيل محلي بنفس السيرفر
```powershell
npm start
```
(محتاج Node مثبت، والمفاتيح كمتغيرات بيئة). أو كمّل استخدم `start_server.bat` زي الأول.

## 4) حماية البيانات (مهم قبل أي تحديث)
- بيانات الطلاب (التقدم، الامتحانات، المحادثات) متخزنة في متصفح كل طالب، فإعادة تشغيل السيرفر أو التحديث مش بيمسحها. من تبويب **الماتريال** الطالب يقدر ينزل نسخة احتياطية (ملف) ويرجعها.
- السيرفر بيخزن لوحة المتسابقين بس. عشان تفضل بعد أي deploy لازم **Volume**: الـ service ← Settings ← Volumes ← Add Volume ← Mount path: `/data`. Railway بيحط المتغير `RAILWAY_VOLUME_MOUNT_PATH` لوحده و `server.js` بيستخدمه تلقائي.
- بعد الـ deploy افتح `/healthz`: لازم يقول `"persistent": true`.
- مع كل تحديث للملفات غيّر `VERSION` في `sw.js` عشان الطلاب ياخدوا النسخة الجديدة (هيظهرلهم زرار "حدّث دلوقتي").

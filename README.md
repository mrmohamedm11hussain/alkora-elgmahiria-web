# الكرة الجماهيرية | AlKora ElGmahiria
تشغيل محلي: `npm i && npm run dev`
النشر على Cloudflare Pages: Build command `npm run build` ، Output directory `dist` (ملف `public/_redirects` يدعم التوجيه داخل التطبيق).
البيانات تجريبية في `src/data.ts` ويتم تحميلها عبر `src/api.ts`؛ استبدل دوال `load()` بطلبات إلى Supabase أو Cloudflare Worker (`VITE_API_BASE`).
تسجيل الدخول: `src/lib.ts` (`signIn` / `signUp`) جاهزة لاستبدالها بـ `supabase.auth`.

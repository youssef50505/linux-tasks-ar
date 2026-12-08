# لينكس بالمصري — Linux Fundamentals بالعربي

[![CI](https://github.com/youssef50505/linux-tasks-ar/actions/workflows/ci.yml/badge.svg)](https://github.com/youssef50505/linux-tasks-ar/actions/workflows/ci.yml)

مرجع عربي بالعامية المصرية لتاسكات **Linux Fundamentals**. الخمس شيتات بتاعة التاسكات متحلولة تمرين تمرين، وكل أمر فيه شرح: بيعمل إيه، ليه بنستخدمه، وإيه اللي هتشوفه على الشاشة. وبعد الشيتات فيه مرجع فني مبني على دليل RHEL الرسمي، وقاموس أوامر كامل في الآخر.

موقع ثابت، HTML وCSS وJS بس، من غير أي مكتبات ولا build step.

## صور من الموقع

الصفحة الرئيسية، بفهرس الفصول والشيتات الخمسة:

![الصفحة الرئيسية](docs/screenshots/home.png)

فصل من الشيتات: التمرين متعلَّم إنه خلص، شريط التقدم فوق بيقرا 3/130، والحل مفتوح بالكومندات:

![فصل من الشيتات مع الحل مفتوح](docs/screenshots/chapter.png)

## اللي جواه

- **7 فصول من الشيتات**: هيكل النظام والفيرجوال ماشين، سطر الأوامر والاختصارات، إدارة الملفات، تدريبات الملفات الـ11، المستخدمين والمجموعات، العمليات والخدمات، والمراجعة الشاملة (43 خطوة).
- **19 فصل مرجعي**: FHS والإقلاع، DNF وRPM، systemd، المستخدمين بعمق، الصلاحيات وACL وumask، sudo، SELinux، firewalld، الشبكات (nmcli/ip/ss)، التخزين وLVM، العمليات والموارد، السجلات، cron وtimers، SSH، الوقت، الأرشفة، معالجة النصوص (grep/sed/awk)، vim، وسكريبتات bash.
- **قاموس أوامر** بأكتر من 170 أمر، مقسّم بالأقسام، وكل أمر بمثال جاهز للنسخ.
- **تفاعلي**: علامة «خلصت» لكل تمرين مع شريط تقدم محفوظ في المتصفح، فتح وقفل الحلول، نسخ أي أمر بضغطة، بحث في كل المحتوى، ووضع ليلي ونهاري.
- واجهة عربية RTL بالكامل، والأوامر ومخرجاتها LTR جوه الصفحة.

## التشغيل محليًا

```bash
git clone https://github.com/youssef50505/linux-tasks-ar.git
cd linux-tasks-ar
python3 -m http.server 8000
# افتح http://localhost:8000
```

مش محتاج npm ولا أي تثبيت. أي سيرفر ملفات ثابتة بيشتغل.

## بنية المشروع

```
index.html            الصفحة الوحيدة
assets/styles.css     التصميم (RTL، وضع ليلي/نهاري، موبايل)
assets/app.js         العرض والتفاعل (بحث، تقدم، نسخ، تنقل)
assets/data-part1-3.js   فصول الشيتات الخمسة
assets/data-ref*.js      الفصول المرجعية
assets/data-glossary.js  قاموس الأوامر
docs/screenshots/     صور الموقع اللي في الـ README
```

المحتوى كله في ملفات بيانات JS، فأي إضافة أو تصحيح بتتم في مكان واحد من غير ما تلمس الكود.

## المصادر

المادة التعليمية مكتوبة من الأول بالعامية المصرية. المرجع الفني اللي راجعته:

- **Red Hat Enterprise Linux 7 System Administrator's Guide** — Red Hat, Inc. (منشور تحت CC BY-SA 3.0)
- **دليل أوامر Red Hat Linux** — مرجع عربي لأوامر RHEL/Rocky/AlmaLinux
- **Linux Bible** — Christopher Negus, Wiley (مرجع للفهم، من غير اقتباس)

الشرح والصياغة والأمثلة كلها من كتابتي. مافيش أي نص منقول من الكتب، ولا ملفات المصدر مرفوعة في الريبو.

## الترخيص

MIT — راجع [LICENSE](LICENSE).

## Production build and deploy

Everything below was run on this commit.

```bash
npm ci            # no dependencies, this only writes the lockfile check
npm run lint      # syntax check every script
npm run build     # publish gates, then dist/
npm test          # 7 checks against the build and the running server
PORT=8080 npm start
```

`npm run build` refuses to publish a page that uses a pictographic character, loads anything from a third party, or points at a file that is not in the tree. It strips HTML comments, stamps the commit into a `build` meta tag and prints the before/after size of every file. It writes `dist/`.

The server reads two variables, listed by name in `.env.example`:

| Variable | Default | Meaning |
| --- | --- | --- |
| `PORT` | `8080` | port to listen on |
| `HOST` | `0.0.0.0` | interface to bind; `127.0.0.1` on a laptop |

Run proof:

```bash
curl -fsS http://localhost:8080/healthz        # {"status":"ok","version":"1.1.0",...}
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8080/   # 200
```

`/healthz` is what a load balancer or a container health check should watch. Every response carries `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer` and a strict Content-Security-Policy. Text is gzipped, pages are revalidated by ETag, and a path that climbs out of `dist/` is refused.

Container (base image pinned by tag):

```bash
docker build -t linux-tasks-ar:1.1.0 .
docker run --rm -p 8080:8080 linux-tasks-ar:1.1.0
curl -fsS http://localhost:8080/healthz
```

Any static host also works: publish `dist/`.

## Changelog

### 1.1.0

- Added a production build (`npm run build`) with three publish gates, a `dist/` artifact, a commit stamp and a size report.
- Added a zero-dependency server with `PORT`/`HOST`, gzip, ETag, security headers and `/healthz`, a multi-stage `Dockerfile` with a `HEALTHCHECK`, `.env.example`, and a CI workflow that builds, tests, serves the build and builds the image on Node 20 and 22.
- Added seven tests: the build output and the running server.
- Removed every pictographic character from the interface.
- Replaced the Google Fonts links with local copies under assets/fonts/, so the page loads nothing from a third party. - Replaced the sun, moon and check characters with the words ليلي، نهاري، تم and اتنسخ.

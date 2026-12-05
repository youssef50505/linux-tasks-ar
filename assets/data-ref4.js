/* الفصول المرجعية: المهام المجدولة، SSH، الوقت، الأرشفة */
window.SITE_CHAPTERS = window.SITE_CHAPTERS || [];
window.SITE_CHAPTERS.push(
{
  id: "r13", num: "R13", kind: "ref",
  title: "المهام المجدولة: cron وat وtimers",
  sub: "خلي السيرفر يشتغل وأنت نايم، واتأكد إنه فعلًا اشتغل",
  source: "مرجع: RHEL 7 SysAdmin Guide — Automating System Tasks",
  intro: "أي مهمة بتتكرر بإيدك كل يوم، لازم تتحول لمهمة مجدولة. المشكلة إن cron فيه فخاخ: البيئة مختلفة، والمستخدم مختلف، والأمر ممكن يشتغل ومايعملش حاجة. الفصل ده بيوريك الشغل الصح.",
  tasks: [
    { id: "r13-t1", title: "صيغة crontab",
      goal: "تقرا السطر وتكتبه صح من أول مرة.",
      steps: [
        { type: "table", title: "الخمس خانات",
          head: ["الخانة", "المدى", "مثال"],
          rows: [["دقيقة","0-59","*/5 كل 5 دقايق"],["ساعة","0-23","2 يعني 2 صباحًا"],["يوم الشهر","1-31","1 أول الشهر"],["الشهر","1-12","* كل الشهر"],["يوم الأسبوع","0-7 (0 و7 = الأحد)","1-5 أيام العمل"]]
        },
        { label: "أمثلة عملية", cmd: "crontab -l", why: "بعد ما تحفظ، ده اللي بيرجعها. أمثلة: */5 * * * * (كل 5 دقايق)، 0 2 * * * (2 صباحًا يوميًا)، 0 3 * * 0 (3 صباحًا كل أحد)." },
        { label: "عدّل", cmd: "crontab -e", why: "بيفتح crontab الخاص بك في المحرر. تحفظ، وهو بيتحقق من الصيغة. لو الملف اتكتب غلط، cron بيبعت لك بريد بالخطأ." },
        { label: "للمستخدمين التانيين", cmd: "sudo crontab -u devops -e", why: "الـu بيشتغل على crontab مستخدم تاني. من غيرها أنت بتعدل بتاعك أنت." }
      ],
      note: "أشهر سؤال في المقابلات: الفرق بين */5 في خانة الدقيقة و5. الأول كل 5 دقايق، والتاني الدقيقة 5 بس من كل ساعة." },
    { id: "r13-t2", title: "الفخاخ اللي بتخلي cron مايشتغلش",
      goal: "المهمة بتشتغل يدوي وبتفشل في cron، والسبب دايمًا واحد من دول.",
      steps: [
        { text: "cron بيشتغل ببيئة فاضية تقريبًا: PATH قصير، ومفيش متغيرات بتاعتك، ومفيش تيرمينال. عشان كده أمر بيشتغل في التيرمينال وبيفشل في cron." },
        { label: "استخدم مسارات كاملة", cmd: "0 2 * * * /usr/bin/tar -czf /backup/home.tgz /home >> /var/log/backup.log 2>&1", why: "المسار الكامل للأمر والملفات، وتوجيه المخرجات والخطأ لملف. من غير التوجيه، أي خطأ بيروح في البريد ومش هتشوفه." },
        { label: "حدد البيئة", cmd: "PATH=/usr/local/bin:/usr/bin:/bin\nSHELL=/bin/bash\n0 2 * * * /usr/bin/backup.sh", why: "أول سطور في الـcrontab بتحدد البيئة. ده بيحل نص مشاكل cron." },
        { label: "اتأكد إنه اشتغل", cmd: "grep CRON /var/log/cron | tail -5", why: "cron بيسجل كل تنفيذ في /var/log/cron (أو syslog في Ubuntu). لو مافيش سطر، المهمة ما اشتغلتش أصلًا." },
        { label: "خدمة cron شغالة؟", cmd: "systemctl is-active crond; systemctl is-enabled crond", why: "لو الخدمة واقفة مافيش أي مهمة هتشتغل. ده أول حاجة تتأكد منها." }
      ],
      warn: "ممنوع تحط كلمة سر أو مفتاح في crontab. الملف بيتقرا بسهولة، وأي حد يشوفه بيشوف الأمر كامل." },
    { id: "r13-t3", title: "at: مرة واحدة",
      goal: "مهمة في وقت محدد مرة واحدة بس.",
      steps: [
        { label: "جدول", cmd: "echo \"/usr/bin/backup.sh\" | at 23:30", why: "بياخد الأمر من stdin ويجدوله. الوقت بصيغ مرنة: 23:30، noon، now + 1 hour، tomorrow." },
        { label: "شوف المجدول", cmd: "atq; at -l", why: "قائمة المهام المجدولة للمستخدم. الـatq اختصار." },
        { label: "شوف محتوى مهمة", cmd: "at -c 3 | tail -20", why: "بيعرض الأمر والبيئة اللي هتتنفذ بيها. مفيد لما المهمة تفشل." },
        { label: "امسح", cmd: "atrm 3", why: "بيشيل المهمة رقم 3." }
      ] },
    { id: "r13-t4", title: "systemd timers",
      goal: "البديل الحديث: أدق ومسجل أحسن.",
      steps: [
        { label: "شوف الموجود", cmd: "systemctl list-timers --all", why: "كل المؤقتات وآخر تنفيذ والتنفيذ الجاي. أوضح بكتير من crontab -l." },
        { label: "اكتب timer", cmd: "sudo tee /etc/systemd/system/backup.timer > /dev/null <<'EOF'\n[Unit]\nDescription=Daily backup\n\n[Timer]\nOnCalendar=daily\nPersistent=true\n\n[Install]\nWantedBy=timers.target\nEOF", why: "الـPersistent=true معناها لو الجهاز كان مقفول في وقت التنفيذ، بيتنفذ أول ما يقوم. cron مابيعملش كده." },
        { label: "شغّله", cmd: "sudo systemctl daemon-reload && sudo systemctl enable --now backup.timer", why: "زي أي وحدة: daemon-reload ثم enable. والخدمة backup.service هي اللي بتتنفذ." },
        { label: "اختبر بدون انتظار", cmd: "sudo systemctl start backup.service; journalctl -u backup.service -n 20", why: "بتشغل الخدمة فورًا للتأكد إنها شغالة، بدل ما تستنى يوم كامل." }
      ],
      oldnew: "الكتاب بيشرح cron وat كأساس. systemd timers هي الإضافة الحديثة اللي بتتفوق في التسجيل والاعتمادية، لكن cron لسه موجود ومدعوم وبيستخدم في كل مكان، فالاتنين لازم تعرفهم." }
  ]
},
{
  id: "r14", num: "R14", kind: "ref",
  title: "SSH والوصول عن بعد",
  sub: "مفاتيح بدل كلمات السر، ونقل ملفات، ونسخ احتياطي عن بعد",
  source: "مرجع: RHEL 7 SysAdmin Guide — OpenSSH",
  intro: "كل شغلك على السيرفرات هيعدي من SSH. الفصل ده بيوريك الدخول بالمفاتيح، وإزاي تمنع كلمات السر، وإزاي تنقل ملفات وتعمل نفق لما تحتاجه.",
  tasks: [
    { id: "r14-t1", title: "مفاتيح SSH",
      goal: "الدخول من غير كلمة سر، وبأمان أعلى.",
      steps: [
        { label: "اعمل مفتاح", cmd: "ssh-keygen -t ed25519 -C \"youssef@laptop\"", why: "ed25519 أحدث وأقصر وأأمن من rsa. الـC تعليق للتمييز بين المفاتيح. المفتاح العام (.pub) بيتنسخ للسيرفر، والخاص بيفضل عندك وممنوع يخرج منه أبدًا." },
        { label: "انسخ المفتاح", cmd: "ssh-copy-id youssef@192.168.1.50", why: "بيضيف المفتاح العام في ~/.ssh/authorized_keys على السيرفر. بعدها الدخول من غير كلمة سر." },
        { label: "جرّب", cmd: "ssh youssef@192.168.1.50", why: "لو دخل من غير سؤال، يبقى شغال. لو لسه بيسأل، اتأكد من صلاحيات ~/.ssh (700) و authorized_keys (600) على السيرفر." },
        { label: "ملف الإعداد", cmd: "cat ~/.ssh/config", why: "بتعرّف فيه أسماء مختصرة: Host db + HostName + User + IdentityFile. بعدها ssh db بدل الأمر الطويل." }
      ] },
    { id: "r14-t2", title: "تأمين sshd",
      goal: "تقفل الباب اللي بيتهاجم كل يوم.",
      steps: [
        { label: "شوف الإعداد", cmd: "sudo grep -E \"^PermitRootLogin|^PasswordAuthentication|^Port\" /etc/ssh/sshd_config", why: "الإعدادات الحساسة: السماح بدخول root، السماح بكلمة سر، والبورت. السيرفر المعرّض للإنترنت بيتهاجم بمئات المحاولات يوميًا." },
        { label: "اقفل الدخول بكلمة سر", cmd: "sudo sed -i 's/^#\\?PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config", why: "بعد ما تتأكد إن المفتاح شغال، اقفل كلمة السر. ده بيقفل 99% من الهجمات الآلية." },
        { label: "اقفل root", cmd: "sudo sed -i 's/^#\\?PermitRootLogin.*/PermitRootLogin no/' /etc/ssh/sshd_config", why: "الدخول بمستخدم عادي ثم sudo أفضل. لو اتسرق مفتاح، مش هتبقى root على طول." },
        { label: "طبّق", cmd: "sudo sshd -t && sudo systemctl restart sshd", why: "الـsshd -t بيتحقق من صيغة الملف قبل إعادة التشغيل. لو فيه خطأ، إعادة التشغيل بتقفل SSH خالص وممكن تخسر السيرفر." }
      ],
      warn: "قبل ما تقفل كلمة السر أو تغير البورت، افتح تيرمينال تاني واتأكد إنك تقدر تدخل بالطريقة الجديدة. ماتقفلش الباب وإنت لسه بره." },
    { id: "r14-t3", title: "نقل الملفات",
      goal: "scp وrsync والفرق بينهم.",
      steps: [
        { label: "نسخة بسيطة", cmd: "scp report.pdf youssef@192.168.1.50:/home/youssef/", why: "نقل ملف واحد عبر SSH. بسيط لكن مابيكملش لو انقطع، وبيبطأ في المجلدات الكبيرة." },
        { label: "مجلد كامل", cmd: "scp -r ./project youssef@192.168.1.50:/srv/", why: "الـr للمجلدات. خد بالك: بيبني مجلد جديد جوه الوجهة لو المسار مش موجود." },
        { label: "النسخ الذكي", cmd: "rsync -avz --progress ./project/ youssef@192.168.1.50:/srv/project/", why: "a يحافظ على الصلاحيات والتواريخ، v تفاصيل، z ضغط. الفرق الحقيقي: بينقل التغييرات بس، ولو انقطع يكمل. ده اللي بتستخدمه في النسخ الاحتياطي." },
        { label: "احذف المحذوف", cmd: "rsync -av --delete ./site/ user@host:/var/www/site/", why: "الـ--delete بيشيل من الوجهة أي ملف مش موجود في المصدر، فتبقى نسخة مطابقة. خطير لو المصدر ناقص — جرب بـ--dry-run الأول." }
      ] },
    { id: "r14-t4", title: "أنفاق وتمرير",
      goal: "توصل لخدمة داخلية من غير ما تفتحها للعالم.",
      steps: [
        { label: "نفق محلي", cmd: "ssh -L 8080:localhost:80 youssef@192.168.1.50", why: "بيخلي localhost:8080 عندك يوصل لبورت 80 على السيرفر. بتستخدمه تشوف واجهة إدارة داخلية من غير ما تفتح بورت." },
        { label: "أمر واحد عن بعد", cmd: "ssh youssef@192.168.1.50 \"df -h; uptime\"", why: "بينفذ الأمر ويرجع الناتج. مفيد في السكريبتات على عدة سيرفرات." },
        { label: "من غير كلمة سر في السكريبت", cmd: "ssh -i ~/.ssh/id_ed25519 -o BatchMode=yes host uptime", why: "الـBatchMode بيمنع أي سؤال تفاعلي، فالسكريبت بيفشل بوضوح بدل ما يعلّق." }
      ] }
  ]
},
{
  id: "r15", num: "R15", kind: "ref",
  title: "الوقت والمنطقة الزمنية",
  sub: "ليه الساعة الغلط بتعمل مشاكل مش مفهومة",
  source: "مرجع: RHEL 7 SysAdmin Guide — Configuring the Date and Time / NTP with chrony",
  intro: "ساعة السيرفر مش رفاهية: شهادات SSL بتفشل، الـlogs بتترتب غلط، والمهام المجدولة بتشتغل في وقت غلط، والمصادقة بين السيرفرات بتقع. الفصل ده قصير بس بيوفر مشاكل كبيرة.",
  tasks: [
    { id: "r15-t1", title: "timedatectl",
      goal: "أمر واحد لكل حاجة عن الوقت.",
      steps: [
        { label: "الحالة", cmd: "timedatectl", why: "الوقت المحلي، الـUTC، المنطقة الزمنية، ومزامنة الـNTP (مفعلة ولا لأ). أول أمر في أي مشكلة وقت." },
        { label: "غيّر المنطقة", cmd: "sudo timedatectl set-timezone Africa/Cairo", why: "المنطقة الزمنية بتحدد التوقيت المحلي. الـUTC جوه النظام ما بيتغيرش، والتحويل بيحصل في العرض." },
        { label: "شوف المناطق المتاحة", cmd: "timedatectl list-timezones | grep -i cairo", why: "الأسماء بصيغة Area/City. كتابة اسم غلط بترجع خطأ واضح." },
        { label: "فعّل المزامنة", cmd: "sudo timedatectl set-ntp true", why: "بيشغّل chronyd أو systemd-timesyncd. لو عايز تحدد الوقت بإيدك، لازم تقفل المزامنة الأول: set-ntp false" }
      ] },
    { id: "r15-t2", title: "chrony: المزامنة الفعلية",
      goal: "تعرف ساعة السيرفر مظبوطة ولا لأ.",
      steps: [
        { label: "المصادر", cmd: "chronyc sources -v", why: "قائمة خوادم الوقت وحالتها. علامة ^* معناها المصدر اللي متزامن معاه حاليًا." },
        { label: "دقة التزامن", cmd: "chronyc tracking", why: "بيعرض الفرق بين ساعتك وساعة المصدر. لو الفرق كبير (ثواني)، فيه مشكلة حقيقية." },
        { label: "الإعداد", cmd: "grep -E \"^(server|pool)\" /etc/chrony.conf", why: "المصادر. في بيئة معزولة عن الإنترنت بتحط سيرفر داخلي. بعد التعديل: systemctl restart chronyd" },
        { label: "اختبر", cmd: "date -u; date", why: "الـu للـUTC، والتاني للمحلي. الفرق بينهم لازم يساوي فرق منطقتك الزمنية." }
      ],
      oldnew: "الكتاب فيه فصلين: ntpd وchrony. chrony هو الافتراضي في RHEL 7 وما بعده لأنه بيتزامن أسرع وبيشتغل أحسن مع الشبكات المتقطعة. ntpd لسه موجود للتوافق مع أنظمة قديمة." }
  ]
},
{
  id: "r16", num: "R16", kind: "ref",
  title: "الأرشفة والضغط",
  sub: "tar بأشكاله، وgzip وxz وzip",
  source: "مرجع: دليل أوامر Red Hat + Linux Bible",
  intro: "الأرشيف مش ضغط، والضغط مش أرشيف. tar بيجمع ملفات في ملف واحد، والأدوات التانية بتصغّر الحجم. الفصل ده بيوضح الفرق وإزاي تجمعهم، وإزاي تتأكد إن الأرشيف سليم قبل ما تعتمد عليه.",
  tasks: [
    { id: "r16-t1", title: "tar: الحروف الأربعة",
      goal: "c وx وt وf وكل حاجة بعديهم.",
      steps: [
        { type: "table", title: "الحروف",
          head: ["الحرف", "معناه", "الاستخدام"],
          rows: [["c","create","أرشيف جديد"],["x","extract","فك الأرشيف"],["t","list","اعرض المحتوى من غير فك"],["f","file","اسم الملف (لازم يكون آخر الحروف)"],["v","verbose","اعرض الملفات أثناء العمل"],["z","gzip","ضغط أو فك gzip"],["J","xz","ضغط xz أقوى وأبطأ"],["C","directory","فك في مجلد محدد"]]
        },
        { label: "اعمل أرشيف مضغوط", cmd: "tar -czvf /backup/etc-$(date +%F).tar.gz /etc", why: "c إنشاء، z ضغط، v تفاصيل، f اسم الملف. حطيت التاريخ في الاسم عشان كل يوم أرشيف مختلف. الـ$(date +%F) بيرجع 2026-12-05." },
        { label: "اعرض المحتوى", cmd: "tar -tzvf /backup/etc-2026-12-05.tar.gz | head", why: "t بيعرض من غير فك. دايمًا اعمل ده قبل الفك، عشان تعرف إيه اللي جوه ومتأكد إن الأرشيف سليم." },
        { label: "فك في مكان محدد", cmd: "mkdir -p /tmp/restore && tar -xzvf /backup/etc-2026-12-05.tar.gz -C /tmp/restore", why: "الـC بيحدد الوجهة. من غيره هيفك فوق الملفات الأصلية في مكانك الحالي، وده خطر." }
      ],
      warn: "tar بيحفظ المسارات كما هي. أرشيف معمول من / هيفك فوق / لو فككته من غير C. دايمًا افك في مجلد مؤقت الأول." },
    { id: "r16-t2", title: "الضغط: gzip وxz وzip",
      goal: "تعرف تختار الأداة الصح.",
      steps: [
        { label: "gzip", cmd: "gzip -k bigfile.log; ls -lh bigfile.log.gz", why: "سريع ومتوازن، وبيستبدل الملف الأصلي بالنسخة المضغوطة إلا لو استخدمت -k. مفيد للسجلات." },
        { label: "xz", cmd: "xz -k -9 bigfile.log", why: "ضغط أعلى بكتير وبطيء أكتر. مناسب للأرشيفات اللي هتتنقل مرة واحدة." },
        { label: "zip للمشاركة", cmd: "zip -r project.zip project/", why: "zip بينتج ملف يفك على ويندوز من غير أدوات إضافية. لو بتشارك مع حد مش على لينكس، ده الاختيار العملي." },
        { label: "فك الضغط", cmd: "gunzip bigfile.log.gz; unzip project.zip -d /tmp/project", why: "gunzip لـ.gz، وunzip لـ.zip. الـxz بيتفك بـunxz أو xz -d." }
      ] },
    { id: "r16-t3", title: "التحقق والمقارنة",
      goal: "أتأكد إن الملف وصل سليم.",
      steps: [
        { label: "بصمة الملف", cmd: "sha256sum bigfile.tar.gz", why: "بصمة رقمية. لو الملف اتغير ولو بحرف، البصمة بتتغير تمامًا. بتقارنها بعد النقل للتأكد من السلامة." },
        { label: "قارن نسختين", cmd: "sha256sum a.tar.gz b.tar.gz", why: "نفس البصمة = نفس المحتوى بالظبط." },
        { label: "اختبر الأرشيف", cmd: "gzip -t bigfile.tar.gz && echo OK", why: "الـt بيختبر سلامة الملف المضغوط من غير فك. أسرع من إنك تفك وتتأكد." }
      ] }
  ]
}
);

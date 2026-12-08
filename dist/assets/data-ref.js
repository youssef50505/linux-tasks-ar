/* الفصول المرجعية — مبنية على RHEL 7 System Administrator's Guide ودليل أوامر Red Hat وLinux Bible، والصياغة بالعامية المصرية */
window.SITE_CHAPTERS = window.SITE_CHAPTERS || [];
window.SITE_CHAPTERS.push(
{
  id: "r1", num: "R1", kind: "ref",
  title: "هيكل النظام والإقلاع",
  sub: "الشجرة المعيارية، أنواع الملفات، وإيه اللي بيحصل من لحظة الضغط على زر التشغيل",
  source: "مرجع: RHEL 7 SysAdmin Guide — Getting Started / Working with GRUB 2",
  intro: "قبل أي أمر، لازم تعرف النظام مرتّب إزاي. الشجرة مش عشوائية: فيه معيار اسمه FHS بيحدد كل directory ومحتواه، وده اللي بيخليك تلاقي أي إعداد في أي توزيعة. وبعدها تعرف رحلة الإقلاع، لأن أغلب أعطال السيرفرات بتحصل فيها.",
  tasks: [
    { id: "r1-t1", title: "شجرة الملفات المعيارية (FHS)",
      goal: "تعرف فين كل نوع ملف، وده اللي بيوفر عليك ساعات بحث.",
      steps: [
        { label: "المرجع الرسمي للشجرة", cmd: "man hier", why: "صفحة man مخصصة لوصف هيكل نظام الملفات. أي سؤال «الملف ده مكانه فين؟» إجابته هنا، مش في رأي حد على منتدى." },
        { label: "شوف الجذر بتفاصيله", cmd: "ls -l /", why: "العمود الأول بيوريك نوع كل عنصر: d مجلد، l رابط، - ملف عادي. والعمود الأخير بيوريك إن كتير من المجلدات (bin, lib, sbin) بقت روابط لـ /usr في التوزيعات الحديثة." },
        { type: "table", title: "مجلدات إضافية لازم تعرفها غير التسعة الأساسية",
          head: ["المسار", "وظيفته"],
          rows: [
            ["/etc", "إعدادات النظام كله، وأي خدمة إعدادها هنا. من غيرها النظام بيقوم بإعدادات افتراضية."],
            ["/etc/sysconfig", "إعدادات على مستوى النظام في RHEL (الشبكة، الساعة، لوحة المفاتيح)."],
            ["/etc/systemd/system", "وحدات systemd اللي أنت كتبتها أو عدّلتها، ودي بتغلب وحدات الحزمة."],
            ["/var/log", "السجلات. أول مكان تروحه لما حاجة تفشل."],
            ["/var/lib", "بيانات الخدمات اللي بتتغير (قواعد بيانات، حالة الحزم)."],
            ["/usr/lib", "مكتبات وملفات مساعدة للبرامج. مافيهاش إعدادات تتعدل."],
            ["/opt", "برامج خارجية بتتحط كحزمة كاملة في مجلدها."],
            ["/srv", "بيانات الخدمات اللي بتقدمها للشبكة (مواقع، FTP)."],
            ["/run", "بيانات مؤقتة من آخر إقلاع (PID files, sockets) وبتتمسح مع الريستارت."],
            ["/mnt و /media", "نقاط وصل مؤقتة للأقراص والشبكة. /media بيستخدمها النظام للأقراص اللي بتتركب تلقائيًا."]
          ] }
      ],
      note: "قاعدة عملية: الإعدادات في /etc، البيانات اللي بتكبر في /var، البرامج في /usr، والبيانات المؤقتة في /tmp و /run. أي ملف مش داخل في الأربعة دول، اسأل نفسك هو بيعمل إيه هنا." },

    { id: "r1-t2", title: "أنواع الملفات في لينكس",
      goal: "كل حاجة تقريبًا ملف، حتى الأجهزة. تعرف تقرا نوعها من ls -l.",
      steps: [
        { label: "اعرف نوع أي عنصر", cmd: "file /bin/ls /etc/passwd /dev/sda /bin", why: "file بيقرا محتوى الملف ويقولك نوعه الحقيقي، مش بس امتداده. الامتداد في لينكس مجرد جزء من الاسم." },
        { label: "كل التفاصيل مرة واحدة", cmd: "stat /etc/passwd", why: "stat بيوريك كل حاجة: النوع، الحجم، الـinode، عدد الروابط، الصلاحيات، والثلاث تواريخ (atime آخر قراءة، mtime آخر تعديل للمحتوى، ctime آخر تغيير للـinode)." },
        { type: "table", title: "الحرف الأول في ls -l ونوعه",
          head: ["الحرف", "النوع", "مثال"],
          rows: [
            ["-", "ملف عادي (نص، صورة، برنامج)", "/etc/passwd"],
            ["d", "مجلد", "/home"],
            ["l", "رابط رمزي (symlink)", "/bin -> usr/bin"],
            ["b", "جهاز بلوك (قرص)", "/dev/sda"],
            ["c", "جهاز حرف (طرفية، null)", "/dev/tty, /dev/null"],
            ["s", "socket (اتصال بين برنامجين)", "/run/dbus/system_bus_socket"],
            ["p", "pipe مسمّى (قناة بين عمليتين)", "mkfifo mypipe"]
          ] },
        { label: "جرّب الحاجات الوهمية", cmd: "echo hello > /dev/null; ls -l /proc/cpuinfo; cat /proc/cpuinfo | head -5", why: "/dev/null بيرمي أي حاجة تتكتب فيه. /proc ملفات وهمية الـkernel بيولّدها وقت القراءة، مش موجودة على القرص، وعشان كده حجمها صفر." }
      ] },

    { id: "r1-t3", title: "رحلة الإقلاع من الزر لسطر الأوامر",
      goal: "تعرف كل مرحلة وإزاي تشخّص عطل فيها.",
      steps: [
        { text: "الترتيب: الـ firmware (BIOS أو UEFI) بيدور على قرص فيه bootloader ← GRUB بيقرا إعداداته ويحمّل الـkernel والـinitramfs ← الـkernel بيشغّل العتاد ويركب نظام ملفات الجذر ← systemd بياخد القيادة ويشغّل الـtarget الافتراضي وخدماته." },
        { label: "اعرف إنت على أي target", cmd: "systemctl get-default", why: "الـtarget هو مستوى التشغيل الجديد بدل runlevels القديمة. graphical.target للواجهة، multi-user.target لسيرفر من غير واجهة." },
        { label: "شوف مراحل الإقلاع بالتفصيل", cmd: "systemd-analyze blame | head -15", why: "بيوريك كل خدمة واخدة كام ثانية في الإقلاع، مرتبة من الأبطأ. ده أول أمر بتشغله لما السيرفر بيقوم ببطء." },
        { label: "سجل آخر إقلاع", cmd: "journalctl -b -p err", why: "الـ b محصور في آخر إقلاع، والـ p err يعرض الأخطاء بس. لو عايز الإقلاع اللي قبله: journalctl -b -1." },
        { label: "رسايل الـkernel", cmd: "dmesg | tail -30", why: "dmesg بيوريك اللي الـkernel نفسه قاله: العتاد اللي اتعرّف، الأقراص، وأخطاء الدرايفرات. مشاكل الهاردوير بتظهر هنا قبل أي مكان تاني." },
        { label: "إعدادات GRUB", cmd: "sudo cat /etc/default/grub", why: "الملف ده اللي بيتحكم في قائمة الإقلاع. أي تعديل فيه لازم بعده: sudo grub2-mkconfig -o /boot/grub2/grub.cfg عشان يتطبق." }
      ],
      note: "لو النظام واقف على rescue mode، أول حاجة: journalctl -xb لعرض سجل الإقلاع كامل، وتدور على failed." },

    { id: "r1-t4", title: "أوامر معلومات النظام اللي بتتسأل في أي مقابلة",
      goal: "تجاوب على «إيه مواصفات السيرفر ده؟» في عشر ثواني.",
      steps: [
        { label: "الهوية الكاملة", cmd: "hostnamectl", why: "اسم الجهاز، نوع الـvirtualization، التوزيعة، الـkernel، والمعمارية في شاشة واحدة." },
        { label: "المعالج", cmd: "lscpu", why: "عدد الأنوية، الـthreads، المعمارية، والـcache. مفيد لما تحدد قد إيه عمليات تقدر تشغل بالتوازي." },
        { label: "الذاكرة", cmd: "free -h", why: "الـ total والمستخدم والمتاح والـcache. خد بالك: عمود available هو المهم مش free، لأن لينكس بيستخدم الذاكرة الفاضية كـcache ويسيبها لما يحتاجها." },
        { label: "من إمتى شغال", cmd: "uptime", why: "مدة التشغيل وعدد المستخدمين ومتوسط التحميل (load average) لآخر 1 و5 و15 دقيقة. لو الـload أعلى من عدد الأنوية، فيه ازدحام." },
        { label: "العتاد", cmd: "lspci | head; lsusb", why: "lspci لكروت الشاشة والشبكة، lsusb للأجهزة الموصولة. أول خطوة لما جهاز مش شغال." },
        { label: "الوحدات المحمّلة", cmd: "lsmod | head -10", why: "الـkernel modules المحمّلة. لو درايفر مش ظاهر هنا، يبقى مش محمّل، والعتاد مش هيشتغل." }
      ] }
  ]
},
{
  id: "r2", num: "R2", kind: "ref",
  title: "الحزم: DNF وRPM",
  sub: "تثبيت البرامج وإدارتها من غير ما تكسر النظام",
  source: "مرجع: RHEL 7 SysAdmin Guide — YUM (النسخة الحديثة dnf)",
  intro: "في لينكس مش بتنزّل setup.exe. البرامج بتتوزع كحزم (packages) جوه مستودعات (repositories)، والأداة بتحل التبعيات وتنزّل اللي محتاجه مع بعض. الفصل ده هو اللي بيمنعك من إنك تكسر النظام بحزمة غلط.",
  tasks: [
    { id: "r2-t1", title: "المفاهيم قبل الأوامر",
      goal: "تعرف إيه هو المستودع والحزمة والتبعية، وإيه الفرق بين dnf وrpm.",
      steps: [
        { text: "الحزمة ملف .rpm فيه البرنامج + معلومات عنه (الإصدار، التبعيات، الملفات اللي هيحطها). المستودع مكان على الشبكة فيه فهرس الحزم. dnf بيقرا الفهرس، يحل التبعيات، وينزّل. rpm بينفذ حزمة واحدة بس ومش بيحل حاجة." },
        { label: "شوف المستودعات المفعّلة", cmd: "dnf repolist", why: "كل مستودع مفعّل وعدد الحزم فيه. لو الأرقام صفر، يبقى المستودع مش متاح والشبكة أو الاشتراك فيه مشكلة." },
        { label: "افهم التبعية عمليًا", cmd: "dnf info httpd", why: "بيوريك الإصدار والحجم والوصف والتبعيات. الحزمة اللي محتاجة حزم تانية dnf هيجيبها لوحده، وده الفرق الجوهري عن rpm -i." }
      ] },
    { id: "r2-t2", title: "البحث والتثبيت والإزالة",
      goal: "تدور، تثبت، وتشيل من غير ما تسيب النظام ناقص.",
      steps: [
        { label: "دوّر", cmd: "dnf search nginx", why: "بيدور في الاسم والوصف. لو عايز في الحزم المثبتة بس: dnf list installed | grep nginx" },
        { label: "التفاصيل قبل التثبيت", cmd: "dnf info nginx", why: "الإصدار والحجم والتبعيات ومصدر الحزمة. عادة كويسة قبل أي تثبيت على سيرفر إنتاج." },
        { label: "ثبّت", cmd: "sudo dnf install -y nginx", why: "الـ -y بتوافق على كل الأسئلة. على سيرفر إنتاج، شيل الـ -y عشان تشوف بالظبط إيه اللي هيتثبت." },
        { label: "شيل", cmd: "sudo dnf remove nginx", why: "بيشيل الحزمة، وبيسأل عن الحزم اللي بقت مش محتاجة. الـ autoremove بيشيل التبعيات اللي مابقاش ليها لازمة." },
        { label: "حدّث", cmd: "sudo dnf update", why: "بيحدّث كل الحزم المثبتة. على سيرفر، استخدم dnf update --security لو عايز تحديثات الأمان بس." },
        { label: "مجموعات كاملة", cmd: "sudo dnf group list; sudo dnf group install \"Development Tools\"", why: "المجموعات بتثبت حزم مترابطة مرة واحدة (أدوات تطوير، خادم ويب). أنسب من تثبيت 20 حزمة يدويًا." }
      ],
      warn: "ما تعملش update لكل حاجة على سيرفر إنتاج من غير خطة رجوع. شوف الأول: sudo dnf check-update" },
    { id: "r2-t3", title: "dnf history: تراجع عن تثبيت غلط",
      goal: "أهم ميزة بتنجدك بعد غلطة.",
      steps: [
        { label: "شوف كل العمليات", cmd: "sudo dnf history", why: "كل عملية تثبيت أو إزالة أو تحديث برقم. الرقم ده هو اللي هتستخدمه في التراجع." },
        { label: "تفاصيل عملية", cmd: "sudo dnf history info 12", why: "بتشوف الحزم اللي اتغيرت في العملية رقم 12 بالظبط." },
        { label: "ارجع لحالة قبل العملية", cmd: "sudo dnf history undo 12", why: "بيعكس العملية: يشيل اللي اتثبت ويرجّع اللي اتشال. ده أقرب حاجة لـctrl+z في إدارة الحزم." }
      ] },
    { id: "r2-t4", title: "rpm: القراءة والتفتيش",
      goal: "تعرف الحزمة دي جاية منين وبتحتوي على إيه، وتتحقق من سلامتها.",
      steps: [
        { label: "هل الحزمة مثبتة؟", cmd: "rpm -q httpd", why: "الـ q استعلام. لو مش مثبتة بيرجع package httpd is not installed. مع dnf: dnf list installed httpd" },
        { label: "إيه ملفاتها؟", cmd: "rpm -ql httpd | head -20", why: "كل ملف جوه الحزمة ومساره. مفيد لما تدور على ملف إعداد جوه حزمة كبيرة." },
        { label: "الملف ده بتاع أنهي حزمة؟", cmd: "rpm -qf /etc/httpd/conf/httpd.conf", why: "بيقولك الحزمة المالكة للملف. لو الملف مش تابع لحزمة، يبقى حد عمله بإيده، وده بيوضح مشاكل كتير." },
        { label: "التحقق من التعديل", cmd: "sudo rpm -Va | head", why: "بيقارن الملفات بالبصمة الأصلية ويوريك اللي اتغير. حلو لاكتشاف ملف اتعدل أو اتمسح." },
        { label: "تفاصيل الحزمة", cmd: "rpm -qi httpd", why: "الإصدار والمصدر والتاريخ والوصف. الـ qi معلومات، والـ ql ملفات." }
      ] },
    { id: "r2-t5", title: "الحزم المحلية وstreams",
      goal: "تثبت ملف rpm منزّل، وتختار إصدار برنامج (PHP 7.4 مقابل 8.1).",
      steps: [
        { label: "ثبّت ملف rpm محلي", cmd: "sudo dnf install ./package.rpm", why: "dnf بيعرف يحل تبعيات الملف المحلي، بعكس rpm -i اللي بيفشل لو فيه تبعية ناقصة." },
        { label: "اعرض الـstreams المتاحة", cmd: "dnf module list php", why: "Module streams بتسمح يكون عندك أكثر من إصدار من نفس الحزمة، وتختار واحد. ده الحل الحديث لمشكلة «عايز PHP قديم شوية»." },
        { label: "اختار إصدار", cmd: "sudo dnf module reset php; sudo dnf module enable php:8.1; sudo dnf install php", why: "الـreset بيرجع للحالة الأصلية، والـenable بيثبت الاختيار، وبعدها التثبيت بياخد الإصدار ده." }
      ],
      oldnew: "دليل RHEL 7 كله بيتكلم عن yum. dnf هو نفس الفكرة بتطبيق أحدث وأسرع، وأغلب أوامر yum شغالة زي ما هي لأن dnf بيوفر alias ليها. لو لقيت yum في كتاب قديم، اقراها dnf." }
  ]
},
{
  id: "r3", num: "R3", kind: "ref",
  title: "systemd: الخدمات والوحدات",
  sub: "إزاي لينكس بيشغّل ويدير كل حاجة بعد الإقلاع",
  source: "مرجع: RHEL 7 SysAdmin Guide — Managing Services with systemd",
  intro: "systemd هو أول برنامج بيشتغل بعد الـkernel، وهو المسؤول عن تشغيل كل الخدمات بالترتيب الصح وبالاعتماديات. الفهم ده هو الفرق بين واحد بيعيد تشغيل السيرفر لما حاجة تعلق، وواحد بيعرف يوقف خدمة واحدة ويصلحها.",
  tasks: [
    { id: "r3-t1", title: "مفهوم الوحدة (unit)",
      goal: "تعرف إن كل حاجة في systemd وحدة ليها نوع وملف.",
      steps: [
        { text: "الوحدة ملف إعداد بامتداد بيحدد نوعها: .service خدمة، .socket مقبس، .timer مؤقت، .target مجموعة وحدات، .mount نقطة وصل، .device جهاز. الملفات في /usr/lib/systemd/system (بتاعة الحزم) و /etc/systemd/system (بتاعتك، وهي اللي بتغلب)." },
        { label: "شوف وحدات النظام", cmd: "systemctl list-units --type=service --all", why: "كل الوحدات المعروفة: الشغالة والواقفة والفاشلة. كلمة failed في الحالة هي اللي بتدور عليها." },
        { label: "شوف الملفات نفسها", cmd: "systemctl list-unit-files --type=service | head -25", why: "list-unit-files بيعرض الملفات وحالتها (enabled/disabled/static) حتى لو الخدمة مش شغالة دلوقتي. الـstatic معناها بتشتغل بالاعتمادية مش بالتفعيل المباشر." },
        { label: "شوف محتوى وحدة", cmd: "systemctl cat sshd", why: "بيعرض ملف الوحدة كامل. أول حاجة تعملها لما تحب تعرف خدمة بتشتغل بأي مستخدم وبأي أمر." }
      ] },
    { id: "r3-t2", title: "التحكم في الخدمة",
      goal: "start/stop/restart/reload/enable/disable/mask والفرق بينهم.",
      steps: [
        { label: "شغّل ووقّف", cmd: "sudo systemctl start httpd; sudo systemctl stop httpd", why: "التحكم في اللحظة الحالية بس. الـstart بيشغل، والـstop بيوقف، والاتنين مش بيأثروا على البوت." },
        { label: "أعد التشغيل", cmd: "sudo systemctl restart httpd", why: "stop ثم start. بيقطع الاتصالات الحالية. لو عايز تقرا الإعدادات الجديدة من غير قطع: systemctl reload httpd" },
        { label: "فعّلها مع البوت", cmd: "sudo systemctl enable --now httpd", why: "الـenable بيعمل رابط في /etc/systemd/system عشان تشتغل مع البوت، والـ --now بيشغلها فورًا. أمر واحد بدل اتنين." },
        { label: "عطّلها", cmd: "sudo systemctl disable httpd", why: "بتمنعها من البوت، لكن الخدمة الشغالة دلوقتي هتفضل شغالة لحد ما تعمل stop. الاتنين مختلفين." },
        { label: "اقفلها تمامًا", cmd: "sudo systemctl mask httpd", why: "mask بيعمل رابط لـ /dev/null فمافيش حاجة تقدر تشغلها، ولا حتى خدمة تانية كتبعية. للخدمات اللي ممنوع تشتغل أصلًا (زي telnet)." },
        { label: "شوف الحالة", cmd: "systemctl status httpd", why: "الحالة، آخر سطور log، والـPID. أهم أمر في التشخيص: لو الخدمة فاشلة، السطور دي بتقولك السبب." }
      ],
      note: "قاعدة سريعة: start/stop للحظة، enable/disable للبوت، mask للمنع الكامل. أي مشكلة «بتشتغل بعد الريستارت لوحدها» أو «مش بتقوم مع البوت» سببها في enable." },
    { id: "r3-t3", title: "الـtargets بدل runlevels",
      goal: "تفهم مستويات التشغيل الجديدة.",
      steps: [
        { type: "table", title: "المقارنة اللي بتتسأل في المقابلات",
          head: ["runlevel القديم", "target الجديد", "المعنى"],
          rows: [
            ["0", "poweroff.target", "إطفاء"],
            ["1", "rescue.target", "مستخدم واحد، بدون شبكة، للإصلاح"],
            ["3", "multi-user.target", "سيرفر كامل بدون واجهة رسومية"],
            ["5", "graphical.target", "سطح مكتب"],
            ["6", "reboot.target", "إعادة تشغيل"],
            ["emergency", "emergency.target", "أقل مستوى ممكن، للطوارئ القصوى"]
          ] },
        { label: "الافتراضي", cmd: "systemctl get-default", why: "الـtarget اللي بيشتغل تلقائيًا بعد الإقلاع." },
        { label: "غيّره", cmd: "sudo systemctl set-default multi-user.target", why: "سيرفر مش محتاج واجهة رسومية، والـmulti-user بيوفر ذاكرة ومعالج. ده إعداد قياسي لأي سيرفر." },
        { label: "انتقل الآن", cmd: "sudo systemctl isolate multi-user.target", why: "بيوقف كل حاجة مش تابعة للـtarget ده ويشغّل اللي تابعه، فورًا ومن غير ريستارت." }
      ] },
    { id: "r3-t4", title: "اكتب وحدة بنفسك",
      goal: "أهم مهارة عملية: خدمة تشغّل سكريبت بتاعك.",
      steps: [
        { label: "الملف", cmd: "sudo tee /etc/systemd/system/hello.service > /dev/null <<'EOF'\n[Unit]\nDescription=Hello service\nAfter=network.target\n\n[Service]\nExecStart=/usr/bin/bash -c 'while true; do date >> /var/log/hello.log; sleep 60; done'\nRestart=on-failure\nUser=nobody\n\n[Install]\nWantedBy=multi-user.target\nEOF", why: "الـ[Unit] وصف واعتماديات، والـ[Service] الأمر اللي بيتنفذ وسلوك إعادة التشغيل والمستخدم، والـ[Install] بيحدد إمتى تتضمن في البوت. الـWantedBy هو اللي بيخلي enable ينفع." },
        { label: "حدّث فهرس systemd", cmd: "sudo systemctl daemon-reload", why: "systemd بيقرا الملفات مرة واحدة. أي ملف جديد أو معدّل مش هيتشاف من غير الأمر ده، وده سبب 90% من أخطاء الوحدات." },
        { label: "شغّلها وفعّلها", cmd: "sudo systemctl enable --now hello.service", why: "بتشتغل دلوقتي ومع البوت." },
        { label: "اتأكد", cmd: "systemctl status hello.service; journalctl -u hello.service -n 20", why: "الحالة من systemctl، والـlog من journalctl محصور في الوحدة دي. لو فشلت، الرسالة هنا بتقولك السطر اللي غلط." }
      ] },
    { id: "r3-t5", title: "journalctl للخدمة",
      goal: "تقرا log خدمة واحدة وتلاقي الخطأ بسرعة.",
      steps: [
        { label: "آخر السطور", cmd: "journalctl -u sshd -n 50", why: "الـ u بيحصر في الوحدة، والـ n في عدد السطور. أسرع من grep في ملف log كبير." },
        { label: "من وقت معين", cmd: "journalctl -u httpd --since \"1 hour ago\"", why: "بيدور في إطار زمني، مفيد لما المشكلة حصلت بعد تغيير معين." },
        { label: "تابع لحظة بلحظة", cmd: "journalctl -fu httpd", why: "زي tail -f. بتعمل تغيير وتشوف النتيجة في نفس اللحظة. Ctrl+C للخروج." }
      ],
      oldnew: "الكتاب القديم بيشرح service httpd restart و chkconfig httpd on. الاتنين لسه شغالين كأوامر توافقية، لكنهم بينادوا systemd من ورا الستار. اتعلم systemctl، لأنه الوحيد اللي بيوريك الحالة الحقيقية." }
  ]
},
{
  id: "r4", num: "R4", kind: "ref",
  title: "المستخدمين والمجموعات بعمق",
  sub: "الملفات الأربعة اللي بتحكم كل حاجة في الحسابات",
  source: "مرجع: RHEL 7 SysAdmin Guide — Managing Users and Groups",
  intro: "إدارة المستخدمين مش أوامر بس. فيه أربع ملفات في /etc هي قاعدة البيانات الفعلية، وفهم خاناتهم بيخليك تعرف بالظبط إيه اللي هيحصل قبل ما تنفذ الأمر.",
  tasks: [
    { id: "r4-t1", title: "الملفات الأربعة",
      goal: "تقرا /etc/passwd و /etc/shadow و /etc/group و /etc/gshadow.",
      steps: [
        { label: "المستخدمين", cmd: "head -3 /etc/passwd; grep \"^$USER:\" /etc/passwd", why: "سبع خانات: الاسم: x: UID: GID: تعليق: المجلد الرئيسي: shell. علامة x معناها كلمة السر مش هنا، هي في shadow." },
        { type: "table", title: "خانات /etc/passwd بالترتيب",
          head: ["#", "الخانة", "معناها"],
          rows: [["1","اسم المستخدم","اللي بتكتبه في تسجيل الدخول"],["2","x","مكان كلمة السر (انتقلت لـshadow)"],["3","UID","0 للروت، وأقل من 1000 للنظام، ومن 1000 للمستخدمين"],["4","GID","رقم المجموعة الأساسية"],["5","التعليق","الاسم الكامل، بيتعرض في who وfinger"],["6","المجلد الرئيسي","/home/اسمه عادةً"],["7","الـshell","/bin/bash للدخول، /sbin/nologin للمنع"]]
        },
        { label: "كلمات السر", cmd: "sudo grep \"^$USER:\" /etc/shadow", why: "تسع خانات: الاسم، الهاش، تاريخ آخر تغيير (من 1970)، الحد الأدنى، الحد الأقصى، التحذير، عدم النشاط، الانتهاء، محجوز. الأرقام دي هي اللي chage بيعدلها." },
        { label: "المجموعات", cmd: "getent group wheel; sudo grep \"^wheel:\" /etc/group", why: "أربع خانات: الاسم: x: GID: قائمة الأعضاء. الأعضاء هنا هم الأعضاء الإضافيين، والمجموعة الأساسية مش بتتكتب هنا." }
      ],
      note: "ممنوع تعدل الملفات دي بإيدك بـvim. استخدم useradd/usermod/groupadd/vipw، لأن الأوامر دي بتقفل الملف وتحدّث كل الملفات المرتبطة مع بعض." },
    { id: "r4-t2", title: "القيم الافتراضية للمستخدم الجديد",
      goal: "تعرف منين بيجي الـUID والـshell والمجلد الافتراضي.",
      steps: [
        { label: "الإعدادات العامة", cmd: "cat /etc/login.defs | grep -E \"UID_MIN|UID_MAX|PASS_MAX|PASS_MIN|CREATE_HOME\"", why: "الـUID يبدأ من UID_MIN، وسياسة كلمات السر الافتراضية هنا. تعديل PASS_MAX_DAYS هنا بيأثر على المستخدمين الجدد بس." },
        { label: "الافتراضي في useradd", cmd: "useradd -D", why: "بيوريك الـshell والمجلد الافتراضي وملف الـskel. تعدّله بـ useradd -D -s /bin/bash" },
        { label: "الملفات اللي بتتنسخ", cmd: "ls -a /etc/skel", why: "أي ملف هنا بيتنسخ في مجلد المستخدم الجديد (.bashrc، .bash_profile). لو عايز كل مستخدم جديد ياخد إعداد معين، حطه هنا." }
      ] },
    { id: "r4-t3", title: "تعديل وإدارة العضوية",
      goal: "usermod، gpasswd، groupmems، والفرق بين -G و -aG.",
      steps: [
        { label: "غيّر بيانات مستخدم", cmd: "sudo usermod -c \"Youssef Hassan\" -s /bin/bash -d /home/youssef user1", why: "الـ c للتعليق، والـ s للـshell، والـ d للمجلد. الـ d لوحده مابينقلش الملفات، لازم -m معاه." },
        { label: "قفل حساب", cmd: "sudo usermod -L user1; sudo usermod -U user1", why: "الـ L بيحط علامة تعجب قبل الهاش فكلمة السر تبقى غير صالحة، والـ U بيرجعها. أسرع من مسح كلمة السر." },
        { label: "إدارة أعضاء مجموعة", cmd: "sudo gpasswd -a user3 group1; sudo gpasswd -d user3 group1; sudo gpasswd -M user1,user2 group1", why: "الـ a بيضيف، والـ d بيشيل، والـ M بيحدد القائمة بالكامل (وبيمسح الباقي)." },
        { label: "الأعضاء", cmd: "sudo groupmems -g group1 -l; sudo groupmems -g group1 -a user3", why: "أمر مخصص لعضوية المجموعة: l يسرد، a يضيف، d يشيل. أوضح من usermod في الشغل اليومي." }
      ],
      warn: "usermod -G بدون a بيمسح كل المجموعات الإضافية. لو مستخدم في 5 مجموعات وكتبت -G واحدة، هيبقى في واحدة بس." },
    { id: "r4-t4", title: "من مين داخل دلوقتي",
      goal: "w, who, last, lastlog — تتبع الجلسات.",
      steps: [
        { label: "الجلسات الحالية", cmd: "w", why: "مين داخل، من أي IP، من امتى، وبيعمل إيه دلوقتي، ومتوسط التحميل. أهم أمر لما تحس إن السيرفر بطيء." },
        { label: "بس الموجودين", cmd: "who -u", why: "نسخة أقصر مع وقت الخمول والـPID للجلسة." },
        { label: "تاريخ الدخول", cmd: "last | head -20", why: "كل عمليات الدخول والخروج. مفيد لتتبع «مين دخل السيرفر امبارح»." },
        { label: "آخر دخول لكل مستخدم", cmd: "sudo lastlog | head", why: "آخر دخول لكل حساب. الحسابات اللي مادخلتش من سنين مرشحة للقفل أو الحذف." }
      ] }
  ]
}
);

/* الفصول المرجعية: الشبكات، التخزين، العمليات، السجلات */
window.SITE_CHAPTERS = window.SITE_CHAPTERS || [];
window.SITE_CHAPTERS.push(
{
  id: "r9", num: "R9", kind: "ref",
  title: "الشبكات: nmcli وip وss",
  sub: "من إعداد كارت الشبكة لحد معرفة مين واقف على البورت",
  source: "مرجع: RHEL 7 SysAdmin Guide — Configuring and Inspecting Network Access",
  intro: "في RHEL الحديثة إعداد الشبكة بيتدار بـNetworkManager، وأوامره nmcli. الأوامر القديمة (ifconfig, route, netstat) اتشالت من التوزيعات الافتراضية، والبديل ip وss. الفصل ده بيديك الاتنين، ويعلمك الحديث.",
  tasks: [
    { id: "r9-t1", title: "اعرف وضع الشبكة",
      goal: "تشوف الكروت والعناوين والبوابة.",
      steps: [
        { label: "الأجهزة", cmd: "nmcli device status", why: "كل كارت شبكة وحالته: connected أو disconnected. لو disconnected، المشكلة في التوصيل مش في الإعداد." },
        { label: "الاتصالات المعرّفة", cmd: "nmcli connection show", why: "الاتصالات (profiles) مش الكروت. الاتصال ممكن يكون موجود ومش متوصل بكارت." },
        { label: "العناوين", cmd: "ip addr show", why: "البديل الحديث لـifconfig. بيوريك كل كارت وعناوينه. الـlo هو loopback (127.0.0.1) وبيبقى دايمًا موجود." },
        { label: "الراوتنج", cmd: "ip route show", why: "البديل لـroute. سطر default هو البوابة الافتراضية اللي بيخرج منها الترافيك للإنترنت. لو مش موجود، مافيش إنترنت حتى لو العنوان صح." }
      ] },
    { id: "r9-t2", title: "إعداد اتصال بـnmcli",
      goal: "تعمل اتصال بعنوان ثابت وتشغله.",
      steps: [
        { label: "اتصال جديد", cmd: "sudo nmcli connection add con-name static-eth0 type ethernet ifname eth0 ipv4.method manual ipv4.addresses 192.168.1.50/24 ipv4.gateway 192.168.1.1 ipv4.dns 8.8.8.8", why: "أمر واحد بيعرّف الاتصال كله: النوع، الكارت، الطريقة (manual لعنوان ثابت أو auto لـDHCP)، والعنوان والبوابة والـDNS." },
        { label: "شغّله", cmd: "sudo nmcli connection up static-eth0", why: "التعريف لوحده مش كفاية، لازم تفعيل. من غير كده الكارت هيفضل على الاتصال القديم." },
        { label: "عدّل", cmd: "sudo nmcli connection modify static-eth0 ipv4.dns \"8.8.8.8 1.1.1.1\" && sudo nmcli connection up static-eth0", why: "الـmodify بيغيّر الإعداد، والـup بيعيد التطبيق. DNS متعدد بيتكتب بين علامات تنصيص ومفصول بمسافة." },
        { label: "اتأكد", cmd: "nmcli connection show static-eth0 | grep -E \"ipv4.addresses|ipv4.gateway|ipv4.dns\"", why: "بتشوف القيم المحفوظة. والاختبار الحقيقي: ping 8.8.8.8 (شبكة) و ping google.com (DNS)." }
      ],
      note: "ping على IP شغال وping على اسم مش شغال = مشكلة DNS مش مشكلة شبكة. ده أسرع تشخيص في الشغل اليومي." },
    { id: "r9-t3", title: "مين واقف على البورت",
      goal: "أهم أمر في تشخيص الخدمات.",
      steps: [
        { label: "البورتات المفتوحة", cmd: "ss -tulnp", why: "t TCP، u UDP، l اللي بيسمع، n أرقام بدل أسماء، p العملية. بيعرض كل بورت مفتوح ومين ماسكه. الـp محتاج sudo." },
        { label: "بورت معين", cmd: "ss -tlnp | grep :80", why: "بتتأكد إن الخدمة فعلًا بتسمع. لو مافيش سطر، الخدمة مش شغالة أو بتسمع على 127.0.0.1 بس (ومش هتوصل من بره)." },
        { label: "اختبار الاتصال", cmd: "curl -I http://localhost; curl -v telnet://127.0.0.1 22", why: "curl بيختبر التطبيق نفسه، والـtelnet بيختبر البورت. الفرق بيحدد المشكلة في الخدمة ولا في الجدار الناري." },
        { label: "اختبر من بره", cmd: "nc -zv 192.168.1.50 80", why: "لو شغال محليًا ومش شغال من جهاز تاني، المشكلة في الجدار الناري أو الشبكة مش في الخدمة." }
      ] },
    { id: "r9-t4", title: "DNS وملفات الأسماء",
      goal: "تفهم ترتيب البحث عن الاسم.",
      steps: [
        { label: "الترتيب", cmd: "cat /etc/nsswitch.conf | grep hosts", why: "السطر hosts: files dns معناها: دور في /etc/hosts الأول، وبعدين اسأل الـDNS. الترتيب ده سبب حيرة كبيرة لما اسم مش بيتحل." },
        { label: "الأسماء المحلية", cmd: "cat /etc/hosts", why: "أي سطر هنا بيغلب الـDNS. لو حد ضاف سطر غلط، الاسم بيروح لعنوان غلط والـDNS مابيسألش أصلًا." },
        { label: "الـDNS المستخدم", cmd: "cat /etc/resolv.conf", why: "سطور nameserver هي خوادم الـDNS. في أنظمة NetworkManager الملف ده بيتولّد تلقائيًا، فأي تعديل يدوي بيروح مع إعادة التشغيل." },
        { label: "اختبر الحل", cmd: "getent hosts google.com; dig google.com +short; host google.com", why: "getent بيستخدم نفس ترتيب النظام (فايلز ثم DNS)، وdig بيسأل الـDNS مباشرة. لو getent شغال وdig مش، يبقى فيه سطر في /etc/hosts." }
      ] }
  ]
},
{
  id: "r10", num: "R10", kind: "ref",
  title: "التخزين: الأقراص وLVM والـmount",
  sub: "من قرص فاضي لمجلد شغال، وإزاي تكبّر partition من غير فقدان بيانات",
  source: "مرجع: إدارة التخزين في RHEL + Linux Bible (الفصول الإدارية)",
  intro: "التخزين هو المكان اللي بتضيع فيه بيانات الناس. الفصل ده بيوضح السلسلة كاملة: قرص فيزيائي ← partition أو LVM ← نظام ملفات ← نقطة وصل ← /etc/fstab عشان تفضل بعد الريبت. لو فهمت السلسلة دي، مش هتخاف من أمر واحد فيها.",
  tasks: [
    { id: "r10-t1", title: "السلسلة والأوامر اللي بتقراها",
      goal: "تعرف كل طبقة وأداة فحصها.",
      steps: [
        { label: "الأقراص والـpartitions", cmd: "lsblk -f", why: "الـ f بيضيف نوع نظام الملفات والـUUID واسم الـLVM. أسرع أمر بيجاوب: القرص ده عليه إيه ومركّب فين." },
        { label: "المساحات", cmd: "df -hT", why: "كل نظام ملفات ونوعه ونقطة الوصل والمساحة. الـT مهم عشان تعرف تستخدم أوامر xfs ولا ext4." },
        { label: "حجم المجلدات", cmd: "du -sh /var/* | sort -h | tail", why: "du بيحسب حجم المجلدات. مرتب بـsort -h بتلاقي أكبر مستهلك للمساحة في ثانية. الفرق بين df وdu: الأول بيقرا من نظام الملفات، والتاني بيجمع أحجام الملفات." },
        { label: "الـUUID", cmd: "sudo blkid", why: "الـUUID معرّف ثابت للقرص، وده اللي بتستخدمه في /etc/fstab بدل /dev/sdb اللي بيتغير مع أي reboot." }
      ] },
    { id: "r10-t2", title: "من قرص جديد لنظام ملفات",
      goal: "تجهّز قرص كامل الخطوات.",
      steps: [
        { label: "اعمل partition", cmd: "sudo parted /dev/sdb mklabel gpt; sudo parted -s /dev/sdb mkpart primary xfs 0% 100%", why: "GPT هو المعيار الحديث ويدعم أقراص كبيرة. الأداة التانية fdisk لسه موجودة وتنفع، بس parted أنسب للأقراص الكبيرة والسيناريوهات الآلية." },
        { label: "نظام ملفات", cmd: "sudo mkfs.xfs /dev/sdb1", why: "xfs هو الافتراضي في RHEL، ممتاز للملفات الكبيرة والأداء. في Ubuntu الافتراضي ext4، وأمره mkfs.ext4. النظامين شغالين، لكن أدوات التوسيع مختلفة." },
        { label: "نقطة وصل", cmd: "sudo mkdir -p /data && sudo mount /dev/sdb1 /data", why: "الـmount بيربط نظام الملفات بمجلد. من غير الربط ده، الملفات موجودة لكن مش ظاهرة في الشجرة." },
        { label: "خلّيه دائم", cmd: "echo \"UUID=$(sudo blkid -s UUID -o value /dev/sdb1) /data xfs defaults 0 0\" | sudo tee -a /etc/fstab && sudo mount -a", why: "من غير سطر في fstab، القرص مش هيركب بعد الريستارت. الـmount -a بيختبر الملف كله قبل ما تعيد التشغيل، فأي خطأ بيظهر فورًا مش بعد reboot." }
      ],
      warn: "خطأ في /etc/fstab ممكن يمنع النظام من الإقلاع ويرميك في emergency mode. اختبر دائمًا بـ sudo mount -a قبل الريستارت." },
    { id: "r10-t3", title: "LVM: تكبير المساحة من غير ألم",
      goal: "السبب الحقيقي إن LVM موجود.",
      steps: [
        { text: "الطبقات: قرص فيزيائي (PV) ← مجموعة (VG) بتجمع مساحة أكتر من قرص ← حجم منطقي (LV) بتعمل منه نظام ملفات. الميزة إنك تكبّر الـLV في ثانية من مساحة فاضية في الـVG، وممكن تضيف قرص جديد للـVG وهو شغال." },
        { label: "اعرض الطبقات", cmd: "sudo pvs; sudo vgs; sudo lvs", why: "الثلاثة بيعرضوا الفيزيائي والمجموعات والأحجام. لو عندك مساحة فاضية في VG هتلاقيها في عمود VFree." },
        { label: "كبّر الحجم", cmd: "sudo lvextend -L +5G /dev/mapper/rl-root", why: "بيزود 5 جيجا للـLV. لاحظ إنك بتزود الحجم المنطقي بس، نظام الملفات لسه محتاج توسيع." },
        { label: "كبّر نظام الملفات", cmd: "sudo xfs_growfs /", why: "لـxfs بيتكبر وهو مركّب وأونلاين. لو ext4: sudo resize2fs /dev/mapper/rl-root" },
        { label: "اتأكد", cmd: "df -h /; sudo lvs", why: "المساحة الجديدة ظاهرة في الاتنين. لو ظهرت في lvs ومش في df، يبقى نسيت خطوة توسيع نظام الملفات." }
      ] },
    { id: "r10-t4", title: "swap",
      goal: "ذاكرة احتياطية على القرص.",
      steps: [
        { label: "شوف الـswap", cmd: "swapon --show; free -h", why: "الـswap الحالي وحجمه. في السيرفرات الحديثة ممكن يكون صفر لو الذاكرة كافية." },
        { label: "اعمل ملف swap", cmd: "sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile", why: "الأربع خطوات بالترتيب: إنشاء الملف، تأمين صلاحياته (600 إجباري)، تهيئته، ثم تفعيله. أي خطوة ناقصة والأمر هيفشل." },
        { label: "دائم", cmd: "echo '/swapfile swap swap defaults 0 0' | sudo tee -a /etc/fstab", why: "عشان يتفعل بعد الريستارت. من غيره هتلاقي الـswap اختفى." }
      ],
      note: "الـswap مش بديل عن الذاكرة. لو الـswap بيتستخدم كتير باستمرار، ده مؤشر على نقص ذاكرة حقيقي، وأداؤه بيبقى سيئ جدًا." }
  ]
},
{
  id: "r11", num: "R11", kind: "ref",
  title: "العمليات والموارد",
  sub: "ps وtop وnice وulimit: مين بياكل المعالج والذاكرة",
  source: "مرجع: RHEL 7 SysAdmin Guide — System Monitoring Tools",
  intro: "السيرفر بيبقى بطيء ومش عارف السبب؟ الفصل ده هو أدوات التشخيص. مش بس تشوف إن فيه عملية بتاكل المعالج، لكن تعرف ليه، وإيه اللي تعمله من غير ما تقتل حاجة غلط.",
  tasks: [
    { id: "r11-t1", title: "ps بكل أشكاله",
      goal: "تقرا شجرة العمليات.",
      steps: [
        { label: "كل العمليات", cmd: "ps aux --sort=-%cpu | head", why: "مرتب بالأعلى استهلاكًا للمعالج. العمود %CPU لحظي، و%MEM نسبة الذاكرة، وSTAT حالة العملية." },
        { label: "شجرة", cmd: "ps -ef --forest | head -30", why: "الـforest بيرسم شجرة الأب والابن. بيفيد لما تعرف إن العملية دي تابعة لخدمة معينة." },
        { label: "عملية معينة", cmd: "pgrep -a httpd; ps -p 1234 -o pid,ppid,user,%cpu,%mem,cmd", why: "pgrep بالاسم، وps -p بالـPID مع أعمدة تختارها. أوضح من grep على ps." },
        { label: "حالة العملية", cmd: "cat /proc/1234/status | head -12", why: "معلومات من الـkernel مباشرة: الحالة، الذاكرة، الـthreads. كل عملية لها مجلد في /proc برقمها." }
      ] },
    { id: "r11-t2", title: "top ومراقبة حية",
      goal: "تقرا الشاشة صح.",
      steps: [
        { label: "افتح", cmd: "top", why: "السطر الأول: uptime والـload average. التاني: عدد العمليات وحالاتها. التالت: المعالج. الرابع: الذاكرة. الأعمدة تحت: PID، USER، %CPU، %MEM، TIME، COMMAND." },
        { text: "جوه top: **P** ترتيب بالمعالج، **M** بالذاكرة، **k** قتل عملية، **1** عرض كل نواة لوحدها، **q** خروج. اضغط 1 لو عايز تعرف نواة واحدة مشغولة ولا كلهم." },
        { label: "لقطة واحدة", cmd: "top -b -n 1 | head -20", why: "للتسجيل أو السكريبت. الـ -b batch والـ -n عدد التحديثات." },
        { label: "الذاكرة بالتفصيل", cmd: "free -h; vmstat 1 5", why: "free للأرقام الحالية، وvmstat بيعرض تغير لحظي: si/so الـswap، wa وقت الانتظار على الـIO. لو wa عالي، المشكلة في القرص مش في المعالج." }
      ] },
    { id: "r11-t3", title: "أولوية العمليات: nice",
      goal: "تخلي عملية ثقيلة ماتخنقش السيرفر.",
      steps: [
        { label: "شوف الأولوية", cmd: "ps -eo pid,ni,cmd --sort=-ni | head", why: "الـni هو الـnice: من -20 (أعلى أولوية) لـ19 (أدنى). الافتراضي 0. الأرقام الأعلى معناها لطيف أكتر مع باقي العمليات." },
        { label: "شغّل بأولوية أقل", cmd: "nice -n 15 tar -czf /backup/home.tgz /home", why: "النسخ الاحتياطي مش مستعجل، فبيتنفذ بأولوية منخفضة ومايأثرش على الخدمات." },
        { label: "غيّر عملية شغالة", cmd: "sudo renice -n 10 -p 4242", why: "بيغير أولوية عملية موجودة. تنزيل الأولوية (رقم أكبر) مسموح للمستخدم العادي، ورفعها (رقم أصغر) محتاج root." }
      ] },
    { id: "r11-t4", title: "kill والإشارات",
      goal: "تعرف الفرق بين 15 و9 وإمتى تستخدم كل واحدة.",
      steps: [
        { label: "الإشارة الافتراضية", cmd: "kill 4242", why: "SIGTERM (15): طلب إنهاء لطيف، البرنامج بيقدر يحفظ حالته ويقفل الملفات. ده اللي تبدأ بيه دايمًا." },
        { label: "الإشارة القوية", cmd: "kill -9 4242", why: "SIGKILL: الـkernel بيقتل العملية فورًا، مافيش تنضيف. الملفات المفتوحة ممكن تفضل مقفولة أو تتلف." },
        { label: "إشارات تانية", cmd: "kill -HUP 4242; kill -l", why: "SIGHUP (1) بيستخدم في خدمات كتير لإعادة قراءة الإعدادات. kill -l بيعرض كل الإشارات وأرقامها." },
        { label: "اقتل بالاسم", cmd: "pkill -f \"sleep 200\"", why: "بيقتل كل العمليات اللي الأمر بتاعها فيه النص ده. خطير لو النص عام، استخدمه بحذر." }
      ],
      warn: "قبل kill -9، اتأكد إن العملية مش خدمة بتدار بـsystemd. لو قتلتها بـ-9، systemd ممكن يعتبرها فاشلة ويعيد تشغيلها، أو يسيبها في حالة غريبة. الصح: systemctl stop." },
    { id: "r11-t5", title: "ulimit: حدود المستخدم",
      goal: "تفهم ليه خدمة بتفشل بـtoo many open files.",
      steps: [
        { label: "شوف الحدود", cmd: "ulimit -a", why: "كل حدود الجلسة: عدد الملفات المفتوحة، حجم الملفات، عدد العمليات. open files هو الأكثر إثارة للمشاكل في السيرفرات." },
        { label: "غيّرها للجلسة", cmd: "ulimit -n 4096", why: "بيغير الحد للجلسة الحالية بس. المستخدم العادي يقدر يزوّد لحد الـhard limit، والـroot بلا حد." },
        { label: "دائم", cmd: "echo '* soft nofile 4096' | sudo tee -a /etc/security/limits.conf", why: "الملف ده بيتطبق على كل الجلسات الجديدة. بعض الخدمات بتاخد حدودها من ملف الوحدة (LimitNOFILE) مش من هنا، فتشوف الاتنين." }
      ] }
  ]
},
{
  id: "r12", num: "R12", kind: "ref",
  title: "السجلات: journald وrsyslog",
  sub: "فين بتروح الرسالة، وإزاي تلاقيها في ثانية",
  source: "مرجع: RHEL 7 SysAdmin Guide — Viewing and Managing Log Files",
  intro: "كل حاجة في لينكس بتكتب log. المشكلة مش إن السجلات ناقصة، المشكلة إنك تلاقي السطر اللي يهمك وسط ملايين. الفصل ده بيديك الأدوات والترتيب الصح للبحث.",
  tasks: [
    { id: "r12-t1", title: "journalctl: السجل الموحد",
      goal: "تقرا سجل systemd بالفلترة الصح.",
      steps: [
        { label: "آخر الرسايل", cmd: "journalctl -n 50", why: "آخر 50 سطر من كل حاجة. بداية أي تشخيص." },
        { label: "خدمة معينة", cmd: "journalctl -u nginx -n 30", why: "محصور في وحدة. ده أدق من grep على ملف كبير." },
        { label: "من وقت", cmd: "journalctl --since \"2026-12-05 10:00\" --until \"2026-12-05 12:00\"", why: "إطار زمني. لو المشكلة حصلت بعد تغيير، ده بيقص المساحة بسرعة." },
        { label: "بالأولوية", cmd: "journalctl -p err -b", why: "الـp err الأخطاء بس، والـb الإقلاع الحالي. أعلى أولوية: emerg, alert, crit, err." },
        { label: "حجم السجل", cmd: "journalctl --disk-usage; sudo journalctl --vacuum-size=200M", why: "الـjournald ممكن ياكل مساحة. الـvacuum بيحدد أقصى حجم ويحذف الأقدم." }
      ] },
    { id: "r12-t2", title: "rsyslog: ملفات /var/log",
      goal: "تعرف أي رسالة بتتحفظ في أي ملف.",
      steps: [
        { label: "أهم الملفات", cmd: "ls -lh /var/log/ | head -15", why: "messages (العام في RHEL)، secure (الدخول وsudo)، cron، boot.log، dmesg. في Ubuntu: syslog وauth.log." },
        { label: "تابع", cmd: "tail -f /var/log/messages", why: "الـf بيعرض الجديد لحظة بلحظة. أسرع طريقة تشوف أثر تغيير عملته دلوقتي." },
        { label: "القواعد", cmd: "grep -v '^#' /etc/rsyslog.conf | grep -v '^$' | head -20", why: "القواعد اللي بتقول أي رسالة تروح فين، حسب الـfacility (auth, cron, kern) والأولوية. تعديلها بيغير مكان الحفظ." },
        { label: "دوران السجلات", cmd: "cat /etc/logrotate.conf | head -20; ls /etc/logrotate.d/", why: "logrotate بيدير تقادم السجلات: يضغط، يعيد تسمية، ويحذف القديم. من غيره القرص بيمتلي." }
      ] },
    { id: "r12-t3", title: "سجل الإقلاع والعتاد",
      goal: "أول مكان تروحه لما الجهاز مايقومش.",
      steps: [
        { label: "رسايل الـkernel", cmd: "dmesg -T | tail -40", why: "الـT بيحول الوقت لتاريخ مفهوم. بيعرض العتاد اللي اتعرف والأخطاء. أهم أداة لتشخيص مشاكل الهاردوير." },
        { label: "الأخطاء بس", cmd: "dmesg -T --level=err,warn | tail -20", why: "بيفلتر على المستوى، فتشوف المشاكل من غير ضوضاء." },
        { label: "سجل الإقلاع السابق", cmd: "journalctl -b -1 -p err", why: "لو النظام قام بعد مشكلة، السجل الحالي مش فيه السبب. الـ-1 بيفتح الإقلاع اللي فات." }
      ] },
    { id: "r12-t4", title: "دوّر في السجلات بذكاء",
      goal: "أوامر البحث اللي بتوفر عليك نص ساعة.",
      steps: [
        { label: "بحث مع سياق", cmd: "grep -i -B2 -A5 \"error\" /var/log/messages | tail -40", why: "الـB سطور قبل، والـA بعد. السياق هو اللي بيقولك إيه اللي حصل قبل الخطأ." },
        { label: "عدّ التكرار", cmd: "grep -o \"Failed password\" /var/log/secure | wc -l", why: "عدد محاولات الدخول الفاشلة. رقم كبير = محاولة تخمين." },
        { label: "أكثر الأخطاء", cmd: "awk '{print $5}' /var/log/messages | sort | uniq -c | sort -rn | head", why: "بيجمّع ويكرر العد. أسلوب سريع لمعرفة النمط الغالب بدل قراءة كل سطر." }
      ] }
  ]
}
);

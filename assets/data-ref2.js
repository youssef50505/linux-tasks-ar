/* الفصول المرجعية: الصلاحيات، الامتيازات، SELinux، الجدار الناري */
window.SITE_CHAPTERS = window.SITE_CHAPTERS || [];
window.SITE_CHAPTERS.push(
{
  id: "r5", num: "R5", kind: "ref",
  title: "الصلاحيات: rwx وumask وACL",
  sub: "ليه الأمر بيرفض يعدل ملف، وإزاي تدي وصول لمستخدم واحد بس",
  source: "مرجع: RHEL 7 SysAdmin Guide — Access Control Lists",
  intro: "الصلاحيات هي أكتر حاجة بتوقف المبتدئين، وأكتر حاجة بتعمل ثغرات لما تتحل بالطريقة السريعة chmod 777. الفصل ده بيبني الفهم من الأساس: مين بيقدر يعمل إيه على الملف، وليه المجلد بيختلف عن الملف.",
  tasks: [
    { id: "r5-t1", title: "rwx معناها حاجة مختلفة للملف والمجلد",
      goal: "ده أساس كل حاجة، وأغلب الناس فاهماه غلط.",
      steps: [
        { type: "table", title: "الفرق الجوهري",
          head: ["الصلاحية", "على ملف", "على مجلد"],
          rows: [
            ["r (4)", "تقرا المحتوى (cat)", "تسرد الأسماء اللي جواه (ls) — من غير r مش هتشوف الأسماء"],
            ["w (2)", "تعدل أو تمسح المحتوى", "تنشئ أو تحذف أو تعيد تسمية ملفات جواه"],
            ["x (1)", "تنفذ الملف كبرنامج", "تدخل المجلد (cd) وتوصل للملفات اللي جواه بالاسم"]
          ] },
        { text: "الفكرة المهمة: **حذف ملف بيتحكم فيه صلاحيات المجلد، مش صلاحيات الملف**. لو عندك w على المجلد تقدر تمسح أي ملف جواه حتى لو الملف ملك حد تاني ومافيش عليه أي صلاحية لك." },
        { label: "شوف الصلاحيات", cmd: "ls -l /etc/passwd; ls -ld /home", why: "أول عشرة حروف: نوع العنصر ثم ثلاث مجموعات (مالك، مجموعة، آخرين). في /home لو لقيت drwxr-xr-x معناها كل الناس تقدر تسرد أسماء المجلدات بس ماتقدرش تدخل مجلد حد تاني." },
        { label: "شوف صلاحياتك الفعلية", cmd: "id; namei -l /var/log/messages", why: "namei بيعرض صلاحيات كل مستوى في المسار. لو الأمر بيرفض، المشكلة غالبًا في مجلد في الطريق مش في الملف نفسه." }
      ] },
    { id: "r5-t2", title: "chmod: الأرقام والحروف",
      goal: "تغير الصلاحيات بالطريقة الصح، وتعرف إمتى تستخدم كل واحدة.",
      steps: [
        { label: "بالأرقام", cmd: "chmod 640 notes.txt", why: "6 = 4+2 قراءة وكتابة للمالك، 4 قراءة للمجموعة، 0 للآخرين. الأرقام بتحدد الحالة النهائية بالكامل، وهي الأسرع." },
        { label: "بالحروف", cmd: "chmod u+x,g-w,o=r script.sh", why: "u المالك، g المجموعة، o الآخرين، a الكل. + تضيف، - تشيل، = تحدد بالظبط. مفيدة لما تعدل جهة واحدة من غير ما تلمس الباقي." },
        { label: "مجلد بكل محتواه", cmd: "chmod -R 750 /srv/app", why: "الـ R بينزل في الشجرة كلها. خد بالك: بيطبق نفس الصلاحيات على الملفات والمجلدات، والملفات مش محتاجة x أصلًا." },
        { label: "الأمر الأهم اللي بيتنسى", cmd: "chmod 755 /srv/app", why: "المجلد لازم يكون فيه x لكل اللي محتاجين يدخلوه، وإلا الملفات جواه مش هتتفتح حتى لو صلاحياتها مفتوحة." }
      ],
      warn: "chmod 777 معناه أي حد على النظام يقدر يكتب وينفذ. مافيش سبب مشروع لـ777 على ملف إعداد أو سكريبت. لو الأمر محتاج كتابة لمستخدمين مختلفين، الحل مجموعة مشتركة و 770، أو ACL." },
    { id: "r5-t3", title: "umask: منين بتيجي الصلاحيات الافتراضية",
      goal: "تفهم ليه الملف الجديد بيطلع 644 والمجلد 755.",
      steps: [
        { label: "اعرف الـumask", cmd: "umask", why: "القيمة الافتراضية 0022. الملف بيبدأ من 666 والمجلد من 777، والـumask بتتشال منه. 666 - 022 = 644، و 777 - 022 = 755." },
        { label: "غيّرها للجلسة", cmd: "umask 077", why: "أي ملف هتعمله بعد كده هيكون 600 ومجلد 700، يعني مافيش وصول لحد تاني. مفيد لو بتشتغل على ملفات فيها بيانات حساسة." },
        { label: "غيّرها بشكل دائم", cmd: "echo 'umask 027' | sudo tee -a /etc/profile.d/umask.sh", why: "الملفات في /etc/profile.d بتتنفذ لكل جلسة دخول. 027 معناها: مافيش وصول للآخرين خالص، والمجموعة قراءة بس." }
      ] },
    { id: "r5-t4", title: "البتات الخاصة: suid وsgid وsticky",
      goal: "ثلاث بتات بتعمل سلوك غريب لو مش فاهمها.",
      steps: [
        { type: "table", title: "الثلاثة",
          head: ["البت", "الرقم", "الشكل", "بيعمل إيه"],
          rows: [
            ["SUID", "4000", "s في مكان x للمالك", "الملف بيتنفذ بصلاحيات مالكه مش اللي شغله. مثال: /usr/bin/passwd مالكه root، وعشان كده أي مستخدم يقدر يغير كلمة سره"],
            ["SGID", "2000", "s في مكان x للمجموعة", "على ملف: ينفذ بصلاحيات مجموعته. على مجلد: أي ملف جديد بياخد مجموعة المجلد بدل مجموعة اللي عمله — وده أهم استخدام"],
            ["Sticky", "1000", "t في الآخر", "على مجلد: اللي عنده w يقدر يمسح ملفاته هو بس. /tmp شغال كده"]
          ] },
        { label: "شوفهم على النظام", cmd: "ls -ld /tmp; ls -l /usr/bin/passwd", why: "/tmp هتلاقي آخره t. وpasswd هتلاقي مكان x للمالك حرف s. الحرف الصغير معناها x موجودة كمان، والكبير معناها x مش موجودة." },
        { label: "مجلد مشترك بمجموعة ثابتة", cmd: "sudo mkdir -p /srv/shared && sudo chgrp devs /srv/shared && sudo chmod 2770 /srv/shared", why: "الـ2 بتخلي أي ملف جديد في المجلد ياخد مجموعة devs تلقائيًا، فكل الفريق يقدر يقرا ويكتب، من غير ما يحتاج chgrp لكل ملف." }
      ],
      note: "SUID على سكريبتات shell بيتم تجاهله لأسباب أمنية في أغلب التوزيعات الحديثة. لو محتاج تنفيذ بصلاحية معينة، استخدم sudo بقاعدة محددة بدل SUID." },
    { id: "r5-t5", title: "ACL: صلاحية لمستخدم واحد",
      goal: "لما الصلاحيات الثلاثة مش كفاية.",
      steps: [
        { label: "اعرض الـACL", cmd: "getfacl /srv/shared", why: "بيعرض الصلاحيات الأساسية + أي إدخالات إضافية. وجود + بعد الصلاحيات في ls -l معناه إن فيه ACL." },
        { label: "ادي مستخدم وصول", cmd: "sudo setfacl -m u:student1:rw /srv/shared/report.txt", why: "الـ m تعديل، وu:اسم:صلاحيات. student1 هيقدر يقرا ويكتب، من غير ما تلمس صلاحيات المجموعة أو الآخرين." },
        { label: "ادي مجموعة وصول", cmd: "sudo setfacl -m g:teachers:rx /srv/app", why: "نفس الفكرة لمجموعة، والـ rx قراءة وتنفيذ (لازم للمجلد عشان الدخول)." },
        { label: "ACL افتراضي على مجلد", cmd: "sudo setfacl -m d:u:student1:r /srv/shared", why: "الـ d معناها default: بتتطبق على الملفات اللي هتتعمل جوه المجلد في المستقبل. من غيرها الـACL بتخص العنصر نفسه بس." },
        { label: "امسح إدخال", cmd: "sudo setfacl -x u:student1 /srv/shared/report.txt", why: "بتمسح مستخدم واحد. الـ -b بتمسح كل الـACL وترجع للصلاحيات الأساسية." }
      ],
      oldnew: "الكتاب بيقدم ACL كإضافة على الصلاحيات التقليدية، وده لسه صح. الفرق إن أغلب أنظمة الملفات الحديثة (xfs, ext4) بتدعمها افتراضيًا من غير أي تفعيل، بعكس ما كان بيحتاج mount option في الماضي." }
  ]
},
{
  id: "r6", num: "R6", kind: "ref",
  title: "الامتيازات: su وsudo",
  sub: "إزاي تبقى root للّحظة اللي محتاجها بس",
  source: "مرجع: RHEL 7 SysAdmin Guide — Gaining Privileges",
  intro: "الشغل اليومي مش بيدخل root ويفضل فيه. بتستخدم مستخدم عادي وترفع صلاحياتك لأمر واحد. الفصل ده بيوريك الآلية، وإزاي تكتب قاعدة sudo صح بدل ما تدي كل حاجة لكل حد.",
  tasks: [
    { id: "r6-t1", title: "su مقابل sudo",
      goal: "الفرق اللي بيتسأل عليه دايمًا، وعمليًا.",
      steps: [
        { label: "جلسة كاملة كمستخدم تاني", cmd: "su - alice", why: "الـ - معناها login shell: بيقرا بيئة alice ويوديك مجلده. من غير الشرطة بتفضل في مكانك وبيئة المستخدم الأول، وده اللي بيلخبط الملفات." },
        { label: "أمر واحد كـroot", cmd: "sudo dnf install -y tree", why: "sudo بينفذ الأمر بس، وبعدها أنت مستخدم عادي. بيسأل كلمة سرك أنت مش كلمة سر root، وده أهم فرق أمني." },
        { label: "جلسة root", cmd: "sudo -i", why: "زي su - لكن بكلمة سرك أنت. بتستخدمه لما تحتاج تعمل عشر حاجات إدارية ورا بعض، وبعدها exit فورًا." },
        { label: "شوف إنت مسموح لك بإيه", cmd: "sudo -l", why: "بيعرض القواعد اللي تنطبق عليك بالظبط. أول أمر في أي مشكلة sudo: بيقولك إنت مسموح بأمر إيه وبأي مستخدم." }
      ] },
    { id: "r6-t2", title: "ملف sudoers وقواعده",
      goal: "تعرف شكل القاعدة قبل ما تعدلها.",
      steps: [
        { label: "افتح بأمان", cmd: "sudo visudo", why: "ماتعدلش /etc/sudoers بـvim. لو حفظت الملف وفيه خطأ، هتخسر sudo خالص. visudo بيتحقق من الصيغة قبل الحفظ ويرفض الغلط." },
        { label: "ملف في مجلد منفصل", cmd: "sudo visudo -f /etc/sudoers.d/devops", why: "الأفضل تحط قواعدك في ملف جوه /etc/sudoers.d بدل ما تعدل الملف الأصلي. أسهل في الإدارة وأسهل في الرجوع." },
        { text: "شكل القاعدة: **مين  على_أي_جهاز = (ينفذ_باسم_مين) الأوامر**. مثال: `devops ALL=(ALL) ALL` معناها devops على كل الأجهزة ينفذ أي أمر بأي مستخدم." },
        { label: "قاعدة محددة", cmd: "echo 'devops ALL=(root) /usr/bin/systemctl restart httpd' | sudo tee /etc/sudoers.d/httpd-restart", why: "بيدي devops حق إعادة تشغيل خدمة واحدة بس. ده مبدأ أقل صلاحية: بدل ما تدي كل حاجة، تدي اللي محتاجه بالظبط." },
        { label: "قاعدة من غير كلمة سر", cmd: "echo 'devops ALL=(root) NOPASSWD: /usr/bin/systemctl restart httpd' | sudo tee /etc/sudoers.d/httpd-nopass", why: "الـNOPASSWD بتشيل السؤال. مفيدة للسكريبتات الآلية، وخطر لو الحساب اتسرق. حصرها في أمر واحد وضروري." }
      ],
      warn: "خطأ في sudoers ممكن يقفل عليك sudo تمامًا. قبل أي تعديل، اتأكد إن فيه جلسة root مفتوحة في تيرمينال تاني، عشان تقدر تصلح من غير ما تعيد تشغيل." },
    { id: "r6-t3", title: "wheel: المجموعة اللي بتدي sudo",
      goal: "إدارة sudo بالعضوية بدل القواعد الفردية.",
      steps: [
        { label: "شوف السطر", cmd: "sudo grep -n \"%wheel\\|%sudo\" /etc/sudoers", why: "السطر %wheel ALL=(ALL) ALL هو اللي بيدي كل أعضاء wheel صلاحية كاملة. أي حد تضيفه للمجموعة بياخد الصلاحية تلقائيًا." },
        { label: "ضيف مستخدم", cmd: "sudo usermod -aG wheel devops", why: "العضوية بتتقرا وقت تسجيل الدخول، فالمستخدم لازم يخرج ويدخل تاني (أو يعمل newgrp) عشان يشوف الصلاحية الجديدة." },
        { label: "اتأكد", cmd: "id devops; su - devops -c \"sudo -l\"", why: "بتشوف إنه في wheel، وإن sudo -l بيعرض الصلاحية من غير ما تحتاج تدخل بحسابه." }
      ] },
    { id: "r6-t4", title: "تتبع مين عمل إيه",
      goal: "كل أمر sudo بيتسجل، وده اللي بتحتاجه في المراجعة.",
      steps: [
        { label: "سجل sudo", cmd: "sudo journalctl -u sudo -n 30; sudo grep sudo /var/log/secure | tail -20", why: "كل تنفيذ sudo مسجل باسم المستخدم والأمر. في Ubuntu الملف /var/log/auth.log بدل secure." },
        { label: "افتح جلسة root مسجلة", cmd: "sudo -i", why: "لو محتاج تتبع أدق، الـ-i بيسجل الجلسة كاملة في السجل تحت اسم المستخدم الأصلي، بعكس su اللي بيسجل root." }
      ] }
  ]
},
{
  id: "r7", num: "R7", kind: "ref",
  title: "SELinux",
  sub: "الطبقة اللي بتمنع الاختراق حتى لو الصلاحيات مفتوحة",
  source: "مرجع: RHEL 7 SysAdmin Guide — Enhancing System Security with SELinux",
  intro: "SELinux هو أكتر حاجة بيطفيها الناس أول ما يحصل مشكلة، وده غلط. هو بيمنع خدمة مخترقة من إنها تقرا ملفات مش بتاعتها، حتى لو شغالة كـroot. الفصل ده بيوريك إزاي تقرا رفضه وتصلحه صح بدل ما تعطله.",
  tasks: [
    { id: "r7-t1", title: "الفكرة: كل عنصر له سياق",
      goal: "تفهم إن SELinux بيحكم بالسياق (context) مش بالصلاحيات.",
      steps: [
        { text: "كل ملف وعملية ومنفذ ليه سياق من أربع خانات: المستخدم، الدور، النوع، والمستوى. أهم خانة هي **النوع** (type)، وهو اللي بتحكم فيه القواعد: خدمة httpd مسموح لها تقرا ملفات نوعها httpd_sys_content_t، ومش مسموح تقرا user_home_t حتى لو صلاحيات الملف 777." },
        { label: "سياق ملف", cmd: "ls -Z /var/www/html/index.html", why: "الـ Z بيضيف عمود السياق. لو الملف اتعمل في /home واتنقل لـ/var/www، هيحمل سياق user_home_t، وhttpd هيرفض يقراه." },
        { label: "سياق عملية", cmd: "ps -eZ | grep httpd | head -3", why: "كل عملية ليها نوع. httpd بيلف في نوع httpd_t." },
        { label: "الحالة", cmd: "getenforce; sestatus", why: "Enforcing بيطبق القواعد ويرفض، Permissive بيسجل بس ومش بيرفض (للتشخيص)، Disabled متوقف تمامًا. sestatus بيعرض السياسة الحالية كمان." }
      ] },
    { id: "r7-t2", title: "الرفض: تقراه وتفهمه",
      goal: "تلاقي الرفض في الـlog وتشوف مين اتمنع من إيه.",
      steps: [
        { label: "شوف الرفض", cmd: "sudo ausearch -m avc -ts recent", why: "كل رفض SELinux بيتسجل كـ AVC. الأمر ده بيوريك آخر الرفض. اللي يهمك: scontext (اللي اتمنع) و tcontext (الحاجة اللي اتمنع عنها)." },
        { label: "من journald", cmd: "sudo journalctl -t audit | grep -i denied | tail -5", why: "بديل سريع لو auditd مش مفعّل بالكامل." },
        { label: "الملف الخام", cmd: "sudo grep -i denied /var/log/audit/audit.log | tail -3", why: "الملف الخام بيديك كل التفاصيل، ومنه بتعرف اسم النوع اللي محتاج تتغير." }
      ] },
    { id: "r7-t3", title: "الإصلاح الصح",
      goal: "restorecon وsemanage، مش chcon وsetenforce 0.",
      steps: [
        { label: "رجّع السياق الافتراضي", cmd: "sudo restorecon -Rv /var/www/html", why: "بيقرا قواعد السياق الافتراضية ويطبقها. ده الحل الصح لملفات اتنقلت من مكان لمكان: بترجع للسياق اللي المفروض يكون لها." },
        { label: "لو المكان جديد", cmd: "sudo semanage fcontext -a -t httpd_sys_content_t \"/webdata(/.*)?\"; sudo restorecon -Rv /webdata", why: "restorecon بيعتمد على قواعد. لو المجلد مكان جديد مش في القواعد، لازم تضيف القاعدة الأول بـsemanage وبعدها restorecon." },
        { label: "مؤقت للتشخيص بس", cmd: "sudo chcon -t httpd_sys_content_t /var/www/html/file.html", why: "chcon بيغير السياق يدويًا، وأي relabel أو نسخة احتياطية هتمسحه. استخدامه مقبول للتجربة، مش حل دائم." },
        { label: "بورت غير قياسي", cmd: "sudo semanage port -a -t http_port_t -p tcp 8080", why: "لو غيرت بورت httpd، SELinux هيرفض. لازم تسجل البورت الجديد بالنوع الصح." }
      ],
      note: "الخطأ الشائع: setenforce 0 عشان تخلص من المشكلة. ده بيوقف الحماية كلها. الصح: ausearch تفهم، restorecon أو semanage تصلح، وترجع enforcing." },
    { id: "r7-t4", title: "boolians: مفاتيح جاهزة",
      goal: "تفتح سلوك مسموح من غير ما تكتب سياسة.",
      steps: [
        { label: "شوف المتاح", cmd: "sudo getsebool -a | grep httpd | head", why: "البوليانز مفاتيح on/off لسلوكيات جاهزة، زي إن httpd يوصل للشبكة أو يقرا من مجلد المستخدم." },
        { label: "افتح مفتاح", cmd: "sudo setsebool -P httpd_can_network_connect on", why: "الـ P معناها دائم بعد الريستارت. من غيرها التغيير بيروح مع الريستارت، وده سبب حيرة كبيرة." },
        { label: "الحالة", cmd: "getsebool httpd_can_network_connect", why: "اتأكد إن القيمة on قبل ما تسيب المشكلة." }
      ] },
    { id: "r7-t5", title: "الوضع والملف",
      goal: "تعرف تغير الوضع وإزاي من غير ما تكسر النظام.",
      steps: [
        { label: "مؤقت", cmd: "sudo setenforce 0; sudo setenforce 1", why: "بيغير الوضع لحد الريستارت. للاختبار: هل المشكلة من SELinux ولا لأ؟ لو اختفت مع 0، فهي منه." },
        { label: "دائم", cmd: "sudo grep SELINUX= /etc/selinux/config", why: "الملف ده بيحدد الوضع بعد الريستارت. تغييره من enforcing لـdisabled بيحتاج relabel كامل في الإقلاع الجاي، وممكن ياخد وقت طويل." },
        { label: "أسهل من التعطيل", cmd: "sudo semanage permissive -a httpd_t", why: "بيخلي النوع ده بس permissive، فمافيش رفض لـhttpd، وباقي النظام لسه محمي. ده الحل الوسط الصح بدل تعطيل SELinux كله." }
      ],
      oldnew: "دليل RHEL 7 بيشرح SELinux بنفس المفهوم الحالي. الفرق إن الأدوات بقت أوضح: semanage وrestorecon وsetsebool -P هي المسار المعتمد، وchcon بقى للتجربة فقط." }
  ]
},
{
  id: "r8", num: "R8", kind: "ref",
  title: "الجدار الناري: firewalld",
  sub: "المناطق والخدمات، والفرق بين permanent وruntime",
  source: "مرجع: RHEL 7 SysAdmin Guide — Enhancing System Security with a Firewall",
  intro: "أي خدمة بتفتح بورت، البورت ده معرّض للعالم. firewalld بيحل الموضوع بمفهوم المناطق (zones): كل منطقة ليها ثقة مختلفة، وكل كارت شبكة بينتمي لمنطقة. الفهم ده بيخليك تفتح اللي محتاجه بس.",
  tasks: [
    { id: "r8-t1", title: "الحالة والمنطقة",
      goal: "تعرف الجدار شغال ولا لأ، وعلى أي منطقة.",
      steps: [
        { label: "شغال؟", cmd: "sudo firewall-cmd --state", why: "running أو not running. لو مش شغال: sudo systemctl enable --now firewalld" },
        { label: "المنطقة الافتراضية", cmd: "sudo firewall-cmd --get-default-zone", why: "عادة public. أي كارت شبكة مش مخصص لمنطقة بياخد المنطقة الافتراضية." },
        { label: "إيه المفتوح دلوقتي", cmd: "sudo firewall-cmd --list-all", why: "أهم أمر: المنطقة، الكروت، الخدمات، البورتات، والقواعد الغنية. ده اللي بيجاوب على «ليه البورت ده مقفول»." },
        { label: "كل المناطق", cmd: "sudo firewall-cmd --get-active-zones", why: "بيعرض كل منطقة والكروت اللي عليها. مفيد على سيرفر بكذا كارت شبكة." }
      ] },
    { id: "r8-t2", title: "افتح خدمة أو بورت",
      goal: "الطريقة الصح مع --permanent و--reload.",
      steps: [
        { label: "خدمة جاهزة", cmd: "sudo firewall-cmd --add-service=http --permanent", why: "الخدمات معرّفة مسبقًا بالبورتات بتاعتها (http = 80/tcp). أأمن من فتح بورت رقم لأنه بيفتح البورت الصح بس." },
        { label: "بورت مخصص", cmd: "sudo firewall-cmd --add-port=8080/tcp --permanent", why: "لما الخدمة مش في القائمة، زي تطبيق على بورت خاص. حدد البروتوكول دائمًا." },
        { label: "طبّق", cmd: "sudo firewall-cmd --reload", why: "من غير reload، التغييرات الدائمة مش بتتطبق. والـreload بيقطع الاتصالات لحظيًا، فخد بالك على سيرفر مشحون." },
        { label: "اتأكد", cmd: "sudo firewall-cmd --list-services; sudo firewall-cmd --list-ports", why: "تشوف اللي مفتوح فعلًا. لو نسيت --permanent هتلاقي البورت شغال دلوقتي ومش موجود في القائمة الدائمة." }
      ],
      warn: "أشهر غلطة: تفتح بورت من غير --permanent، كل حاجة تبان تمام، وبعد أول ريستارت البورت يقفل والسيرفر يقع. دائمًا أضف --permanent ثم --reload." },
    { id: "r8-t3", title: "قواعد أدق",
      goal: "تسمح لـIP معين بس، أو تفتح بورت لمصدر محدد.",
      steps: [
        { label: "من IP معين", cmd: "sudo firewall-cmd --permanent --add-rich-rule='rule family=\"ipv4\" source address=\"10.0.0.5\" port port=\"22\" protocol=\"tcp\" accept'", why: "القواعد الغنية بتسمح بشروط: المصدر، البورت، البروتوكول. ده اللي بيديك SSH من الشبكة الداخلية بس." },
        { label: "احذف قاعدة", cmd: "sudo firewall-cmd --permanent --remove-rich-rule='rule family=\"ipv4\" source address=\"10.0.0.5\" port port=\"22\" protocol=\"tcp\" accept'", why: "لازم تكتب القاعدة بنفس الصيغة بالظبط. أسهل طريقة: خدها من --list-all بالنسخ." },
        { label: "منطقة لكارت", cmd: "sudo firewall-cmd --permanent --zone=internal --add-interface=eth1", why: "كارت الشبكة الداخلية في منطقة internal (أكثر ثقة)، والخارجي في public. ده أساس تقسيم الشبكة." },
        { label: "حظر IP", cmd: "sudo firewall-cmd --permanent --add-rich-rule='rule family=\"ipv4\" source address=\"203.0.113.9\" drop'", why: "drop بيرمي الحزم من غير رد، فالمهاجم مايعرفش إن فيه جدار أصلًا. reject بيرد برسالة، وده بيكشف وجود السيرفر." }
      ] },
    { id: "r8-t4", title: "iptables القديم",
      goal: "تعرف تشوفه لو لقيت سيرفر قديم.",
      steps: [
        { label: "اعرض القواعد", cmd: "sudo iptables -L -n -v", why: "شكل قديم لكنه لسه موجود تحت firewalld. مفيد لما تشوف قواعد مش موجودة في firewalld، أو خدمة بتضيف قواعد بنفسها (docker مثلًا)." },
        { label: "اتأكد مين المسؤول", cmd: "systemctl is-active firewalld; systemctl is-active iptables", why: "مينفعش الاتنين شغالين مع بعض. firewalld بيدير iptables من وراك، وتشغيل خدمة iptables معاه بيكسر الترتيب." }
      ],
      oldnew: "دليل RHEL 7 بيشرح firewalld كأداة أساسية، وده لسه صحيح. الفرق إن nftables بقى المحرك تحت firewalld في التوزيعات الحديثة، والأوامر زي ما هي. iptables لسه موجود للأوامر المباشرة والتوافق." }
  ]
}
);

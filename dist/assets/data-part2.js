/* بيانات الموقع: المستخدمين والعمليات */
window.SITE_CHAPTERS = window.SITE_CHAPTERS || [];
window.SITE_CHAPTERS.push(
{
  id: "ch5",
  num: "05",
  title: "المستخدمين والمجموعات",
  sub: "useradd، groups، sudo، وكل حاجة في /etc/passwd",
  source: "Task 3 — شيت المستخدمين",
  intro: "لينكس نظام متعدد المستخدمين من يومه الأول. كل ملف له مالك ومجموعة وصلاحيات، وكل عملية بتشتغل باسم مستخدم. الفصل ده هو اللي بيخليك تفهم ليه الأمر بيرفض يعدل ملف، وليه sudo بيطلب كلمة السر.",
  tasks: [
    {
      id: "ch5-t1",
      title: "اعمل user1 وuser2 وuser3",
      goal: "ثلاث مستخدمين عاديين، ولكل واحد home directory.",
      steps: [
        { label: "أمر واحد لكل مستخدم", cmd: "sudo useradd -m user1 && sudo useradd -m user2 && sudo useradd -m user3", why: "useradd بينشئ المستخدم، والـ -m بتعمل /home/اسمه وتنسخ فيه ملفات /etc/skel (اللي فيها .bashrc مثلًا). في RHEL فيه CREATE_HOME=yes افتراضيًا، لكن كتابة -m صريحة أوضح وأأمن." },
        { label: "بطريقة loop (أسرع)", cmd: "for u in user1 user2 user3; do sudo useradd -m \"$u\"; done", why: "useradd في RHEL بياخد مستخدم واحد في المرة، مش قائمة. الـfor loop بتحل ده وتنفذ الأمر ثلاث مرات. في Ubuntu نفس الحالة." },
        { label: "اتأكد", cmd: "grep -E \"^user[123]:\" /etc/passwd", why: "كل مستخدم ليه سطر في /etc/passwd: الاسم، UID، GID، الـhome، والـshell. الـ^ معناها بداية السطر عشان مايلاقيش تطابقات جوه أسماء تانية." }
      ],
      note: "الفرق بين useradd وadduser: adduser سكريبت تفاعلي في Ubuntu/Debian بيسألك وبيعمل كل حاجة. useradd هو الأمر الأساسي الموجود في كل التوزيعات."
    },
    {
      id: "ch5-t2",
      title: "اعمل user4 من غير shell",
      goal: "مستخدم مش قادر يسجّل دخول، بس ممكن تشغّل عمليات باسمه.",
      steps: [
        { label: "الأمر", cmd: "sudo useradd -m -s /sbin/nologin user4", why: "الـ -s بتحدد الـshell. /sbin/nologin برنامج بيطبع رسالة وبيقفل الجلسة فورًا. المستخدم ده بيتستخدم للحدمات (services): تدي الخدمة مستخدم مخصص بصلاحيات محدودة بدل root." },
        { label: "جرّب تدخل باسمه", cmd: "sudo su - user4", why: "هتلاقي رسالة This account is currently not available. ده إثبات إن الحساب موجود لكن الدخول مقفول." },
        { label: "اتأكد من السطر", cmd: "grep user4 /etc/passwd", why: "آخر خانة في السطر هي الـshell، هتلاقيها /sbin/nologin." }
      ]
    },
    {
      id: "ch5-t3",
      title: "اعمل group1 و group2",
      goal: "مجموعتين فاضيتين.",
      steps: [
        { label: "الأمر", cmd: "sudo groupadd group1 && sudo groupadd group2", why: "groupadd بينشئ مجموعة. الاسم من غير مسافات: الشيت مكتوب فيه group 2 بمسافة، وده اسم مش صالح، الصح group2." },
        { label: "اتأكد", cmd: "getent group group1 group2", why: "getent بيقرا من قواعد بيانات النظام (مش /etc/group بس، كمان LDAP لو موجود). آخر خانة فيها أعضاء المجموعة." }
      ],
      note: "كل مستخدم بياخد مجموعة خاصة بنفس اسمه (private group) افتراضيًا، ودي بتظهر في /etc/group كمان."
    },
    {
      id: "ch5-t4",
      title: "ضيف user1 وuser2 لـgroup1",
      goal: "عضوية إضافية (supplementary group) من غير ما تتغير مجموعتهم الأساسية.",
      steps: [
        { label: "الأمر", cmd: "sudo usermod -aG group1 user1 && sudo usermod -aG group1 user2", why: "الـ a معناها append: ضيف من غير ما تشيل العضويات التانية. الـ G (كبيرة) للمجموعات الإضافية. من غير a، الأمر بيمسح باقي عضويته." },
        { label: "بطريقة تانية", cmd: "sudo gpasswd -M user1,user2 group1", why: "gpasswd بتحدد قائمة الأعضاء بالكامل مرة واحدة. لاحظ إنها بتستبدل القائمة مش بتضيف." },
        { label: "اتأكد", cmd: "id user1 && getent group group1", why: "id بيوريك كل مجموعات المستخدم. لو المجموعة مش ظاهرة، يبقى الـa اتنسيت في مرة." }
      ],
      warn: "usermod -G group1 user1 من غير a بيمسح كل المجموعات التانية للمستخدم. ده أشهر غلطة في إدارة المستخدمين."
    },
    {
      id: "ch5-t5",
      title: "ضيف user3 وuser4 لـgroup2",
      goal: "نفس الخطوة على المجموعة التانية.",
      steps: [
        { label: "الأمر", cmd: "sudo usermod -aG group2 user3 && sudo usermod -aG group2 user4", why: "نفس المنطق: عضوية إضافية، ومجموعتهم الأساسية (user3 وuser4) زي ما هي." },
        { label: "اتأكد من الاتنين", cmd: "id user3; id user4", why: "هتلاقي group2 في قائمة groups لكل واحد." }
      ]
    },
    {
      id: "ch5-t6",
      title: "حدد كلمة سر لكل المستخدمين",
      goal: "P@ssw0rd للأربعة، من غير ما تكتبها أربع مرات.",
      steps: [
        { label: "أمر واحد للكل", cmd: "echo \"user1:P@ssw0rd\" | sudo chpasswd", why: "chpasswd بياخد من stdin سطور بالشكل user:password ويحددها. كتابة كلمة السر في الأمر نفسه مش آمنة في الواقع (بتتسجل في history)، بس هي الطريقة العملية في التمارين." },
        { label: "الأربعة مرة واحدة", cmd: "printf \"user1:P@ssw0rd\\nuser2:P@ssw0rd\\nuser3:P@ssw0rd\\nuser4:P@ssw0rd\\n\" | sudo chpasswd", why: "chpasswd بيقبل عدة سطور. الـ printf بتحط \\n بينهم عشان كل مستخدم في سطر." },
        { label: "طريقة تانية (RHEL)", cmd: "echo \"P@ssw0rd\" | sudo passwd --stdin user1", why: "خيار --stdin موجود في RHEL/Fedora، مش في Ubuntu. عشان كده chpasswd أضمن لو مش متأكد من التوزيعة." },
        { label: "اتأكد إن كلمة السر اتحددت", cmd: "sudo passwd -S user1", why: "الـ S بتعرض حالة كلمة السر: P معناها محددة، L مقفولة، NP مافيش كلمة سر." }
      ],
      note: "بعد ما تخلص، امسح الأمر من الـhistory لو دي ماكينة حقيقية: history -d أو شغّل unset HISTFILE قبل الأمر."
    },
    {
      id: "ch5-t7",
      title: "إجبار user1 على تغييرها، و60 يوم لـuser2",
      goal: "سياسة كلمات سر بتتحكم فيها بـchage.",
      steps: [
        { label: "أجبر user1 يغيرها في أول دخول", cmd: "sudo chage -d 0 user1", why: "الـ d بتحدد تاريخ آخر تغيير لكلمة السر. القيمة 0 معناها 1 يناير 1970، يعني كلمة السر قديمة جدًا، فالنظام بيطلب تغييرها فورًا عند الدخول." },
        { label: "أقصى عمر 60 يوم لـuser2", cmd: "sudo chage -M 60 user2", why: "الـ M معناها maximum days: بعد 60 يوم كلمة السر تنتهي ويُطلب تغييرها. ده أهم إعداد أمني في أي نظام، وبتلاقي الافتراضي في /etc/login.defs." },
        { label: "شوف السياسة", cmd: "sudo chage -l user1 && sudo chage -l user2", why: "بيعرض كل تواريخ الحساب: آخر تغيير، تاريخ الانتهاء، التحذير، وأيام عدم النشاط. ده إثبات التسليم." }
      ]
    },
    {
      id: "ch5-t8",
      title: "sudo لـuser2 عن طريق wheel",
      goal: "user2 يشغّل أوامر كـroot بعد ما يدخل بحسابه.",
      steps: [
        { label: "ضيفه للمجموعة", cmd: "sudo usermod -aG wheel user2", why: "في RHEL/CentOS/Rocky، المجموعة wheel هي اللي ليها sudo من خلال سطر في /etc/sudoers. في Ubuntu المجموعة اسمها sudo." },
        { label: "اتأكد إن السطر موجود", cmd: "sudo grep -n \"%wheel\" /etc/sudoers", why: "السطر %wheel ALL=(ALL) ALL هو اللي بيدي أعضاء wheel حق تنفيذ أي أمر. لو مش موجود، العضوية لوحدها مش كفاية." },
        { label: "جرّب بنفسك", cmd: "su - user2", why: "الـ su - (بشرطة) بيعمل login shell كامل: بيقرا بيئة user2 ويوديك الـhome بتاعه. من غير الشرطة بتفضل في نفس المكان بنفس المتغيرات، وده أشهر فرق في المقابلات." },
        { label: "أثبت إنه شغال كـroot", cmd: "sudo whoami", why: "المفروض ترجع root. أول مرة sudo بيسأل كلمة سر user2، وبعدها بيفتكرها 5 دقايق افتراضيًا." },
        { label: "اخرج", cmd: "exit", why: "ترجع لحسابك الأصلي. خلي بالك من مين أنت فيه، بالأمر whoami." }
      ],
      note: "لو ظهرت رسالة user2 is not in the sudoers file، يبقى إما ما خرجتش ودخلتش تاني، أو سطر wheel مش موجود في sudoers."
    },
    {
      id: "ch5-t9",
      title: "راجع كل اللي عملته",
      goal: "تأكيد واحد بيغطي المستخدمين والمجموعات والصلاحيات.",
      steps: [
        { label: "المستخدمين", cmd: "getent passwd user1 user2 user3 user4", why: "أربع سطور، واحد لكل مستخدم، بالـUID والـhome والـshell." },
        { label: "المجموعات وأعضاؤها", cmd: "getent group group1 group2 wheel", why: "تشوف group1 فيها user1,user2، وgroup2 فيها user3,user4، وwheel فيها user2." },
        { label: "عضوية كل مستخدم", cmd: "for u in user1 user2 user3 user4; do echo \"== $u\"; id \"$u\"; done", why: "id بيجمع كل حاجة: UID، المجموعة الأساسية، وكل المجموعات الإضافية." },
        { label: "سياسة كلمات السر", cmd: "sudo chage -l user1; sudo chage -l user2", why: "user1 لازم يغيرها في أول دخول، وuser2 أقصى عمر 60 يوم." },
        { label: "الـhome directories", cmd: "ls -ld /home/user{1,2,3,4}", why: "كل واحد له مجلد ملكه. الـ -d بيعرض المجلد نفسه مش محتواه." }
      ]
    }
  ]
},
{
  id: "ch6",
  num: "06",
  title: "العمليات والخدمات",
  sub: "jobs، ps، kill، systemctl — إزاي تتحكم في اللي شغال",
  source: "Task 4 — شيت العمليات والخدمات",
  intro: "أي حاجة شغالة على لينكس هي عملية (process) ولها PID. الخدمات (services) هي عمليات بتديرها systemd. الفصل ده بيوريك تشوفهم، توقفهم، وتقتلهم.",
  tasks: [
    {
      id: "ch6-t1",
      title: "اعرض عمليات الترمينال وكل عمليات النظام",
      goal: "ps للجلسة، ps aux للنظام كله.",
      steps: [
        { label: "عمليات الترمينال الحالي", cmd: "ps", why: "ps لوحده بيعرض العمليات اللي ليها نفس الترمينال اللي أنت فيه: الـshell نفسه وأي أمر شغال. أربع أعمدة: PID، TTY، الوقت، الأمر." },
        { label: "بشكل كامل", cmd: "ps -f", why: "الـ -f بيضيف UID، PPID (الأب)، وقت البدء، والأمر كامل. الـPPID مهم: كل عملية ليها أب، ولو الأب مات العملية بتتبنى على init." },
        { label: "كل عمليات النظام", cmd: "ps aux", why: "الـ a لكل المستخدمين، u بشكل يوزر، x للعمليات اللي مالهاش ترمينال (الخدمات). ده أشهر شكل لـps في الشغل اليومي." },
        { label: "بديل POSIX", cmd: "ps -ef", why: "نفس الفكرة بشكل مختلف. ps -ef | grep ssh بيدور على عمليات معينة، وأدق منه pgrep -a ssh." }
      ]
    },
    {
      id: "ch6-t2",
      title: "شغّل sleep 100 في الخلفية",
      goal: "الأمر شغال والترمينال رجعلك، وjobs بيوريه.",
      steps: [
        { label: "الأمر", cmd: "sleep 100 &", why: "الـ & في آخر السطر بتخلي الـshell يبعت الأمر للخلفية ويرجعلك الـprompt فورًا. الـshell بيطبع رقمين: [1] رقم الـjob، ورقم الـPID." },
        { label: "شوف الوظايف", cmd: "jobs", why: "jobs بتعرض وظايف الـshell الحالية: الرقم، الحالة (Running/Stopped)، والأمر." },
        { label: "بأرقام الـPID", cmd: "jobs -l", why: "الـ -l بيضيف الـPID لكل وظيفة، وده اللي هتحتاجه مع kill." }
      ],
      note: "الفرق بين job وprocess: الـjob مفهوم بتاع الـshell الحالي، والـPID رقم على مستوى النظام. نفس الحاجة ممكن تكون job 1 و PID 4242."
    },
    {
      id: "ch6-t3",
      title: "رجّعه للأمام، وقفه، وكمّل في الخلفية",
      goal: "fg ثم Ctrl+Z ثم bg.",
      steps: [
        { label: "رجّعه للأمام", cmd: "fg %1", why: "الـ fg بيجيب الوظيفة رقم 1 للواجهة. لو نسيت الرقم، اكتب jobs الأول. %1 هو رقم الـjob مش الـPID." },
        { text: "دلوقتي الأمر قدامك شغال. اضغط Ctrl+Z: ده بيوقف العملية (SIGTSTP) مش بيقتلها. هتلاقي رسالة Stopped." },
        { label: "كمّل في الخلفية", cmd: "bg %1", why: "الـ bg بيرجع العملية تشتغل لكن في الخلفية. الـjobs هيوريها Running." },
        { label: "شوف الفرق", cmd: "jobs", why: "بعد Ctrl+Z الحالة Stopped، وبعد bg بتبقى Running. العملية نفسها ما اتقتلتش في أي خطوة." }
      ]
    },
    {
      id: "ch6-t4",
      title: "اعمل sleep 200 واقتله بالـPID",
      goal: "تلاقي الـPID وتستخدم kill.",
      steps: [
        { label: "شغّله", cmd: "sleep 200 &", why: "في الخلفية عشان تقدر تتعامل معاه بالـPID." },
        { label: "هات الـPID", cmd: "pgrep -a sleep", why: "pgrep بيدور على العمليات بالاسم ويرجع الـPID، والـ -a بيضيف الأمر كامل. لو فيه أكتر من sleep، ده بيوريك أنهي واحد." },
        { label: "اقتله", cmd: "kill 4242", why: "kill بيبعت إشارة، والافتراضي SIGTERM (15): طلب إغلاق لطيف، البرنامج بيقدر ينضف وراه. استبدل 4242 بالـPID اللي طلع لك." },
        { label: "لو رفض", cmd: "kill -9 4242", why: "SIGKILL (9) بيقتل فورًا من غير ما البرنامج يقدر يعمل أي حاجة. آخر حل، لأن الملفات المفتوحة ممكن تبوظ." },
        { label: "اتأكد", cmd: "jobs", why: "هتلاقي رسالة Terminated. لو الوظيفة لسه موجودة، يبقى الـPID غلط." }
      ],
      warn: "ما تقتلش عملية أنت مش متأكد منها. ps -p PID -o pid,cmd بيوريك الأمر قبل ما تقتله."
    },
    {
      id: "ch6-t5",
      title: "افتح مراقب العمليات الحيّ",
      goal: "top أو htop، وتخرج منه.",
      steps: [
        { label: "top", cmd: "top", why: "بيعرض العمليات مرتبة حسب استهلاك المعالج، بيتحدث كل ثانيتين. فوق: عدد العمليات، متوسط التحميل (load average)، الذاكرة. اضغط q للخروج، و P للترتيب بالمعالج، و M بالذاكرة." },
        { label: "نسخة أجمل", cmd: "sudo dnf install -y htop && htop", why: "htop بيوريك نفس البيانات بشكل ملون وأسهل في التنقل بالأسهم، وتقدر تقتل عملية منه بـF9. مش متثبت افتراضيًا." },
        { label: "مرة واحدة من غير شاشة تفاعلية", cmd: "top -b -n 1 | head -15", why: "الـ -b للـbatch: بيطبع الناتج ويمشي، وده اللي تستخدمه في سكريبت أو تسجيل." }
      ]
    },
    {
      id: "ch6-t6",
      title: "اعرف حالة خدمة sshd أو cron",
      goal: "systemctl status.",
      steps: [
        { label: "الأمر", cmd: "systemctl status sshd", why: "الحالة: loaded (يعني موجودة ومفعّلة)، active (running) يعني شغالة. بيعرض كمان آخر log للسيرفس ورقم الـPID." },
        { label: "لو التوزيعة Ubuntu", cmd: "systemctl status ssh", why: "الاسم في Ubuntu هو ssh مش sshd. لو الأمر قال Unit sshd.service could not be found، يبقى الاسم مختلف مش إن الخدمة مش موجودة." },
        { label: "خدمة cron", cmd: "systemctl status crond", why: "في RHEL اسم الخدمة crond، وفي Ubuntu اسمه cron. دي اللي بتشغل المهام المجدولة في crontab." },
        { label: "بصيغة مختصرة", cmd: "systemctl is-active sshd && systemctl is-enabled sshd", why: "الأول بيرجع active/inactive، والتاني enabled/disabled (هل تشتغل مع البوت). الأمر ده أسهل في السكريبتات من status." }
      ]
    },
    {
      id: "ch6-t7",
      title: "اسرد كل الخدمات الشغالة",
      goal: "systemctl list-units.",
      steps: [
        { label: "الشغال بس", cmd: "systemctl list-units --type=service --state=running", why: "بيفلتر على الوحدات من نوع service اللي حالتها running. الـ pager بيوقف الشاشة، تخرج منه بـ q." },
        { label: "كل الخدمات", cmd: "systemctl list-units --type=service --all", why: "بيضيف اللي واقفة كمان، وده بيساعدك تلاقي اسم خدمة مش شغالة عايز تشغلها." },
        { label: "مع الحالة والمفعّل", cmd: "systemctl list-unit-files --type=service | head -30", why: "list-unit-files بيوريك كل ملفات الخدمات وحالتها (enabled/disabled) بغض النظر عن شغالة ولا لأ." }
      ]
    },
    {
      id: "ch6-t8",
      title: "وقف وشغّل وأعد تشغيل، واتأكد كل مرة",
      goal: "دورة كاملة على cron مع التحقق.",
      steps: [
        { label: "الحالة الأولية", cmd: "systemctl status crond --no-pager", why: "ابدأ من نقطة معروفة. الـ --no-pager بيمنع فتح الشاشة التفاعلية، مفيد في التسجيل." },
        { label: "وقّف", cmd: "sudo systemctl stop crond", why: "الـ stop بيوقف الخدمة دلوقتي، لكن مايمنعهاش إنها تشتغل مع البوت. الـ sudo لازم لأن التحكم في الخدمات من صلاحيات root." },
        { label: "اتأكد", cmd: "systemctl is-active crond", why: "هتلاقي inactive. لو لسه active، يبقى الأمر ما اتنفذش (نسيت sudo غالبًا)." },
        { label: "شغّل", cmd: "sudo systemctl start crond", why: "الـ start بيشغلها في الجلسة الحالية." },
        { label: "أعد التشغيل", cmd: "sudo systemctl restart crond", why: "الـ restart = stop + start. بتستخدمه بعد تغيير إعدادات الخدمة عشان تقراها من جديد." },
        { label: "اتأكد إنها شغالة مع البوت", cmd: "systemctl is-enabled crond", why: "enabled معناها هتشتغل تلقائيًا مع البوت. لو disabled، شغّل sudo systemctl enable crond. الـ restart مايغيّرش الـenable." }
      ],
      note: "الفرق اللي بيتسأل عليه دايمًا: start/stop بيخص اللحظة الحالية، وenable/disable بيخص البوت. ممكن تكون enabled ومش شغالة دلوقتي."
    }
  ]
}
);

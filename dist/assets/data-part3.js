/* بيانات الموقع: المراجعة الشاملة 43 خطوة */
window.SITE_CHAPTERS = window.SITE_CHAPTERS || [];
window.SITE_CHAPTERS.push(
{
  id: "ch7",
  num: "07",
  title: "المراجعة الشاملة — 43 خطوة",
  sub: "كل حاجة في الشيتات الأربعة في سيناريو واحد متصل",
  source: "Task 4 — شيت المراجعة",
  intro: "ده أهم جزء في الموقع. الشيت ده بيعمل سيناريو واحد من الأول للآخر: تنشئ مجلد، تحط ملفات، تنقلهم، تمسح، تعمل مستخدم، وتظبط صلاحيات وACL. الأرقام اللي في عناوين الخطوات هي أرقام الشيت نفسه، فتقدر تمشي بالترتيب زي ما هو مكتوب عندك.",
  tasks: [
    {
      id: "ch7-t1",
      title: "البداية: المكان والملفات (1–5)",
      goal: "تعرف مكانك، تعمل مجلد main في الـhome، وتعمل 3 ملفات فاضية ومجلدين.",
      steps: [
        { label: "1 · اعرض المسار الحالي", cmd: "pwd", why: "أول حاجة تعملها في أي تمرين، عشان تعرف أنت واقف فين. الأوامر النسبية كلها بتتحسب من هنا." },
        { label: "2 · كل الملفات بالتفصيل بما فيها المخفية", cmd: "ls -la", why: "الـ -a بيعرض المخفي (اللي بيبدأ بنقطة زي .bashrc)، والـ -l بشكل طويل: الصلاحيات والمالك والحجم والتاريخ." },
        { label: "3 · اعمل main وانقله للـhome", cmd: "mkdir main && mv main /home/$USER/", why: "الأول بتعمل المجلد في المكان اللي أنت فيه، والتاني بتنقله لمجلد المستخدم. الـ $USER متغير بيحتوي اسمك، فأمر واحد يشتغل على أي مستخدم." },
        { label: "4 · ادخل main واعمل 3 ملفات", cmd: "cd ~/main && touch file1 file2 file3", why: "cd ~/main بيروح للـhome بتاعك. touch بينشئ الثلاثة مرة واحدة. لاحظ إن touch على ملف موجود مش بيمسحه، بس بيحدّث تاريخه." },
        { label: "5 · اعمل backup وdocs بأمر واحد", cmd: "mkdir backup docs", why: "mkdir بياخد أكتر من اسم. المجلدين هيتعملوا جوه main لأن ده مكانك الحالي." },
        { label: "اتأكد", cmd: "ls -l ~/main", why: "المفروض تشوف file1، file2، file3، backup، docs. أي حاجة ناقصة يبقى الأمر ما اتنفذش." }
      ]
    },
    {
      id: "ch7-t2",
      title: "الكتابة والنسخ (6–10)",
      goal: "تكتب نص، تضيف عليه، وتنسخ ملف ومجلد.",
      steps: [
        { label: "6 · اكتب Hello Linux في file1", cmd: "echo \"Hello Linux\" > file1", why: "الـ > بيمسح محتوى file1 الأول (لو فيه حاجة) وبعدين يكتب. لو عايز تضيف من غير مسح استخدم >>." },
        { label: "7 · اعرض المحتوى", cmd: "cat file1", why: "cat بيطبع الملف كامل. لو ماطلعش Hello Linux، يبقى أنت مش واقف في main." },
        { label: "8 · ضيف سطر تاني", cmd: "echo \"I am learning Linux\" >> file1", why: "الـ >> بيضيف في آخر الملف. دلوقتي file1 فيه سطرين." },
        { label: "9 · انسخه في backup", cmd: "cp file1 backup/", why: "نسخة مستقلة جوه backup. تعديل file1 بعد كده مش بيأثر على النسخة." },
        { label: "10 · انسخ backup كله لـbackup2", cmd: "cp -r backup backup2", why: "الـ -r ضرورية للمجلدات: تنزل جوه المجلد وتنسخ كل حاجة. من غيرها هتاخد omitting directory." },
        { label: "اتأكد", cmd: "ls -lR ~/main", why: "الـ -R بيعرض الشجرة كلها، وهتلاقي backup2 جواها file1." }
      ]
    },
    {
      id: "ch7-t3",
      title: "النقل والتنقل والحذف (11–15)",
      goal: "تنقل ملفات، تغير اسم، وتتحرك بالمسارات النسبية والمطلقة.",
      steps: [
        { label: "11 · انقل file2 لـdocs", cmd: "mv file2 docs/", why: "mv بينقل الملف جوه المجلد. file2 هيختفي من main." },
        { label: "12 · غيّر اسم file3", cmd: "mv file3 newfile", why: "نفس الأمر، لكن الوجهة اسم مش مجلد موجود، فبيبقى إعادة تسمية." },
        { label: "13 · ادخل docs وارجع بمسار نسبي", cmd: "cd docs && cd ..", why: "docs مسار نسبي (بالنسبة لمكانك)، و .. معناها المجلد الأب. المسار النسبي مش بيبدأ بـ /." },
        { label: "14 · روح /tmp وارجع بمسار مطلق", cmd: "cd /tmp && cd /home/$USER/main", why: "المسار المطلق بيبدأ بـ / ومن أي مكان في النظام بيوصل لنفس الحاجة. ده الفرق الجوهري بين النسبي والمطلق." },
        { label: "15 · امسح backup2 بكل محتواه", cmd: "rm -r backup2", why: "الـ -r بتمسح المجلد ومحتواه. لو المجلد فيه ملفات محمية هيسألك، أو ترفض. مافيش تراجع." },
        { label: "اتأكد", cmd: "ls -l ~/main", why: "backup2 اختفى، وfile2 بقى في docs، وfile3 بقى newfile." }
      ]
    },
    {
      id: "ch7-t4",
      title: "قراءة ملفات النظام والتوجيه (16–18)",
      goal: "head وtail على /etc/passwd، تلاقي سطرك، وتكتب ناتج في ملف.",
      steps: [
        { label: "16 · أول 3 وآخر 3 سطور من /etc/passwd", cmd: "head -n 3 /etc/passwd; tail -n 3 /etc/passwd", why: "/etc/passwd هو قاعدة بيانات المستخدمين في شكل نص: 7 خانات مفصولة بنقطتين. آخر السطور عادةً فيها المستخدمين اللي اتضافوا مؤخرًا." },
        { label: "17 · دوّر على سطرك أنت", cmd: "grep \"^$(whoami):\" /etc/passwd", why: "$(whoami) بتشغّل الأمر وتحط ناتجه جوه الأمر التاني (command substitution). الـ ^ بيثبّت البحث في بداية السطر عشان مايلاقيش اسمك جوه اسم تاني." },
        { label: "18 · وجّه ناتج ls لملف", cmd: "ls -l > list", why: "الـ > بيكتب ناتج الأمر في ملف اسمه list بدل الشاشة. ده أساس السكريبتات: كل أمر ليه مخرج، والمخرج ممكن يتوجه لملف أو لأمر تاني بـ |." },
        { label: "اتأكد", cmd: "cat list", why: "هتلاقي نفس اللي كان هيظهر على الشاشة، مكتوب في الملف." }
      ]
    },
    {
      id: "ch7-t5",
      title: "المحرر والتوثيق (19–22)",
      goal: "vim، ملفات الترحيب، man، ومجلد التوثيق.",
      steps: [
        { label: "19 · افتح newfile واكتب فيه", cmd: "vim newfile", why: "vim بيفتح في وضع الأوامر. اضغط i للدخول لوضع الإدخال، اكتب This is my first vim file، اضغط Esc، بعدين :wq وEnter (write & quit). للخروج بدون حفظ :q!" },
        { label: "اتأكد من اللي كتبته", cmd: "cat newfile", why: "لو الملف فاضي، يبقى ما حفظتش. جرب تاني وحاسب على :wq." },
        { label: "20 · اعرض /etc/motd و/etc/issue", cmd: "cat /etc/motd /etc/issue", why: "motd (message of the day) رسالة بتظهر بعد تسجيل الدخول، وissue رسالة بتظهر قبل تسجيل الدخول. ممكن يكونوا فاضيين، وده طبيعي." },
        { label: "21 · اقرا man ls واقفل", cmd: "man ls", why: "بعد ما تفتح، اضغط q للخروج. للبحث جواه اضغط / واكتب الكلمة. الـman هو المرجع الرسمي للأمر." },
        { label: "22 · اسرد /usr/share/doc", cmd: "ls /usr/share/doc | head -20", why: "كل حزمة متثبتة بتحط توثيقها هنا في مجلد باسمها. اختار أي واحد واذكره في التسليم، مثلًا bash أو coreutils." }
      ]
    },
    {
      id: "ch7-t6",
      title: "مين أنت ومين بيملك إيه (23–26)",
      goal: "المستخدم الحالي، مجموعاته، مالك الملفات، وroot.",
      steps: [
        { label: "23 · اعرض المستخدم والمجموعات", cmd: "whoami; groups", why: "whoami اسمك، groups كل المجموعات اللي أنت عضو فيها. البديل: id وهو الأشمل لأنه بيوريك الأرقام كمان." },
        { label: "24 · مالك main وfile1", cmd: "ls -l ~/main | head; stat -c '%n -> owner=%U group=%G' ~/main ~/main/file1", why: "في ls -l العمودين التالت والرابع هما المالك والمجموعة. stat بيطلعهم مباشرة بشكل أوضح، وده الأنسب للتسليم." },
        { label: "25 · ادخل root وارجع", cmd: "sudo su -", why: "الشرطة بتخليك تدخل ببيئة root كاملة (/root ومسارات root). بعدها اكتب whoami هتلاقي root، واكتب exit ترجع لحسابك." },
        { label: "26 · نفّذ أمر واحد كـroot من حسابك", cmd: "sudo whoami", why: "sudo بينفذ أمر واحد بصلاحيات root وبعدين يرجعك مستخدم عادي. ده أفضل من إنك تقعد root طول الوقت." }
      ],
      note: "الأمر اللي بيتسأل عليه: الفرق بين su وsudo. su بياخد جلسة كاملة كمستخدم تاني (وبيسأل كلمة سر المستخدم التاني)، وsudo بينفذ أمر واحد (وبيسأل كلمة سرك أنت)."
    },
    {
      id: "ch7-t7",
      title: "مستخدم جديد ومجموعة (27–31)",
      goal: "student1، كلمة سر، home، مجموعة teachers، وعضوية.",
      steps: [
        { label: "27 · اعمل student1 واتأكد", cmd: "sudo useradd -m student1 && id student1", why: "الـ -m بتعمل /home/student1. id بيرجع الـUID والمجموعة، وده التأكيد إن المستخدم موجود فعلًا مش بس الأمر نجح." },
        { label: "28 · حدد كلمة سر", cmd: "sudo passwd student1", why: "passwd بيطلب كلمة السر مرتين. لو كتبت sudo passwd من غير اسم، بتغير كلمة سر root. خد بالك." },
        { label: "29 · اتأكد من الـhome", cmd: "ls -ld /home/student1", why: "الـ -d بيعرض المجلد نفسه مش محتواه. لازم تشوف المالك student1 والصلاحيات 700." },
        { label: "30 · اعمل مجموعة teachers", cmd: "sudo groupadd teachers", why: "مجموعة جديدة، ممكن تستخدمها لتجميع ناس ليهم نفس الصلاحيات على مجلد مشترك." },
        { label: "31 · ضيف student1 للمجموعة واتأكد", cmd: "sudo usermod -aG teachers student1 && id student1", why: "الـ a معناها ضيف من غير ما تشيل مجموعاته التانية. id هيوريك teachers في القائمة." }
      ]
    },
    {
      id: "ch7-t8",
      title: "الصلاحيات الكلاسيكية (32–36)",
      goal: "chown، chgrp، chmod 600، ثم إضافة x للمالك.",
      steps: [
        { label: "32 · غيّر مالك file1", cmd: "sudo chown student1 file1 && ls -l file1", why: "chown بيغير المالك. بعدها العمود التالت هيبقى student1. المستخدم العادي مايقدرش يدي ملف لمستخدم تاني، لازم sudo." },
        { label: "33 · غيّر المجموعة", cmd: "sudo chgrp teachers file1 && ls -l file1", why: "chgrp بيغير المجموعة بس. ممكن تعمل الاتنين بأمر واحد: sudo chown student1:teachers file1" },
        { label: "34 · المالك قراءة وكتابة فقط، والباقي لا شيء", cmd: "sudo chmod 600 file1", why: "الأرقام: 4 قراءة، 2 كتابة، 1 تنفيذ. 6 = قراءة+كتابة للمالك، 0 للمجموعة، 0 للآخرين. يعني -rw-------. الـ sudo لأنك مش المالك دلوقتي." },
        { label: "35 · ضيف تنفيذ للمالك", cmd: "sudo chmod u+x file1 && ls -l file1", why: "الـ u+x بيضيف bit التنفيذ للمالك بس، فالنتيجة -rwx------ أي 700. الطريقة الرمزية أوضح من الأرقام لما تعدل جهة واحدة." },
        { label: "36 · اعرض الـACL", cmd: "getfacl file1", why: "getfacl بيعرض الصلاحيات الكاملة، مش بس الـ9 بت. لو مافيش ACL خاص، هتلاقي نفس صلاحيات chmod. العمود ده هو اللي هيتغير في الخطوات الجاية." }
      ],
      note: "الفرق بين chmod وchown: chmod بيغير الصلاحيات، chown بيغير المالك. واحد منهم بس root يقدر يعمله على أي ملف."
    },
    {
      id: "ch7-t9",
      title: "الـACL: صلاحيات لمستخدم واحد (37–39)",
      goal: "تدي student1 وصول من غير ما تلمس صلاحيات المجموعة والآخرين.",
      steps: [
        { label: "37 · ادي student1 قراءة وكتابة", cmd: "sudo setfacl -m u:student1:rw file1 && getfacl file1", why: "الـ -m معناها تعديل، و u:student1:rw معناها مستخدم اسمه student1 بصلاحيات قراءة وكتابة. في getfacl هيظهر سطر user:student1:rw- وفي ls -l هيظهر + بعد الصلاحيات." },
        { label: "38 · ACL افتراضي على docs", cmd: "sudo setfacl -m d:u:student1:r docs", why: "الـ d معناها default: القاعدة دي بتتطبق على أي ملف جديد يتعمل جوه docs، مش على الموجود. لازم تتحط على مجلد، وده اللي بيخلي التعاون في مجلد مشترك يشتغل." },
        { label: "جرّب إنها شغالة", cmd: "touch docs/testfile && getfacl docs/testfile", why: "هتلاقي user:student1:r-- اتورثت تلقائيًا في الملف الجديد. ده إثبات إن الـdefault ACL شغال." },
        { label: "39 · شيل صلاحية student1", cmd: "sudo setfacl -x u:student1 file1 && getfacl file1", why: "الـ -x بتمسح إدخال واحد بس (student1)، وبتسيب أي إدخالات تانية. لو عايز تمسح كل الـACL مرة واحدة: setfacl -b file1" }
      ]
    },
    {
      id: "ch7-t10",
      title: "الأرشيف (40–42)",
      goal: "tar.gz لـ/var/tmp، تعرضه، وتفكه في restore.",
      steps: [
        { label: "40 · اعمل الأرشيف", cmd: "sudo tar -czvf /root/test.tar.gz /var/tmp", why: "c إنشاء، z ضغط، v عرض، f ملف. الـ sudo لأن /root و/var/tmp مش متاحين كتابة للمستخدم العادي." },
        { label: "41 · اعرض محتواه من غير فك", cmd: "sudo tar -tzvf /root/test.tar.gz | head", why: "الـ t list. بيعرض الملفات والصلاحيات والأحجام جوه الأرشيف. ده اللي بتتأكد بيه إن الأرشيف سليم قبل ما تفك." },
        { label: "42 · افكه في restore", cmd: "sudo mkdir -p /root/restore && sudo tar -xzvf /root/test.tar.gz -C /root/restore", why: "x استخراج، و -C بيحدد المجلد الهدف. من غير -C هيفك في مكانك الحالي، وممكن يغطي ملفات موجودة." },
        { label: "اتأكد", cmd: "sudo ls -R /root/restore | head", why: "هتلاقي مجلد var/tmp جوه restore لأن tar بيحفظ المسار الكامل. لو عايز تفك من غير المسار، اشتغل من جوه /var: cd /var && tar -czvf /root/test.tar.gz tmp" }
      ]
    },
    {
      id: "ch7-t11",
      title: "sudo لمستخدم عن طريق wheel (43)",
      goal: "devops يقدر يشغّل sudo، وتثبت ده بـsu -.",
      steps: [
        { label: "لو devops مش موجود، اعملقه", cmd: "sudo useradd -m devops && sudo passwd devops", why: "الشيت بيفترض إن devops موجود. لو مش موجود، الأوامر اللي بعده هتفشل." },
        { label: "43 · ضيفه لمجموعة wheel", cmd: "sudo usermod -aG wheel devops", why: "في RHEL، أعضاء wheel ليهم sudo من سطر %wheel في /etc/sudoers. في Ubuntu المجموعة اسمها sudo." },
        { label: "ادخل بحسابه", cmd: "su - devops", why: "الشرطة مهمة: login shell كامل. بعدها هتلاقي نفسك في /home/devops." },
        { label: "أثبت إنه شغال", cmd: "sudo whoami", why: "هتلاقي root. ده إثبات إن العضوية في wheel اشتغلت. لو ظهرت رسالة not in the sudoers file، اخرج وادخل تاني (العضوية بتتقرا وقت الدخول)." },
        { label: "اخرج", cmd: "exit", why: "ترجع لحسابك." }
      ]
    }
  ]
}
);

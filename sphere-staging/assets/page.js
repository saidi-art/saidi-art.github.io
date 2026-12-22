/* Sphere home page — behaviour + language engine.
   One template, one English wording list; English fills any missing line.
   Wallet and friend-page logic lives on their own pages. */
var STRINGS = window.SPHERE_STRINGS;
/* Privacy + deletion pages wording: English master (November policy wording with
   milestone-2 brief updates); fr/ar interim until the translation endpoint. */
(function mergeLegalStrings(){
  var S = window.SPHERE_STRINGS;
  var L = {
    en:{ pv_title:"Sphere privacy policy",
  pv_h1:"Sphere privacy policy",
  pv_updated:"Last updated: 20 December 2026",
  pv_inapp:"Captures stay on your phone. Framing and sorting send a capture’s text to Sphere Cloud. Cloud reading sends its image.",
  pv_who_h:"Who we are",
  pv_who_b:"Sphere is published by Yacine Zairi. For any question about this policy or your data, write to Yacine@kubeai.info.",
  pv_pending:"Pending: minimum age and lawful bases will be added before publication.",
  pv_does_h:"What Sphere does",
  pv_does_b:"Sphere is a floating capture tool for Android. A small sphere floats over your other apps. You use it to take screenshots, long auto-scrolled screenshots and screen recordings. Sphere turns them into titled text on your phone. It can also file captures into projects and write a message to go with a capture.",
  pv_stays_h:"What stays on your phone",
  pv_rec_t:"Screen recording",
  pv_rec_b:"Sphere shows its own explanation, then Android asks for your consent. Sphere records until you stop. A recording can show anything on screen, including other apps.",
  pv_acc_t:"Accessibility service",
  pv_acc_b:"Sphere uses it to scroll and take screenshots during a capture you started. Screen text is optional and off by default. If you turn it on, Sphere asks first, then reads the text on screen during a capture.",
  pv_files_t:"Your files",
  pv_files_b:"Recordings, screenshots and their text are saved on your phone, in Download/Sphere, in one folder per project. They stay until you delete them. Sphere never moves or deletes files that are already on your phone.",
  pv_learn_t:"What Sphere learns about framing",
  pv_learn_b:"Sphere counts what you do with its messages and keeps some messages you accepted, to improve the next ones. This stays on your phone. You can clear it in Settings.",
  pv_over_t:"Overlay and notifications",
  pv_over_b:"They run only while you use them.",
  pv_cloud_h:"Sphere Cloud (optional)",
  pv_cloud_i:"Three features use Sphere Cloud: Framing, Sorting and Cloud reading. Each one asks before it first sends anything. Nothing is sent before you say yes. You can turn each one off in Settings.",
  pv_f_b:"Framing sends a capture’s text and the language you want the message in.",
  pv_s_b:"Sorting sends a capture’s text and your project names. If you turn on Autonomous mode, Sorting can file without asking each time.",
  pv_c_b:"Cloud reading sends a capture’s image. Sphere uses it for handwriting and for languages your phone cannot read.",
  pv_words:"Translating Sphere’s own interface wording sends no user content.",
  pv_gcloud:"Sphere Cloud runs on Google Cloud. Google’s Gemini models process the text and images through Vertex AI. Under Google Cloud’s terms, your data is not used to train AI models. Sphere Cloud does not keep your capture’s text or image.",
  pv_acc_h:"Your Sphere account",
  pv_signin:"You need an account to capture. You sign in with an email address and password, or with your Google account. Sign-in runs on Firebase Authentication, a Google service. Passwords are handled by Firebase and are never visible to us.",
  pv_store:"Your account stores your email address, a unique account ID, the name Sphere calls you, your plan, your usage counts, your project names, and the messages and project summaries you save.",
  pv_goog:"If you sign in with Google, Google shares your basic account details with Sphere. Google’s own privacy policy covers that part.",
  pv_pay_t:"Purchases.",
  pv_pay_b:"If you buy Sphere Plus, you pay through Google Play. Google keeps its own record of the purchase. Sphere receives your plan status, not your payment details.",
  pv_tech_t:"Technical data.",
  pv_tech_b:"During sign-in, Firebase processes your IP address and device and app information to keep sign-in secure. Sign-in IP addresses are kept for a few weeks.",
  pv_nc_h:"What Sphere does not collect",
  pv_nc_b:"No phone numbers, no contacts, no location, no advertising IDs. The app has no ads, no analytics, no crash reporting and no tracking.",
  pv_ret_h:"How long data is kept",
  pv_ret1_k:"Account data",
  pv_ret1_v:"Until you delete your account. Firebase then removes your sign-in from Google’s live and backup systems within 180 days.",
  pv_ret2_k:"Capture text and images sent to Sphere Cloud",
  pv_ret2_v:"Not kept.",
  pv_ret3_k:"Purchases",
  pv_ret3_v:"Google Play keeps its own records.",
  pv_ret4_k:"Sign-in IP addresses",
  pv_ret4_v:"A few weeks.",
  pv_ret5_k:"Captures on your phone",
  pv_ret5_v:"Until you delete them.",
  pv_proc_h:"Where data is processed",
  pv_proc_b:"Your account data is stored with Google Cloud in the United States. Your data may be processed outside your country.",
  pv_del_h:"Deleting your account",
  pv_del_a:"Go to Settings, then Delete account, or follow the steps on the",
  pv_del_link:"Delete your account",
  pv_del_b:"page. Your captures on your phone are not deleted.",
  pv_rights_h:"Your rights (EU/EEA)",
  pv_rights_b:"You can ask for a copy of your data, ask us to correct it, or ask us to delete it. Write to Yacine@kubeai.info. You can also complain to your national data protection authority, such as the CNIL in France.",
  pv_gift_h:"Wallet gift cards",
  pv_gift_b1:"Your account holds your gift codes and whether each one was used. When a friend redeems one of your gift cards, Sphere shows you only that it was used and when. It never shows you who redeemed it.",
  pv_gift_b2:"Deleting your account deletes its gift codes. Cards already shared stop working, and a friend’s running free Plus period continues. The name you may add to a card is drawn into the image on your phone only: it is not saved and never sent to Sphere.",
  pv_web_h:"Website privacy",
  pv_web_lang:"This website remembers your language choice in your browser’s local storage. It stays on your device. It is not sent to Sphere. You can clear it in your browser settings.",
  pv_web_host:"This site is hosted on GitHub Pages. The host may log your IP address, your browser, the page you visited and the time. The host does this to run and secure the site, under its own terms.",
  pv_web_track:"This site has no ads, no analytics and no tracking cookies.",
  pv_web_gift:"A gift link contains its code in the page address. The gift page shows the code on your device. It does not check the code or send it to Sphere Cloud. The host log above may include that page address. If you tap Google Play, the code is passed on so Sphere can fill it in for you.",
  pv_web_contact:"Questions about this website? Write to Yacine@kubeai.info.",
  pv_lang_h:"Languages",
  pv_lang_b:"This policy is written in English. A translation is provided for convenience. If the two differ, the English version applies.",
  pv_chg_h:"Changes",
  pv_chg_b:"When this policy changes, the “Last updated” date changes too.",
  dv_title:"Delete your Sphere account",
  dv_h1:"Delete your Sphere account",
  dv_app_h:"In the app",
  dv_app_b:"Open Settings, then tap Delete account. You may need to sign in again to confirm it is you.",
  dv_plus_h:"If you have Sphere Plus",
  dv_plus_b:"Cancel it in Google Play first. Deleting your account does not cancel a subscription.",
  dv_del_h:"What is deleted",
  dv_del_1:"Your plan, your usage counts, your project names, and the messages and project summaries you saved.",
  dv_del_2:"Your sign-in. It is deleted from Firebase Authentication, and Google removes it from its live and backup systems within 180 days.",
  dv_del_3:"Your Wallet gift codes. Cards already shared stop working, and a friend’s running free Plus period continues.",
  dv_keep_h:"What is not deleted",
  dv_keep_1:"Your captures. They are files on your phone, in Download/Sphere, and they stay until you delete them.",
  dv_keep_2:"Your purchase record. Google Play keeps its own record of purchases.",
  dv_keep_3:"What Sphere learned about framing on your phone. Clear it in Settings, or uninstall Sphere.",
  dv_mail_h:"By email",
  dv_mail_b:"If you cannot use the app, write to Yacine@kubeai.info from your account’s email address. We will delete the account for you." },
    fr:{ pv_title:"Politique de confidentialité de Sphere",
  pv_h1:"Politique de confidentialité de Sphere",
  pv_updated:"Dernière mise à jour : 20 décembre 2026",
  pv_inapp:"Vos captures restent sur votre téléphone. Framing et Sorting envoient le texte d’une capture à Sphere Cloud. La Lecture cloud envoie son image.",
  pv_who_h:"Qui nous sommes",
  pv_who_b:"Sphere est publié par Yacine Zairi. Pour toute question sur cette politique ou vos données, écrivez à Yacine@kubeai.info.",
  pv_pending:"En attente : l’âge minimum et les bases légales seront ajoutés avant la publication.",
  pv_does_h:"Ce que fait Sphere",
  pv_does_b:"Sphere est un outil de capture flottant pour Android. Une petite sphère flotte au-dessus de vos autres applications. Vous l’utilisez pour prendre des captures d’écran, des captures longues défilées automatiquement et des enregistrements d’écran. Sphere les transforme en texte titré sur votre téléphone. Il peut aussi classer les captures dans des projets et rédiger un message accompagnant une capture.",
  pv_stays_h:"Ce qui reste sur votre téléphone",
  pv_rec_t:"Enregistrement d’écran",
  pv_rec_b:"Sphere affiche sa propre explication, puis Android demande votre consentement. Sphere enregistre jusqu’à ce que vous arrêtiez. Un enregistrement peut montrer tout ce qui est à l’écran, y compris d’autres applications.",
  pv_acc_t:"Service d’accessibilité",
  pv_acc_b:"Sphere l’utilise pour faire défiler et prendre des captures d’écran pendant une capture que vous avez lancée. Le texte à l’écran est optionnel et désactivé par défaut. Si vous l’activez, Sphere demande d’abord, puis lit le texte à l’écran pendant une capture.",
  pv_files_t:"Vos fichiers",
  pv_files_b:"Les enregistrements, captures d’écran et leur texte sont enregistrés sur votre téléphone, dans Download/Sphere, dans un dossier par projet. Ils restent jusqu’à ce que vous les supprimiez. Sphere ne déplace ni ne supprime jamais des fichiers déjà présents sur votre téléphone.",
  pv_learn_t:"Ce que Sphere apprend de Framing",
  pv_learn_b:"Sphere compte ce que vous faites de ses messages et garde certains messages que vous avez acceptés, pour améliorer les suivants. Cela reste sur votre téléphone. Vous pouvez l’effacer dans les réglages.",
  pv_over_t:"Overlay et notifications",
  pv_over_b:"Ils ne fonctionnent que lorsque vous les utilisez.",
  pv_cloud_h:"Sphere Cloud (optionnel)",
  pv_cloud_i:"Trois fonctions utilisent Sphere Cloud : Framing, Sorting et la Lecture cloud. Chacune demande avant d’envoyer quoi que ce soit pour la première fois. Rien n’est envoyé avant votre accord. Vous pouvez désactiver chacune dans les réglages.",
  pv_f_b:"Framing envoie le texte d’une capture et la langue dans laquelle vous voulez le message.",
  pv_s_b:"Sorting envoie le texte d’une capture et les noms de vos projets. Si vous activez le mode autonome, Sorting peut classer sans demander à chaque fois.",
  pv_c_b:"La Lecture cloud envoie l’image d’une capture. Sphere l’utilise pour l’écriture manuscrite et pour les langues que votre téléphone ne sait pas lire.",
  pv_words:"La traduction des textes de l’interface de Sphere n’envoie aucun contenu utilisateur.",
  pv_gcloud:"Sphere Cloud fonctionne sur Google Cloud. Les modèles Gemini de Google traitent le texte et les images via Vertex AI. Selon les conditions de Google Cloud, vos données ne servent pas à entraîner des modèles d’IA. Sphere Cloud ne conserve ni le texte ni l’image de votre capture.",
  pv_acc_h:"Votre compte Sphere",
  pv_signin:"Un compte est nécessaire pour capturer. Vous vous connectez avec une adresse e-mail et un mot de passe, ou avec votre compte Google. La connexion passe par Firebase Authentication, un service Google. Les mots de passe sont gérés par Firebase et ne nous sont jamais visibles.",
  pv_store:"Votre compte stocke votre adresse e-mail, un identifiant de compte unique, le nom que Sphere vous donne, votre formule, vos compteurs d’utilisation, les noms de vos projets, ainsi que les messages et résumés de projets que vous enregistrez.",
  pv_goog:"Si vous vous connectez avec Google, Google partage vos informations de compte de base avec Sphere. La politique de confidentialité de Google couvre cette partie.",
  pv_pay_t:"Achats.",
  pv_pay_b:"Si vous achetez Sphere Plus, vous payez via Google Play. Google conserve son propre registre de l’achat. Sphere reçoit le statut de votre formule, pas vos informations de paiement.",
  pv_tech_t:"Données techniques.",
  pv_tech_b:"Pendant la connexion, Firebase traite votre adresse IP et des informations sur votre appareil et l’application pour sécuriser la connexion. Les adresses IP de connexion sont conservées quelques semaines.",
  pv_nc_h:"Ce que Sphere ne collecte pas",
  pv_nc_b:"Ni numéros de téléphone, ni contacts, ni localisation, ni identifiants publicitaires. L’application n’a ni publicités, ni analytique, ni rapports de plantage, ni traçage.",
  pv_ret_h:"Combien de temps les données sont conservées",
  pv_ret1_k:"Données de compte",
  pv_ret1_v:"Jusqu’à ce que vous supprimiez votre compte. Firebase retire ensuite votre connexion des systèmes actifs et de sauvegarde de Google sous 180 jours.",
  pv_ret2_k:"Texte et images de captures envoyés à Sphere Cloud",
  pv_ret2_v:"Non conservés.",
  pv_ret3_k:"Achats",
  pv_ret3_v:"Google Play conserve ses propres registres.",
  pv_ret4_k:"Adresses IP de connexion",
  pv_ret4_v:"Quelques semaines.",
  pv_ret5_k:"Captures sur votre téléphone",
  pv_ret5_v:"Jusqu’à ce que vous les supprimiez.",
  pv_proc_h:"Où les données sont traitées",
  pv_proc_b:"Les données de votre compte sont stockées chez Google Cloud aux États-Unis. Vos données peuvent être traitées hors de votre pays.",
  pv_del_h:"Supprimer votre compte",
  pv_del_a:"Allez dans les réglages, puis Supprimer le compte, ou suivez les étapes de la page",
  pv_del_link:"Supprimer votre compte",
  pv_del_b:". Vos captures sur votre téléphone ne sont pas supprimées.",
  pv_rights_h:"Vos droits (UE/EEE)",
  pv_rights_b:"Vous pouvez demander une copie de vos données, demander leur correction ou leur suppression. Écrivez à Yacine@kubeai.info. Vous pouvez aussi vous adresser à votre autorité nationale de protection des données, comme la CNIL en France.",
  pv_gift_h:"Cartes cadeaux du Portefeuille",
  pv_gift_b1:"Votre compte détient vos codes cadeaux et l’état d’utilisation de chacun. Quand un ami utilise l’une de vos cartes cadeaux, Sphere vous montre seulement qu’elle a été utilisée et quand. Il ne vous montre jamais qui l’a utilisée.",
  pv_gift_b2:"Supprimer votre compte supprime tous ses codes cadeaux. Les cartes déjà partagées cessent de fonctionner, et la période Plus gratuite en cours d’un ami continue. Le nom que vous pouvez ajouter à une carte est dessiné dans l’image sur votre téléphone seulement : il n’est ni enregistré ni envoyé à Sphere.",
  pv_web_h:"Confidentialité du site",
  pv_web_lang:"Ce site garde votre choix de langue dans le stockage local de votre navigateur. Il reste sur votre appareil. Il n’est pas envoyé à Sphere. Vous pouvez l’effacer dans les réglages du navigateur.",
  pv_web_host:"Ce site est hébergé sur GitHub Pages. L’hébergeur peut enregistrer votre adresse IP, votre navigateur, la page visitée et l’heure. Il le fait pour faire fonctionner et protéger le site, selon ses propres conditions.",
  pv_web_track:"Ce site n’a ni publicité, ni analyse, ni cookies de suivi.",
  pv_web_gift:"Un lien cadeau contient son code dans l’adresse de la page. La page cadeau affiche le code sur votre appareil. Elle ne vérifie pas le code et ne l’envoie pas à Sphere Cloud. Le journal de l’hébergeur ci-dessus peut inclure cette adresse. Si vous touchez Google Play, le code est transmis pour que Sphere le remplisse pour vous.",
  pv_web_contact:"Des questions sur ce site ? Écrivez à Yacine@kubeai.info.",
  pv_lang_h:"Langues",
  pv_lang_b:"Cette politique est rédigée en anglais. Une traduction est fournie pour votre commodité. En cas de divergence, la version anglaise fait foi.",
  pv_chg_h:"Modifications",
  pv_chg_b:"Lorsque cette politique change, la date de « Dernière mise à jour » change aussi.",
  dv_title:"Supprimer votre compte Sphere",
  dv_h1:"Supprimer votre compte Sphere",
  dv_app_h:"Dans l’application",
  dv_app_b:"Ouvrez les réglages, puis touchez Supprimer le compte. Vous devrez peut-être vous reconnecter pour confirmer que c’est bien vous.",
  dv_plus_h:"Si vous avez Sphere Plus",
  dv_plus_b:"Annulez-le d’abord dans Google Play. Supprimer votre compte n’annule pas un abonnement.",
  dv_del_h:"Ce qui est supprimé",
  dv_del_1:"Votre formule, vos compteurs d’utilisation, vos noms de projets, ainsi que les messages et résumés de projets que vous avez enregistrés.",
  dv_del_2:"Votre connexion. Elle est supprimée de Firebase Authentication, et Google la retire de ses systèmes actifs et de sauvegarde sous 180 jours.",
  dv_del_3:"Vos codes cadeaux du Portefeuille. Les cartes déjà partagées cessent de fonctionner, et la période Plus gratuite en cours d’un ami continue.",
  dv_keep_h:"Ce qui n’est pas supprimé",
  dv_keep_1:"Vos captures. Ce sont des fichiers sur votre téléphone, dans Download/Sphere, et ils restent jusqu’à ce que vous les supprimiez.",
  dv_keep_2:"Votre registre d’achats. Google Play conserve son propre registre des achats.",
  dv_keep_3:"Ce que Sphere a appris de Framing sur votre téléphone. Effacez-le dans les réglages, ou désinstallez Sphere.",
  dv_mail_h:"Par e-mail",
  dv_mail_b:"Si vous ne pouvez pas utiliser l’application, écrivez à Yacine@kubeai.info depuis l’adresse e-mail de votre compte. Nous supprimerons le compte pour vous." },
    ar:{ pv_title:"سياسة خصوصية Sphere",
  pv_h1:"سياسة خصوصية Sphere",
  pv_updated:"آخر تحديث: 20 ديسمبر 2026",
  pv_inapp:"تبقى لقطات الشاشة على هاتفك. يرسل Framing وSorting نص لقطة إلى Sphere Cloud. وتُرسل القراءة السحابية صورتها.",
  pv_who_h:"من نحن",
  pv_who_b:"ناشر Sphere هو Yacine Zairi. لأي سؤال عن هذه السياسة أو بياناتك، اكتب إلى Yacine@kubeai.info.",
  pv_pending:"قيد الانتظار: سيُضاف الحد الأدنى للعمر والأسس القانونية قبل النشر.",
  pv_does_h:"ما يفعله Sphere",
  pv_does_b:"Sphere أداة التقاط عائمة لأجهزة أندرويد. كرة صغيرة تطفو فوق تطبيقاتك الأخرى. تستخدمها لالتقاط لقطات الشاشة، واللقطات الطويلة المُمرَّرة تلقائيًا، وتسجيلات الشاشة. ويحوّلها Sphere إلى نص بعنوان على هاتفك. ويمكنه أيضًا ترتيب اللقطات في مشاريع وكتابة رسالة مرافقة للقطة.",
  pv_stays_h:"ما يبقى على هاتفك",
  pv_rec_t:"تسجيل الشاشة",
  pv_rec_b:"يعرض Sphere شرحه الخاص، ثم يطلب أندرويد موافقتك. يسجّل Sphere حتى تتوقف. وقد يُظهر التسجيل كل ما على الشاشة، بما في ذلك تطبيقات أخرى.",
  pv_acc_t:"خدمة إمكانية الوصول",
  pv_acc_b:"يستخدمها Sphere للتمرير والتقاط لقطات الشاشة أثناء لقطة بدأتَها. نص الشاشة اختياري ومغلق افتراضيًا. إذا فعّلته، يسأل Sphere أولًا ثم يقرأ نص الشاشة أثناء اللقطة.",
  pv_files_t:"ملفاتك",
  pv_files_b:"تُحفظ التسجيلات ولقطات الشاشة ونصوصها على هاتفك، في Download/Sphere، في مجلد لكل مشروع. تبقى حتى تحذفها. لا ينقل Sphere ملفًا موجودًا على هاتفك ولا يحذفه أبدًا.",
  pv_learn_t:"ما يتعلّمه Sphere من الصياغة",
  pv_learn_b:"يحصي Sphere ما تفعله برسائله ويحفظ بعض الرسائل التي قبلتها، لتحسين ما يليها. هذا يبقى على هاتفك. ويمكنك محوه من الإعدادات.",
  pv_over_t:"الطبقة والإشعارات",
  pv_over_b:"تعمل فقط أثناء استخدامك لها.",
  pv_cloud_h:"Sphere Cloud (اختياري)",
  pv_cloud_i:"ثلاث خدمات تستخدم Sphere Cloud: الصياغة وSorting والقراءة السحابية. كل واحدة تسأل قبل إرسال أي شيء أول مرة. لا يُرسل شيء قبل موافقتك. ويمكنك إيقاف كل واحدة من الإعدادات.",
  pv_f_b:"يرسل Framing نص لقطة واللغة التي تريد الرسالة بها.",
  pv_s_b:"يرسل Sorting نص لقطة وأسماء مشاريعك. إذا فعّلت الوضع المستقل، يمكن لـ Sorting الترتيب دون سؤال في كل مرة.",
  pv_c_b:"ترسل القراءة السحابية صورة اللقطة. يستخدمها Sphere للخط اليدوي وللغات التي لا يستطيع هاتفك قراءتها.",
  pv_words:"ترجمة نصوص واجهة Sphere نفسها لا ترسل أي محتوى للمستخدم.",
  pv_gcloud:"يعمل Sphere Cloud على Google Cloud. تعالج نماذج Gemini من Google النص والصور عبر Vertex AI. وفق شروط Google Cloud، لا تُستخدم بياناتك لتدريب نماذج الذكاء الاصطناعي. لا يحتفظ Sphere Cloud بنص لقطتك أو صورتها.",
  pv_acc_h:"حسابك في Sphere",
  pv_signin:"الحساب ضروري للالتقاط. تسجّل الدخول ببريد إلكتروني وكلمة مرور، أو بحساب Google. يتم الدخول عبر Firebase Authentication، خدمة من Google. تدير Firebase كلمات المرور ولا تراها لنا أبدًا.",
  pv_store:"يحفظ حسابك بريدك الإلكتروني، ومعرّف حساب فريدًا، والاسم الذي يناديك به Sphere، وخطة اشتراكك، وعدّادات استخدامك، وأسماء مشاريعك، والرسائل وملخصات المشاريع التي تحفظها.",
  pv_goog:"إذا سجّلت الدخول بـ Google، يشارك Google تفاصيل حسابك الأساسية مع Sphere. وتغطي سياسة خصوصية Google تلك الجزئية.",
  pv_pay_t:"المشتريات.",
  pv_pay_b:"إذا اشتريت Sphere Plus، تدفع عبر Google Play. يحتفظ Google بسجلّه الخاص للعملية. يتلقى Sphere حالة خطتك، لا تفاصيل دفعك.",
  pv_tech_t:"البيانات التقنية.",
  pv_tech_b:"أثناء تسجيل الدخول، تعالج Firebase عنوان IP ومعلومات جهازك والتطبيق لتأمين الدخول. تُحفظ عناوين IP الخاصة بالدخول بضعة أسابيع.",
  pv_nc_h:"ما لا يجمعه Sphere",
  pv_nc_b:"لا أرقام هواتف، ولا جهات اتصال، ولا موقع جغرافي، ولا معرّفات إعلانية. التطبيق بلا إعلانات ولا تحليلات ولا تقارير أعطال ولا تتبّع.",
  pv_ret_h:"مدة حفظ البيانات",
  pv_ret1_k:"بيانات الحساب",
  pv_ret1_v:"حتى تحذف حسابك. ثم يزيل Firebase دخولك من الأنظمة النشطة والاحتياطية لدى Google خلال 180 يومًا.",
  pv_ret2_k:"نص ولقطات أُرسلت إلى Sphere Cloud",
  pv_ret2_v:"لا تُحفظ.",
  pv_ret3_k:"المشتريات",
  pv_ret3_v:"يحتفظ Google Play بسجلاته الخاصة.",
  pv_ret4_k:"عناوين IP الخاصة بالدخول",
  pv_ret4_v:"بضعة أسابيع.",
  pv_ret5_k:"اللقطات على هاتفك",
  pv_ret5_v:"حتى تحذفها.",
  pv_proc_h:"أين تُعالَج البيانات",
  pv_proc_b:"تُخزَّن بيانات حسابك لدى Google Cloud في الولايات المتحدة. وقد تُعالَج بياناتك خارج بلدك.",
  pv_del_h:"حذف حسابك",
  pv_del_a:"افتح الإعدادات ثم «حذف الحساب»، أو اتبع خطوات صفحة",
  pv_del_link:"حذف حسابك",
  pv_del_b:". لقطاتك على هاتفك لا تُحذف.",
  pv_rights_h:"حقوقك (الاتحاد الأوروبي/المنطقة الاقتصادية الأوروبية)",
  pv_rights_b:"يمكنك طلب نسخة من بياناتك، أو طلب تصحيحها أو حذفها. اكتب إلى Yacine@kubeai.info. ويمكنك أيضًا التقدم إلى هيئة حماية البيانات في بلدك، مثل CNIL في فرنسا.",
  pv_gift_h:"بطاقات هدايا المحفظة",
  pv_gift_b1:"يحتفظ حسابك برموز هداياك وحالة كل رمز. عندما يستخدم صديقٌ إحدى بطاقات هداياك، يُظهر لك Sphere فقط أنها استُخدمت ومتى. ولا يُظهر لك أبدًا من استخدمها.",
  pv_gift_b2:"حذف حسابك يحذف كل رموز هداياه. تتوقف البطاقات المشاركة سلفًا عن العمل، وتستمر فترة Plus المجانية الجارية لدى صديقك. الاسم الذي يمكنك إضافته إلى بطاقة يُرسم داخل الصورة على هاتفك فقط: لا يُحفظ ولا يُرسل إلى Sphere أبدًا.",
  pv_web_h:"خصوصية الموقع",
  pv_web_lang:"يتذكّر هذا الموقع اختيارك للغة في التخزين المحلي لمتصفحك. يبقى على جهازك. لا يُرسل إلى Sphere. يمكنك مسحه من إعدادات المتصفح.",
  pv_web_host:"يُستضاف هذا الموقع على GitHub Pages. قد يسجّل المضيف عنوان IP والمتصفح والصفحة التي زرتها والوقت. يفعل ذلك لتشغيل الموقع وحمايته، وفق شروطه الخاصة.",
  pv_web_track:"لا يحتوي هذا الموقع على إعلانات أو تحليلات أو ملفات تعريف ارتباط للتتبع.",
  pv_web_gift:"يحتوي رابط الهدية على رمزه في عنوان الصفحة. تعرض صفحة الهدية الرمز على جهازك. لا تتحقق من الرمز ولا ترسله إلى Sphere Cloud. قد يتضمن سجل المضيف أعلاه عنوان الصفحة هذا. إذا نقرت على Google Play، يُمرَّر الرمز حتى يملأه Sphere لك.",
  pv_web_contact:"أسئلة عن هذا الموقع؟ راسل Yacine@kubeai.info.",
  pv_lang_h:"اللغات",
  pv_lang_b:"هذه السياسة مكتوبة بالإنجليزية. تُقدَّم الترجمة للتيسير. وإذا اختلفت النسختان، فالنسخة الإنجليزية هي المعتمدة.",
  pv_chg_h:"التعديلات",
  pv_chg_b:"عندما تتغير هذه السياسة، يتغير تاريخ «آخر تحديث» أيضًا.",
  dv_title:"حذف حسابك في Sphere",
  dv_h1:"حذف حسابك في Sphere",
  dv_app_h:"في التطبيق",
  dv_app_b:"افتح الإعدادات ثم انقر «حذف الحساب». قد يُطلب منك تسجيل الدخول مجددًا للتأكد من أنك أنت.",
  dv_plus_h:"إذا كان لديك Sphere Plus",
  dv_plus_b:"ألغِ الاشتراك أولًا في Google Play. حذف حسابك لا يلغي الاشتراك.",
  dv_del_h:"ما يُحذف",
  dv_del_1:"خطتك، وعدّادات استخدامك، وأسماء مشاريعك، والرسائل وملخصات المشاريع التي حفظتها.",
  dv_del_2:"تسجيل دخولك. يُحذف من Firebase Authentication، ويزيله Google من أنظمته النشطة والاحتياطية خلال 180 يومًا.",
  dv_del_3:"رموز هدايا محفظتك. تتوقف البطاقات المشاركة سلفًا عن العمل، وتستمر فترة Plus المجانية الجارية لدى صديقك.",
  dv_keep_h:"ما لا يُحذف",
  dv_keep_1:"لقطاتك. إنها ملفات على هاتفك، في Download/Sphere، وتبقى حتى تحذفها.",
  dv_keep_2:"سجل مشترياتك. يحتفظ Google Play بسجلّه الخاص للمشتريات.",
  dv_keep_3:"ما تعلّمه Sphere من الصياغة على هاتفك. امحوه من الإعدادات، أو أزل تثبيت Sphere.",
  dv_mail_h:"بالبريد الإلكتروني",
  dv_mail_b:"إذا لم تستطع استخدام التطبيق، اكتب إلى Yacine@kubeai.info من البريد الإلكتروني لحسابك. سنحذف الحساب نيابةً عنك." }
  };
  /* Keep legal strings separate: pre-creating S.fr/S.ar would make
     SPHERE_LOAD_LANG think fr.js/ar.js are already loaded and skip them,
     and a later lang-file load would replace the object and wipe legal keys.
     t() consults SPHERE_LEGAL; English legal is also merged for fallback. */
  window.SPHERE_LEGAL = L;
  if (!S.en) S.en = {};
  for (var k in L.en) S.en[k] = L.en[k];
})();
var lang = "en";          /* language actually rendered: en | fr | ar */
var chosenLang = "en";    /* language picked in the menu, incl. fallback ones */
var LANG_NAMES = window.SPHERE_LANG_NAMES || {en:"English"};
var LANG_BASE = (document.currentScript && document.currentScript.src ? document.currentScript.src.replace(/[^/]+$/, "") : "assets/") + "lang/";
var capMode = "tap";       /* tap | rec */
var capPhase = "done";     /* recording | done */
var capTimer = null;
var frameLen = 1;          /* 0 brief, 1 standard, 2 detailed, 3 comprehensive */
var heroMini = "text";
var heroState = "minis";   /* minis | menu | framing | idle */
var heroTheme = "day";
var menuStatus = null;     /* settings | rec | scroll | close | null */
var sortConfirmed = false;
var autoOn = false;

function t(key){
  var v = STRINGS[lang] ? STRINGS[lang][key] : undefined;
  if ((v === undefined || v === null) && window.SPHERE_LEGAL && window.SPHERE_LEGAL[lang]) v = window.SPHERE_LEGAL[lang][key];
  if (v === undefined || v === null) v = STRINGS.en ? STRINGS.en[key] : undefined;
  if ((v === undefined || v === null) && window.SPHERE_LEGAL) v = window.SPHERE_LEGAL.en[key];
  return v;
}
function $(s){ return document.querySelector(s); }
function $$(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }

function renderCaptureStatus(){
  var box = $("#capStatus"), txt = $("#capStatusText");
  box.classList.toggle("recording", capMode === "rec" && capPhase === "recording");
  if (capMode === "tap") txt.textContent = t("statusTap");
  else txt.textContent = capPhase === "recording" ? t("statusRec") : t("statusSaved");
}
function setCaptureMode(mode){
  capMode = mode;
  $$(".mode").forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.mode === mode ? "true" : "false"); });
  clearTimeout(capTimer);
  var video = $("#rescueVideo");
  if (mode === "tap"){
    capPhase = "done";
    if (video){ video.dataset.userPaused = "1"; video.pause(); }
  } else {
    capPhase = "recording";
    if (video){ delete video.dataset.userPaused; playClip(video); }
    capTimer = setTimeout(function(){ capPhase = "done"; renderCaptureStatus(); }, 4000);
  }
  renderCaptureStatus();
}

function renderFraming(){
  $$(".framing-card").forEach(function(card){
    var ta = card.querySelector(".frame-text");
    ta.value = t("frameMsgs")[frameLen];
    ta.setAttribute("aria-label", t("msgLabel"));
    card.querySelector(".len-name").textContent = t("lenNames")[frameLen];
    card.querySelector(".pips").setAttribute("aria-label", t("lenNames")[frameLen]);
    card.querySelector(".shorter-btn").disabled = frameLen === 0;
    card.querySelector(".longer-btn").disabled = frameLen === 3;
    card.querySelector(".shorter-btn").setAttribute("aria-label", t("shorter"));
    card.querySelector(".longer-btn").setAttribute("aria-label", t("longer"));
    card.querySelector(".read-btn").setAttribute("aria-label", t("readAgain"));
    Array.prototype.forEach.call(card.querySelectorAll(".pips i"), function(d, i){
      d.className = i === frameLen ? "current" : (i < frameLen ? "done" : "");
    });
  });
}
var MINI_STATUS = {
  image:["statusImageLabel","statusImage"],
  text:["resultLabel","resultText"],
  open:["statusOpenLabel","statusOpen"],
  share:["statusShareLabel","statusShare"]
};
var MENU_STATUS = {
  settings:["menuSettingsLabel","menuSettingsText"],
  rec:["menuRecLabel","menuRecText"],
  scroll:["menuScrollLabel","menuScrollText"],
  close:["menuCloseLabel","menuCloseText"]
};
function renderHeroStatus(){
  var k;
  if (heroState === "menu") k = menuStatus ? MENU_STATUS[menuStatus] : ["menuStatusLabel","menuStatusText"];
  else if (heroState === "rescue") k = ["rescueStatusLabel","rescueStatusText"];
  else if (heroState === "idle" || heroState === "framing") k = ["menuCloseLabel","menuCloseText"];
  else k = MINI_STATUS[heroMini];
  $("#heroStatusLabel").textContent = t(k[0]);
  $("#heroStatusText").textContent = t(k[1]);
  var aria = {settings:"ariaSettings",capture:"ariaCapture",rec:"ariaRec",close:"ariaClose",scroll:"ariaScroll"};
  $$("[data-menu]").forEach(function(b){ b.setAttribute("aria-label", t(aria[b.dataset.menu])); });
  $$("[data-mini]").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.mini === heroMini ? "true" : "false");
  });
}

function renderSorting(){
  $("#sortStatus").textContent = sortConfirmed ? t("confirmed") : "";
  $("#confirmBtn").disabled = sortConfirmed;
  $("#autoSwitch").setAttribute("aria-checked", autoOn ? "true" : "false");
  if (autoOn && !sortConfirmed) $("#sortStatus").textContent = t("autoOn");
}

function applyLang(next){
  lang = next;
  document.documentElement.lang = next;
  document.documentElement.dir = (window.SPHERE_RTL && window.SPHERE_RTL[next]) ? "rtl" : "ltr";
  var pt = t(/\/deletion\//.test(window.location.pathname) ? "dv_title" : "pv_title"); if (typeof pt === "string") document.title = pt;
  $$("[data-i18n]").forEach(function(el){
    var v = t(el.dataset.i18n);
    if (typeof v === "string") el.textContent = v;
  });
  $$("[data-i18n-ph]").forEach(function(el){ el.placeholder = t(el.dataset.i18nPh); });
  $$("[data-menu-lang]").forEach(function(b){
    b.classList.toggle("selected", b.dataset.menuLang === chosenLang);
  });
  var slv = document.getElementById("setLangValue");
  if (slv) slv.textContent = LANG_NAMES[chosenLang] || "English";
  $$(".lang-menu-btn").forEach(function(b){ b.setAttribute("aria-label", t("langMenuLabel")); });
}

function setLangMenu(btn, open){
  $$(".lang-menu-wrap").forEach(function(w){
    var b = w.querySelector(".lang-menu-btn"), m = w.querySelector(".lang-menu");
    var on = open && b === btn;
    m.hidden = !on;
    b.setAttribute("aria-expanded", on ? "true" : "false");
  });
}
function selectLanguage(code, name, remember){
  chosenLang = code;
  if (remember !== false){ try { window.localStorage.setItem("sphere-lang", code); } catch (e) {} }
  setLangMenu(null, false);
  window.SPHERE_LOAD_LANG(code, LANG_BASE, function(ok){
    if (chosenLang !== code) return;
    $$("[data-fallback-note]").forEach(function(n){ n.classList.remove("show"); });
    applyLang(ok ? code : "en");
    if (!ok) $$("[data-fallback-note]").forEach(function(n){
      n.querySelector("[data-fallback-title]").textContent = t("fallbackTitle").replace("{name}", name || code);
      n.querySelector("[data-fallback-body]").textContent = t("fallbackBody");
      n.classList.add("show");
    });
  });
}
  /* first visit: follow the browser's language (Arabic opens in Arabic,
   right-to-left); a remembered manual choice always wins */
window.SPHERE_BUILD_MENU(selectLanguage);
(function initLanguage(){
  var urlLang = null;
  try { urlLang = new URLSearchParams(window.location.search).get("lang"); } catch (e) {}
  if (urlLang && LANG_NAMES[String(urlLang).toLowerCase()]){
    selectLanguage(String(urlLang).toLowerCase(), LANG_NAMES[String(urlLang).toLowerCase()], false);
    return;
  }
  var stored = null;
  try { stored = window.localStorage.getItem("sphere-lang"); } catch (e) {}
  if (stored && LANG_NAMES[stored]){
    selectLanguage(stored, LANG_NAMES[stored], false);
    return;
  }
  var prefs = (navigator.languages && navigator.languages.length)
    ? navigator.languages : [navigator.language || "en"];
  for (var i = 0; i < prefs.length; i++){
    var code = String(prefs[i] || "").toLowerCase().split("-")[0];
    if (LANG_NAMES[code]){
      selectLanguage(code, LANG_NAMES[code], false);
      return;
    }
  }
  applyLang("en");
})();

$$(".lang-menu-btn").forEach(function(b){
  b.addEventListener("click", function(){
    var m = b.parentElement.querySelector(".lang-menu");
    setLangMenu(b, m.hidden);
  });
});
document.addEventListener("click", function(e){
  if (!e.target.closest(".lang-menu-wrap")) setLangMenu(null, false);
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape"){
    var openBtn = document.querySelector('.lang-menu-btn[aria-expanded="true"]');
    if (openBtn){ setLangMenu(null, false); openBtn.focus(); }
  }
});
$$("[data-fallback-close]").forEach(function(b){
  b.addEventListener("click", function(){
    $$("[data-fallback-note]").forEach(function(n){ n.classList.remove("show"); });
  });
});
$$(".mode").forEach(function(b){
  b.addEventListener("click", function(){ setCaptureMode(b.dataset.mode); });
});
$$(".shorter-btn").forEach(function(b){ b.addEventListener("click", function(){ if (frameLen > 0){ frameLen--; renderFraming(); } }); });
$$(".longer-btn").forEach(function(b){ b.addEventListener("click", function(){ if (frameLen < 3){ frameLen++; renderFraming(); } }); });
$$(".read-btn").forEach(function(btn){
  btn.addEventListener("click", function(){
    btn.disabled = true; btn.classList.add("spin");
    setTimeout(function(){ btn.disabled = false; btn.classList.remove("spin"); renderFraming(); }, 900);
  });
});

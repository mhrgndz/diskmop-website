import type { Article } from "../types";

export const uninstallAppsOnMac: Article = {
  "slug": "uninstall-apps-on-mac",
  "type": "guide",
  "category": "Mac Tips",
  "date": "2027-01-01",
  "updated": "2027-01-01",
  "readingTime": 5,
  "content": {
    "en": {
      "title": "How to Uninstall Apps on Mac Completely (With Their Leftover Data)",
      "metaDescription": "Dragging an app to the Trash leaves its data in your Library. Learn how to uninstall Mac apps completely, by hand or with Disk Mop, and what is safe to remove.",
      "subtitle": "Remove the app and what it kept in your Library, without deleting things you still need",
      "intro": [
        "Short answer: to uninstall a Mac app completely, quit it, move it from Applications to the Trash, then remove the folders it created in your user Library, such as Application Support, Caches and Preferences, and empty the Trash.",
        "If the app ships its own uninstaller, use that first. This matters most for antivirus tools, VPNs and drivers, which install system components that dragging to the Trash does not remove."
      ],
      "keyTakeaways": [
        "Moving an app to the Trash removes the app bundle only; its settings, caches and saved data usually stay in ~/Library.",
        "Only remove folders that clearly belong to that app. Shared Group Containers can be used by several apps from the same maker.",
        "Disk Mop for Mac lists installed apps with the size of their data and moves the app and that data to the Trash together, so you can put them back."
      ],
      "dataTable": {
        "caption": "Where a Mac app keeps its files",
        "columns": [
          "Location",
          "What is there",
          "If you remove it"
        ],
        "rows": [
          [
            "/Applications",
            "The app itself",
            "The app is gone; download it again if needed"
          ],
          [
            "~/Library/Application Support",
            "Documents, databases, downloaded content",
            "Lost unless the app syncs it online"
          ],
          [
            "~/Library/Caches",
            "Temporary files",
            "Made again when needed"
          ],
          [
            "~/Library/Preferences",
            "Settings",
            "The app starts with default settings"
          ],
          [
            "~/Library/Containers",
            "Data of sandboxed apps",
            "Settings and saved files of that app are lost"
          ]
        ]
      },
      "howTo": {
        "name": "Uninstall a Mac app with Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Open Applications",
            "text": "Start Disk Mop and choose Applications in the sidebar. Apps are listed largest first, counting the app and its data."
          },
          {
            "name": "Check the details",
            "text": "Press Details to see the app and every folder that would go with it."
          },
          {
            "name": "Move to Trash",
            "text": "Quit the app if it is open, then choose Move to Trash and confirm."
          },
          {
            "name": "Empty the Trash when sure",
            "text": "The space is freed once the Trash is emptied. Until then you can put everything back."
          }
        ]
      },
      "sections": [
        {
          "title": "What Dragging to the Trash Leaves Behind",
          "content": [
            "A Mac app is a single bundle in the Applications folder, but while it runs it writes elsewhere: settings, caches, logs, saved windows and sometimes many gigabytes of downloaded content in your user Library.",
            "Removing the bundle does not remove those folders. Games, video editors and chat apps tend to leave the most."
          ]
        },
        {
          "title": "Uninstalling by Hand",
          "content": [
            "Quit the app and move it to the Trash. In Finder choose Go > Go to Folder, type ~/Library and look inside Application Support, Caches, Preferences, Containers, Logs, Saved Application State and LaunchAgents for entries named after the app or its identifier, such as com.maker.app.",
            "Delete only what you can tie to that app. A folder named after the maker may belong to several of their products."
          ]
        },
        {
          "title": "Using the Applications Page in Disk Mop",
          "content": [
            "Disk Mop for Mac (version 1.1.22 or later, downloaded from diskmop.com) has an Applications page. It shows each app in your Applications folders, how much of its size is data and, when macOS knows it, when you last opened it.",
            "It matches data by the app’s identifier or by a name no other app shares, never touches shared Group Containers, refuses to remove a running app and does not offer Apple’s apps."
          ]
        },
        {
          "title": "What to Check Before You Remove an App",
          "content": [
            "Export anything you want to keep: projects, local databases, game saves that do not sync. Deactivate licenses that are tied to one computer.",
            "Some apps installed for all users need an administrator, and macOS may protect part of an app’s data. In that case the app is removed and the protected data stays."
          ]
        }
      ],
      "faq": [
        {
          "question": "Does dragging an app to the Trash uninstall it?",
          "answer": "It removes the app itself, but most of its settings, caches and data stay in your user Library until you remove them."
        },
        {
          "question": "Can I get an app back after removing it?",
          "answer": "Yes, as long as you have not emptied the Trash. Select the items in the Trash and choose Put Back."
        },
        {
          "question": "Is it safe to delete folders in ~/Library?",
          "answer": "Only those that belong to the app you removed. Deleting them loses that app’s settings and local data."
        },
        {
          "question": "What about apps I already deleted?",
          "answer": "Their folders can still be in the Library. Disk Mop lists such leftovers on its Library & leftovers page."
        }
      ],
      "verdict": [
        "Move the app to the Trash, then deal with its Library folders. Do it by hand for one app, or let the Applications page gather them for you, and empty the Trash only when you are sure."
      ],
      "ctaText": "Download Disk Mop for Mac free"
    },
    "tr": {
      "title": "Mac'te Uygulama Tamamen Nasıl Kaldırılır? (Bıraktığı Verilerle)",
      "metaDescription": "Uygulamayı Çöp Kutusu'na sürüklemek Library'deki verilerini silmez. Mac'te bir uygulamayı elle ya da Disk Mop ile tamamen kaldırmayı ve neyin güvenli olduğunu öğrenin.",
      "subtitle": "Uygulamayı ve Library'de bıraktıklarını, ihtiyacınız olanlara dokunmadan kaldırın",
      "intro": [
        "Kısa cevap: Mac'te bir uygulamayı tamamen kaldırmak için uygulamayı kapatın, Uygulamalar klasöründen Çöp Kutusu'na taşıyın, ardından kullanıcı Library klasöründe oluşturduğu Application Support, Caches ve Preferences gibi klasörleri silip Çöp Kutusu'nu boşaltın.",
        "Uygulamanın kendi kaldırıcısı varsa önce onu kullanın. Bu en çok antivirüs, VPN ve sürücüler için önemlidir; sistem bileşenleri kurarlar ve Çöp Kutusu'na sürüklemek bunları kaldırmaz."
      ],
      "keyTakeaways": [
        "Uygulamayı Çöp Kutusu'na taşımak yalnız uygulama paketini kaldırır; ayarları, önbellekleri ve verileri çoğunlukla ~/Library içinde kalır.",
        "Yalnız o uygulamaya ait olduğu belli klasörleri silin. Paylaşılan Group Containers aynı yapımcının birkaç uygulaması tarafından kullanılabilir.",
        "Mac için Disk Mop kurulu uygulamaları veri boyutlarıyla listeler ve uygulamayı verisiyle birlikte Çöp Kutusu'na taşır; geri koyabilirsiniz."
      ],
      "dataTable": {
        "caption": "Bir Mac uygulaması dosyalarını nerede tutar",
        "columns": [
          "Konum",
          "İçinde ne var",
          "Silerseniz"
        ],
        "rows": [
          [
            "/Applications",
            "Uygulamanın kendisi",
            "Uygulama gider; gerekirse yeniden indirilir"
          ],
          [
            "~/Library/Application Support",
            "Belgeler, veritabanları, indirilen içerik",
            "Uygulama çevrimiçi eşitlemiyorsa kaybolur"
          ],
          [
            "~/Library/Caches",
            "Geçici dosyalar",
            "Gerektiğinde yeniden oluşur"
          ],
          [
            "~/Library/Preferences",
            "Ayarlar",
            "Uygulama varsayılan ayarlarla açılır"
          ],
          [
            "~/Library/Containers",
            "Korumalı alan uygulamalarının verisi",
            "O uygulamanın ayarları ve kayıtları kaybolur"
          ]
        ]
      },
      "howTo": {
        "name": "Disk Mop ile Mac'te uygulama kaldırma",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Uygulamalar'ı açın",
            "text": "Disk Mop'u başlatıp yan menüden Uygulamalar'ı seçin. Uygulamalar, verileriyle birlikte boyuta göre büyükten küçüğe listelenir."
          },
          {
            "name": "Ayrıntıya bakın",
            "text": "Ayrıntı'ya basarak uygulamayı ve onunla birlikte gidecek her klasörü görün."
          },
          {
            "name": "Çöp Kutusu'na taşıyın",
            "text": "Uygulama açıksa kapatın, sonra Çöp Kutusu'na taşı'yı seçip onaylayın."
          },
          {
            "name": "Eminseniz Çöp Kutusu'nu boşaltın",
            "text": "Yer, Çöp Kutusu boşaltılınca açılır. O zamana kadar her şeyi geri koyabilirsiniz."
          }
        ]
      },
      "sections": [
        {
          "title": "Çöp Kutusu'na Sürüklemek Geride Ne Bırakır",
          "content": [
            "Bir Mac uygulaması Uygulamalar klasöründeki tek bir pakettir, ama çalışırken başka yerlere de yazar: ayarlar, önbellekler, günlükler, kayıtlı pencereler ve bazen kullanıcı Library klasöründe gigabaytlarca indirilmiş içerik.",
            "Paketi silmek bu klasörleri silmez. En çok artık genellikle oyunlardan, video düzenleyicilerden ve sohbet uygulamalarından kalır."
          ]
        },
        {
          "title": "Elle Kaldırma",
          "content": [
            "Uygulamayı kapatıp Çöp Kutusu'na taşıyın. Finder'da Git > Klasöre Git ile ~/Library yazın; Application Support, Caches, Preferences, Containers, Logs, Saved Application State ve LaunchAgents içinde uygulamanın adını ya da com.yapimci.uygulama gibi kimliğini taşıyan girdilere bakın.",
            "Yalnız o uygulamayla bağını kurabildiklerinizi silin. Yapımcının adını taşıyan bir klasör birkaç ürününe ait olabilir."
          ]
        },
        {
          "title": "Disk Mop'taki Uygulamalar Sayfası",
          "content": [
            "Mac için Disk Mop'ta (diskmop.com'dan indirilen 1.1.22 ve sonrası) Uygulamalar sayfası vardır. Uygulamalar klasörlerinizdeki her uygulamayı, boyutunun ne kadarının veri olduğunu ve macOS biliyorsa en son ne zaman açtığınızı gösterir.",
            "Veriyi uygulamanın kimliğiyle ya da başka hiçbir uygulamanın paylaşmadığı adıyla eşleştirir, paylaşılan Group Containers'a dokunmaz, açık uygulamayı kaldırmaz ve Apple'ın uygulamalarını listelemez."
          ]
        },
        {
          "title": "Kaldırmadan Önce Neye Bakmalı",
          "content": [
            "Saklamak istediklerinizi dışa aktarın: projeler, yerel veritabanları, eşitlenmeyen oyun kayıtları. Tek bilgisayara bağlı lisansları devre dışı bırakın.",
            "Tüm kullanıcılar için kurulan bazı uygulamalar yönetici ister; macOS bir uygulamanın verisinin bir kısmını koruyabilir. O durumda uygulama kaldırılır, korunan veri kalır."
          ]
        }
      ],
      "faq": [
        {
          "question": "Uygulamayı Çöp Kutusu'na sürüklemek kaldırır mı?",
          "answer": "Uygulamanın kendisini kaldırır, ancak ayarlarının, önbelleklerinin ve verilerinin çoğu siz silene kadar kullanıcı Library klasöründe kalır."
        },
        {
          "question": "Kaldırdığım uygulamayı geri getirebilir miyim?",
          "answer": "Çöp Kutusu'nu boşaltmadıysanız evet. Öğeleri Çöp Kutusu'nda seçip Geri Koy deyin."
        },
        {
          "question": "~/Library içindeki klasörleri silmek güvenli mi?",
          "answer": "Yalnız kaldırdığınız uygulamaya ait olanlar. Silmek o uygulamanın ayarlarını ve yerel verisini yok eder."
        },
        {
          "question": "Daha önce sildiğim uygulamalar ne olacak?",
          "answer": "Klasörleri hâlâ Library'de olabilir. Disk Mop bu artıkları Library ve artıklar sayfasında listeler."
        }
      ],
      "verdict": [
        "Uygulamayı Çöp Kutusu'na taşıyın, sonra Library klasörleriyle ilgilenin. Tek uygulama için elle yapabilir ya da Uygulamalar sayfasının toplamasına izin verebilirsiniz; Çöp Kutusu'nu yalnız emin olunca boşaltın."
      ],
      "ctaText": "Mac için Disk Mop'u ücretsiz indirin"
    },
    "de": {
      "title": "Programme auf dem Mac vollständig deinstallieren (samt Restdaten)",
      "metaDescription": "Wer ein Programm in den Papierkorb zieht, behält dessen Daten in der Library. So deinstallieren Sie Mac-Apps vollständig, von Hand oder mit Disk Mop.",
      "subtitle": "Programm und Library-Daten entfernen, ohne etwas Wichtiges mitzulöschen",
      "intro": [
        "Kurz gesagt: Um ein Mac-Programm vollständig zu entfernen, beenden Sie es, legen Sie es aus dem Programme-Ordner in den Papierkorb, löschen Sie dann die Ordner, die es in Ihrer Library angelegt hat, etwa Application Support, Caches und Preferences, und leeren Sie den Papierkorb.",
        "Bringt das Programm ein eigenes Deinstallationswerkzeug mit, nutzen Sie dieses zuerst. Das gilt besonders für Virenschutz, VPNs und Treiber, deren Systemkomponenten beim Ziehen in den Papierkorb bleiben."
      ],
      "keyTakeaways": [
        "In den Papierkorb gezogen wird nur das Programmpaket; Einstellungen, Caches und Daten bleiben meist in ~/Library.",
        "Löschen Sie nur Ordner, die eindeutig zu diesem Programm gehören. Gemeinsame Group Containers können mehreren Programmen eines Herstellers dienen.",
        "Disk Mop für Mac listet Programme mit der Größe ihrer Daten und legt beides zusammen in den Papierkorb, sodass Sie es zurücklegen können."
      ],
      "dataTable": {
        "caption": "Wo ein Mac-Programm seine Dateien ablegt",
        "columns": [
          "Ort",
          "Inhalt",
          "Wenn Sie es löschen"
        ],
        "rows": [
          [
            "/Applications",
            "Das Programm selbst",
            "Es ist weg und muss bei Bedarf neu geladen werden"
          ],
          [
            "~/Library/Application Support",
            "Dokumente, Datenbanken, geladene Inhalte",
            "Verloren, sofern nicht online synchronisiert"
          ],
          [
            "~/Library/Caches",
            "Temporäre Dateien",
            "Werden bei Bedarf neu erzeugt"
          ],
          [
            "~/Library/Preferences",
            "Einstellungen",
            "Das Programm startet mit Standardwerten"
          ],
          [
            "~/Library/Containers",
            "Daten von Sandbox-Programmen",
            "Einstellungen und Dateien des Programms gehen verloren"
          ]
        ]
      },
      "howTo": {
        "name": "Ein Mac-Programm mit Disk Mop deinstallieren",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Programme öffnen",
            "text": "Starten Sie Disk Mop und wählen Sie Programme in der Seitenleiste. Die Liste ist nach Größe von Programm plus Daten sortiert."
          },
          {
            "name": "Details prüfen",
            "text": "Über Details sehen Sie das Programm und jeden Ordner, der mit entfernt würde."
          },
          {
            "name": "In den Papierkorb legen",
            "text": "Beenden Sie das Programm, wählen Sie In den Papierkorb legen und bestätigen Sie."
          },
          {
            "name": "Papierkorb leeren",
            "text": "Der Speicher wird erst beim Leeren frei. Bis dahin lässt sich alles zurücklegen."
          }
        ]
      },
      "sections": [
        {
          "title": "Was beim Ziehen in den Papierkorb zurückbleibt",
          "content": [
            "Ein Mac-Programm ist ein einziges Paket im Programme-Ordner, schreibt aber anderswo: Einstellungen, Caches, Protokolle, Fensterzustände und manchmal viele Gigabyte geladener Inhalte in Ihrer Library.",
            "Das Entfernen des Pakets lässt diese Ordner stehen. Besonders viel hinterlassen Spiele, Videoschnitt und Chat-Programme."
          ]
        },
        {
          "title": "Von Hand deinstallieren",
          "content": [
            "Beenden Sie das Programm und legen Sie es in den Papierkorb. Wählen Sie im Finder Gehe zu > Gehe zum Ordner, geben Sie ~/Library ein und suchen Sie in Application Support, Caches, Preferences, Containers, Logs, Saved Application State und LaunchAgents nach Einträgen mit dem Namen oder der Kennung, etwa com.hersteller.app.",
            "Löschen Sie nur, was sich diesem Programm zuordnen lässt. Ein Ordner mit dem Herstellernamen kann zu mehreren Produkten gehören."
          ]
        },
        {
          "title": "Die Seite Programme in Disk Mop",
          "content": [
            "Disk Mop für Mac (ab Version 1.1.22 von diskmop.com) hat eine Seite Programme. Sie zeigt jedes Programm in Ihren Programme-Ordnern, den Datenanteil und, falls macOS es weiß, wann Sie es zuletzt geöffnet haben.",
            "Daten werden über die Kennung oder einen Namen zugeordnet, den kein anderes Programm nutzt. Gemeinsame Group Containers bleiben unberührt, laufende Programme werden nicht entfernt und Apple-Programme nicht angeboten."
          ]
        },
        {
          "title": "Vorher prüfen",
          "content": [
            "Exportieren Sie, was Sie behalten wollen: Projekte, lokale Datenbanken, nicht synchronisierte Spielstände. Deaktivieren Sie an den Rechner gebundene Lizenzen.",
            "Manche für alle Benutzer installierte Programme erfordern einen Administrator, und macOS kann Teile der Daten schützen. Dann wird das Programm entfernt und die geschützten Daten bleiben."
          ]
        }
      ],
      "faq": [
        {
          "question": "Reicht es, ein Programm in den Papierkorb zu ziehen?",
          "answer": "Das entfernt das Programm, aber die meisten Einstellungen, Caches und Daten bleiben in Ihrer Library."
        },
        {
          "question": "Kann ich ein entferntes Programm zurückholen?",
          "answer": "Ja, solange der Papierkorb nicht geleert ist. Wählen Sie die Objekte aus und nutzen Sie Zurücklegen."
        },
        {
          "question": "Ist das Löschen in ~/Library sicher?",
          "answer": "Nur bei Ordnern des entfernten Programms. Dabei gehen dessen Einstellungen und lokale Daten verloren."
        },
        {
          "question": "Und bereits gelöschte Programme?",
          "answer": "Deren Ordner können noch in der Library liegen. Disk Mop listet solche Reste auf der Seite für Library und Reste."
        }
      ],
      "verdict": [
        "Legen Sie das Programm in den Papierkorb und kümmern Sie sich dann um die Library-Ordner. Bei einem Programm geht das von Hand, oder die Seite Programme sammelt alles. Leeren Sie den Papierkorb erst, wenn Sie sicher sind."
      ],
      "ctaText": "Disk Mop für Mac kostenlos laden"
    },
    "fr": {
      "title": "Désinstaller complètement une application sur Mac (avec ses données)",
      "metaDescription": "Glisser une app dans la Corbeille laisse ses données dans la Bibliothèque. Désinstallez-la complètement, à la main ou avec Disk Mop, sans supprimer l’essentiel.",
      "subtitle": "Supprimer l’app et ce qu’elle a laissé dans la Bibliothèque, sans toucher au reste",
      "intro": [
        "En bref : pour désinstaller complètement une app Mac, quittez-la, placez-la dans la Corbeille depuis Applications, supprimez les dossiers qu’elle a créés dans votre Bibliothèque (Application Support, Caches, Preferences), puis videz la Corbeille.",
        "Si l’app fournit son propre désinstalleur, utilisez-le d’abord, surtout pour les antivirus, VPN et pilotes, dont les composants système restent sinon en place."
      ],
      "keyTakeaways": [
        "La Corbeille ne retire que l’application ; ses réglages, caches et données restent souvent dans ~/Library.",
        "Ne supprimez que les dossiers clairement liés à cette app. Les Group Containers partagés peuvent servir à plusieurs apps d’un même éditeur.",
        "Disk Mop pour Mac liste les apps avec la taille de leurs données et les place ensemble dans la Corbeille, d’où vous pouvez les remettre."
      ],
      "dataTable": {
        "caption": "Où une application Mac range ses fichiers",
        "columns": [
          "Emplacement",
          "Contenu",
          "Si vous le supprimez"
        ],
        "rows": [
          [
            "/Applications",
            "L’application",
            "Elle disparaît ; à retélécharger au besoin"
          ],
          [
            "~/Library/Application Support",
            "Documents, bases, contenus téléchargés",
            "Perdus s’ils ne sont pas synchronisés"
          ],
          [
            "~/Library/Caches",
            "Fichiers temporaires",
            "Recréés au besoin"
          ],
          [
            "~/Library/Preferences",
            "Réglages",
            "L’app repart avec les réglages par défaut"
          ],
          [
            "~/Library/Containers",
            "Données des apps isolées",
            "Réglages et fichiers de l’app perdus"
          ]
        ]
      },
      "howTo": {
        "name": "Désinstaller une app Mac avec Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Ouvrir Applications",
            "text": "Lancez Disk Mop et choisissez Applications dans la barre latérale. Les apps sont classées par taille, données comprises."
          },
          {
            "name": "Vérifier les détails",
            "text": "Détails montre l’app et chaque dossier qui partirait avec elle."
          },
          {
            "name": "Mettre à la Corbeille",
            "text": "Quittez l’app, choisissez Mettre à la Corbeille et confirmez."
          },
          {
            "name": "Vider la Corbeille",
            "text": "L’espace n’est libéré qu’à ce moment. Avant cela, tout peut être remis en place."
          }
        ]
      },
      "sections": [
        {
          "title": "Ce que la Corbeille laisse derrière",
          "content": [
            "Une app Mac est un seul paquet dans Applications, mais elle écrit ailleurs : réglages, caches, journaux, fenêtres enregistrées et parfois des gigaoctets de contenu dans votre Bibliothèque.",
            "Supprimer le paquet ne supprime pas ces dossiers. Jeux, montage vidéo et messageries laissent souvent le plus."
          ]
        },
        {
          "title": "Désinstaller à la main",
          "content": [
            "Quittez l’app et placez-la dans la Corbeille. Dans le Finder, Aller > Aller au dossier, saisissez ~/Library et cherchez dans Application Support, Caches, Preferences, Containers, Logs, Saved Application State et LaunchAgents les éléments portant son nom ou son identifiant, par exemple com.editeur.app.",
            "Ne supprimez que ce que vous pouvez rattacher à cette app. Un dossier au nom de l’éditeur peut concerner plusieurs produits."
          ]
        },
        {
          "title": "La page Applications de Disk Mop",
          "content": [
            "Disk Mop pour Mac (version 1.1.22 ou ultérieure, téléchargée sur diskmop.com) propose une page Applications. Elle affiche chaque app, la part de données et, quand macOS la connaît, la dernière ouverture.",
            "Les données sont reliées par l’identifiant ou un nom qu’aucune autre app n’utilise. Les Group Containers partagés ne sont jamais touchés, une app ouverte n’est pas retirée et les apps d’Apple ne sont pas proposées."
          ]
        },
        {
          "title": "À vérifier avant de supprimer",
          "content": [
            "Exportez ce que vous voulez garder : projets, bases locales, sauvegardes de jeux non synchronisées. Désactivez les licences liées à l’ordinateur.",
            "Certaines apps installées pour tous les utilisateurs exigent un administrateur, et macOS peut protéger une partie des données. L’app est alors retirée et ces données restent."
          ]
        }
      ],
      "faq": [
        {
          "question": "Glisser une app dans la Corbeille la désinstalle-t-il ?",
          "answer": "Cela retire l’application, mais la plupart de ses réglages, caches et données restent dans votre Bibliothèque."
        },
        {
          "question": "Puis-je récupérer une app supprimée ?",
          "answer": "Oui tant que la Corbeille n’est pas vidée. Sélectionnez les éléments puis Remettre."
        },
        {
          "question": "Est-il sûr de supprimer des dossiers dans ~/Library ?",
          "answer": "Seulement ceux de l’app retirée. Ses réglages et données locales seront perdus."
        },
        {
          "question": "Et les apps déjà supprimées ?",
          "answer": "Leurs dossiers peuvent rester. Disk Mop les liste sur sa page Bibliothèque et restes."
        }
      ],
      "verdict": [
        "Placez l’app dans la Corbeille, puis occupez-vous de ses dossiers de Bibliothèque, à la main ou via la page Applications. Ne videz la Corbeille que lorsque vous êtes sûr."
      ],
      "ctaText": "Télécharger Disk Mop pour Mac gratuitement"
    },
    "es": {
      "title": "Cómo desinstalar apps en Mac por completo (con sus datos)",
      "metaDescription": "Arrastrar una app a la Papelera deja sus datos en la Biblioteca. Aprende a desinstalarla por completo, a mano o con Disk Mop, sin borrar lo que necesitas.",
      "subtitle": "Quita la app y lo que guardó en tu Biblioteca sin borrar nada importante",
      "intro": [
        "En resumen: para desinstalar del todo una app de Mac, ciérrala, llévala de Aplicaciones a la Papelera, elimina las carpetas que creó en tu Biblioteca (Application Support, Caches, Preferences) y vacía la Papelera.",
        "Si la app trae su propio desinstalador, úsalo primero, sobre todo en antivirus, VPN y controladores, cuyos componentes del sistema no se van al arrastrarlos a la Papelera."
      ],
      "keyTakeaways": [
        "La Papelera solo quita la aplicación; sus ajustes, cachés y datos suelen quedarse en ~/Library.",
        "Borra solo carpetas que sean claramente de esa app. Los Group Containers compartidos pueden usarlos varias apps del mismo fabricante.",
        "Disk Mop para Mac lista las apps con el tamaño de sus datos y mueve ambos a la Papelera, desde donde puedes recuperarlos."
      ],
      "dataTable": {
        "caption": "Dónde guarda sus archivos una app de Mac",
        "columns": [
          "Ubicación",
          "Qué contiene",
          "Si lo borras"
        ],
        "rows": [
          [
            "/Applications",
            "La propia app",
            "Desaparece; se vuelve a descargar si hace falta"
          ],
          [
            "~/Library/Application Support",
            "Documentos, bases de datos, descargas",
            "Se pierden si no se sincronizan"
          ],
          [
            "~/Library/Caches",
            "Archivos temporales",
            "Se crean de nuevo"
          ],
          [
            "~/Library/Preferences",
            "Ajustes",
            "La app arranca con los valores por defecto"
          ],
          [
            "~/Library/Containers",
            "Datos de apps aisladas",
            "Se pierden ajustes y archivos de la app"
          ]
        ]
      },
      "howTo": {
        "name": "Desinstalar una app de Mac con Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Abre Aplicaciones",
            "text": "Inicia Disk Mop y elige Aplicaciones en la barra lateral. Las apps aparecen de mayor a menor, contando sus datos."
          },
          {
            "name": "Revisa los detalles",
            "text": "Detalles muestra la app y cada carpeta que se iría con ella."
          },
          {
            "name": "Mover a la Papelera",
            "text": "Cierra la app, elige Mover a la Papelera y confirma."
          },
          {
            "name": "Vacía la Papelera",
            "text": "El espacio se libera al vaciarla. Hasta entonces puedes devolver todo a su sitio."
          }
        ]
      },
      "sections": [
        {
          "title": "Lo que deja arrastrar a la Papelera",
          "content": [
            "Una app de Mac es un solo paquete en Aplicaciones, pero escribe en otros sitios: ajustes, cachés, registros, ventanas guardadas y a veces muchos gigabytes descargados en tu Biblioteca.",
            "Quitar el paquete no quita esas carpetas. Juegos, editores de vídeo y apps de chat suelen dejar más."
          ]
        },
        {
          "title": "Desinstalar a mano",
          "content": [
            "Cierra la app y muévela a la Papelera. En el Finder elige Ir > Ir a la carpeta, escribe ~/Library y busca en Application Support, Caches, Preferences, Containers, Logs, Saved Application State y LaunchAgents elementos con su nombre o identificador, como com.fabricante.app.",
            "Borra solo lo que puedas relacionar con esa app. Una carpeta con el nombre del fabricante puede ser de varios productos."
          ]
        },
        {
          "title": "La página Aplicaciones de Disk Mop",
          "content": [
            "Disk Mop para Mac (versión 1.1.22 o posterior, descargada de diskmop.com) tiene una página Aplicaciones. Muestra cada app, cuánto de su tamaño son datos y, si macOS lo sabe, cuándo la abriste por última vez.",
            "Relaciona los datos por el identificador o por un nombre que ninguna otra app comparte, no toca los Group Containers compartidos, no quita una app abierta y no ofrece las apps de Apple."
          ]
        },
        {
          "title": "Qué revisar antes",
          "content": [
            "Exporta lo que quieras conservar: proyectos, bases de datos locales, partidas sin sincronizar. Desactiva licencias ligadas al equipo.",
            "Algunas apps instaladas para todos los usuarios piden administrador, y macOS puede proteger parte de los datos. En ese caso se quita la app y esos datos permanecen."
          ]
        }
      ],
      "faq": [
        {
          "question": "¿Arrastrar una app a la Papelera la desinstala?",
          "answer": "Quita la aplicación, pero casi todos sus ajustes, cachés y datos siguen en tu Biblioteca."
        },
        {
          "question": "¿Puedo recuperar una app quitada?",
          "answer": "Sí, mientras no vacíes la Papelera. Selecciona los elementos y elige Sacar de la Papelera."
        },
        {
          "question": "¿Es seguro borrar carpetas de ~/Library?",
          "answer": "Solo las de la app que quitaste. Perderás sus ajustes y datos locales."
        },
        {
          "question": "¿Y las apps que ya borré?",
          "answer": "Sus carpetas pueden seguir ahí. Disk Mop las lista en su página de Biblioteca y restos."
        }
      ],
      "verdict": [
        "Lleva la app a la Papelera y ocúpate de sus carpetas de la Biblioteca, a mano o con la página Aplicaciones. Vacía la Papelera solo cuando estés seguro."
      ],
      "ctaText": "Descarga Disk Mop para Mac gratis"
    },
    "it": {
      "title": "Come disinstallare del tutto un’app su Mac (con i suoi dati)",
      "metaDescription": "Trascinare un’app nel Cestino lascia i dati nella Libreria. Scopri come disinstallarla del tutto, a mano o con Disk Mop, senza cancellare ciò che serve.",
      "subtitle": "Rimuovi l’app e ciò che ha lasciato nella Libreria senza toccare il resto",
      "intro": [
        "In breve: per disinstallare del tutto un’app Mac, chiudila, spostala da Applicazioni al Cestino, elimina le cartelle che ha creato nella tua Libreria (Application Support, Caches, Preferences) e svuota il Cestino.",
        "Se l’app ha un proprio programma di disinstallazione, usa prima quello, soprattutto per antivirus, VPN e driver, i cui componenti di sistema restano altrimenti installati."
      ],
      "keyTakeaways": [
        "Il Cestino rimuove solo l’applicazione; impostazioni, cache e dati restano spesso in ~/Library.",
        "Elimina solo cartelle chiaramente di quell’app. I Group Containers condivisi possono servire a più app dello stesso produttore.",
        "Disk Mop per Mac elenca le app con la dimensione dei dati e li sposta insieme nel Cestino, da cui puoi recuperarli."
      ],
      "dataTable": {
        "caption": "Dove un’app Mac conserva i file",
        "columns": [
          "Posizione",
          "Contenuto",
          "Se lo elimini"
        ],
        "rows": [
          [
            "/Applications",
            "L’app stessa",
            "Sparisce; si riscarica se serve"
          ],
          [
            "~/Library/Application Support",
            "Documenti, database, contenuti scaricati",
            "Persi se non sincronizzati"
          ],
          [
            "~/Library/Caches",
            "File temporanei",
            "Ricreati all’occorrenza"
          ],
          [
            "~/Library/Preferences",
            "Impostazioni",
            "L’app riparte con i valori predefiniti"
          ],
          [
            "~/Library/Containers",
            "Dati delle app in sandbox",
            "Impostazioni e file dell’app persi"
          ]
        ]
      },
      "howTo": {
        "name": "Disinstallare un’app Mac con Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Apri Applicazioni",
            "text": "Avvia Disk Mop e scegli Applicazioni nella barra laterale. Le app sono ordinate per dimensione, dati compresi."
          },
          {
            "name": "Controlla i dettagli",
            "text": "Dettagli mostra l’app e ogni cartella che verrebbe rimossa."
          },
          {
            "name": "Sposta nel Cestino",
            "text": "Chiudi l’app, scegli Sposta nel Cestino e conferma."
          },
          {
            "name": "Svuota il Cestino",
            "text": "Lo spazio si libera solo allora. Prima puoi rimettere tutto a posto."
          }
        ]
      },
      "sections": [
        {
          "title": "Cosa resta dopo il Cestino",
          "content": [
            "Un’app Mac è un unico pacchetto in Applicazioni, ma scrive altrove: impostazioni, cache, registri, finestre salvate e talvolta molti gigabyte scaricati nella tua Libreria.",
            "Rimuovere il pacchetto non rimuove quelle cartelle. Giochi, montaggio video e chat ne lasciano di più."
          ]
        },
        {
          "title": "Disinstallare a mano",
          "content": [
            "Chiudi l’app e spostala nel Cestino. Nel Finder scegli Vai > Vai alla cartella, digita ~/Library e cerca in Application Support, Caches, Preferences, Containers, Logs, Saved Application State e LaunchAgents le voci con il suo nome o identificativo, come com.produttore.app.",
            "Elimina solo ciò che riconduci a quell’app. Una cartella col nome del produttore può riguardare più prodotti."
          ]
        },
        {
          "title": "La pagina Applicazioni di Disk Mop",
          "content": [
            "Disk Mop per Mac (versione 1.1.22 o successiva, scaricata da diskmop.com) ha una pagina Applicazioni. Mostra ogni app, quanta parte è dati e, se macOS lo sa, l’ultima apertura.",
            "Collega i dati tramite l’identificativo o un nome non condiviso con altre app, non tocca i Group Containers condivisi, non rimuove un’app aperta e non propone le app Apple."
          ]
        },
        {
          "title": "Cosa controllare prima",
          "content": [
            "Esporta ciò che vuoi conservare: progetti, database locali, salvataggi non sincronizzati. Disattiva le licenze legate al computer.",
            "Alcune app installate per tutti gli utenti richiedono un amministratore e macOS può proteggere parte dei dati. L’app viene rimossa e quei dati restano."
          ]
        }
      ],
      "faq": [
        {
          "question": "Trascinare un’app nel Cestino la disinstalla?",
          "answer": "Rimuove l’applicazione, ma gran parte di impostazioni, cache e dati resta nella Libreria."
        },
        {
          "question": "Posso recuperare un’app rimossa?",
          "answer": "Sì, finché non svuoti il Cestino. Seleziona gli elementi e scegli Rimetti a posto."
        },
        {
          "question": "È sicuro eliminare cartelle in ~/Library?",
          "answer": "Solo quelle dell’app rimossa. Perderai impostazioni e dati locali."
        },
        {
          "question": "E le app già eliminate?",
          "answer": "Le loro cartelle possono esserci ancora. Disk Mop le elenca nella pagina Libreria e residui."
        }
      ],
      "verdict": [
        "Sposta l’app nel Cestino, poi occupati delle cartelle della Libreria, a mano o con la pagina Applicazioni. Svuota il Cestino solo quando sei sicuro."
      ],
      "ctaText": "Scarica gratis Disk Mop per Mac"
    },
    "pt": {
      "title": "Como desinstalar apps no Mac por completo (com os dados)",
      "metaDescription": "Arrastar um app para o Lixo deixa os dados na Biblioteca. Veja como desinstalar por completo, à mão ou com o Disk Mop, sem apagar o que você precisa.",
      "subtitle": "Remova o app e o que ele deixou na Biblioteca sem apagar o que importa",
      "intro": [
        "Resumindo: para desinstalar um app do Mac por completo, encerre-o, mova-o de Aplicativos para o Lixo, apague as pastas que ele criou na sua Biblioteca (Application Support, Caches, Preferences) e esvazie o Lixo.",
        "Se o app tiver desinstalador próprio, use-o primeiro, principalmente em antivírus, VPNs e drivers, cujos componentes de sistema não saem ao arrastar para o Lixo."
      ],
      "keyTakeaways": [
        "O Lixo remove só o aplicativo; ajustes, caches e dados costumam ficar em ~/Library.",
        "Apague apenas pastas claramente daquele app. Group Containers compartilhados podem servir a vários apps do mesmo fabricante.",
        "O Disk Mop para Mac lista os apps com o tamanho dos dados e move ambos para o Lixo, de onde você pode recuperá-los."
      ],
      "dataTable": {
        "caption": "Onde um app do Mac guarda seus arquivos",
        "columns": [
          "Local",
          "O que há",
          "Se você apagar"
        ],
        "rows": [
          [
            "/Applications",
            "O próprio app",
            "Some; baixe de novo se precisar"
          ],
          [
            "~/Library/Application Support",
            "Documentos, bancos de dados, downloads",
            "Perdidos se não forem sincronizados"
          ],
          [
            "~/Library/Caches",
            "Arquivos temporários",
            "Recriados quando preciso"
          ],
          [
            "~/Library/Preferences",
            "Ajustes",
            "O app abre com os padrões"
          ],
          [
            "~/Library/Containers",
            "Dados de apps isolados",
            "Ajustes e arquivos do app se perdem"
          ]
        ]
      },
      "howTo": {
        "name": "Desinstalar um app do Mac com o Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Abra Aplicativos",
            "text": "Inicie o Disk Mop e escolha Aplicativos na barra lateral. Os apps aparecem do maior para o menor, contando os dados."
          },
          {
            "name": "Veja os detalhes",
            "text": "Detalhes mostra o app e cada pasta que iria junto."
          },
          {
            "name": "Mova para o Lixo",
            "text": "Encerre o app, escolha Mover para a Lixeira e confirme."
          },
          {
            "name": "Esvazie o Lixo",
            "text": "O espaço só é liberado então. Até lá, dá para devolver tudo."
          }
        ]
      },
      "sections": [
        {
          "title": "O que sobra ao arrastar para o Lixo",
          "content": [
            "Um app do Mac é um único pacote em Aplicativos, mas grava em outros lugares: ajustes, caches, registros, janelas salvas e às vezes muitos gigabytes baixados na sua Biblioteca.",
            "Remover o pacote não remove essas pastas. Jogos, editores de vídeo e apps de conversa costumam deixar mais."
          ]
        },
        {
          "title": "Desinstalar à mão",
          "content": [
            "Encerre o app e mova-o para o Lixo. No Finder, escolha Ir > Ir para a Pasta, digite ~/Library e procure em Application Support, Caches, Preferences, Containers, Logs, Saved Application State e LaunchAgents itens com o nome ou identificador dele, como com.fabricante.app.",
            "Apague só o que puder ligar àquele app. Uma pasta com o nome do fabricante pode ser de vários produtos."
          ]
        },
        {
          "title": "A página Aplicativos do Disk Mop",
          "content": [
            "O Disk Mop para Mac (versão 1.1.22 ou posterior, baixada em diskmop.com) tem a página Aplicativos. Ela mostra cada app, quanto do tamanho são dados e, quando o macOS sabe, a última abertura.",
            "Liga os dados pelo identificador ou por um nome que nenhum outro app usa, não toca nos Group Containers compartilhados, não remove app aberto e não oferece apps da Apple."
          ]
        },
        {
          "title": "O que conferir antes",
          "content": [
            "Exporte o que quiser manter: projetos, bancos locais, saves não sincronizados. Desative licenças presas ao computador.",
            "Alguns apps instalados para todos os usuários exigem administrador, e o macOS pode proteger parte dos dados. O app é removido e esses dados ficam."
          ]
        }
      ],
      "faq": [
        {
          "question": "Arrastar para o Lixo desinstala o app?",
          "answer": "Remove o aplicativo, mas a maior parte dos ajustes, caches e dados fica na Biblioteca."
        },
        {
          "question": "Posso recuperar um app removido?",
          "answer": "Sim, enquanto o Lixo não for esvaziado. Selecione os itens e use Colocar de Volta."
        },
        {
          "question": "É seguro apagar pastas em ~/Library?",
          "answer": "Só as do app removido. Os ajustes e dados locais serão perdidos."
        },
        {
          "question": "E os apps que já apaguei?",
          "answer": "As pastas podem continuar lá. O Disk Mop as lista na página Biblioteca e restos."
        }
      ],
      "verdict": [
        "Mova o app para o Lixo e cuide das pastas da Biblioteca, à mão ou pela página Aplicativos. Esvazie o Lixo só quando tiver certeza."
      ],
      "ctaText": "Baixe o Disk Mop para Mac grátis"
    },
    "ja": {
      "title": "Macでアプリを完全にアンインストールする方法（残るデータも削除）",
      "metaDescription": "アプリをゴミ箱に入れてもライブラリのデータは残ります。手動またはDisk Mopで、必要なものを消さずにMacアプリを完全に削除する方法を解説します。",
      "subtitle": "アプリとライブラリに残るデータを、必要なものは残して削除する",
      "intro": [
        "結論：Macのアプリを完全に削除するには、アプリを終了し、アプリケーションフォルダからゴミ箱へ移し、ユーザのライブラリに作られたApplication Support、Caches、Preferencesなどのフォルダを削除して、ゴミ箱を空にします。",
        "専用のアンインストーラがある場合は先にそれを使ってください。特にウイルス対策、VPN、ドライバはシステム部品を入れるため、ゴミ箱に入れるだけでは残ります。"
      ],
      "keyTakeaways": [
        "ゴミ箱に入れて消えるのはアプリ本体だけで、設定・キャッシュ・データは~/Libraryに残ることが多いです。",
        "そのアプリのものと明らかに分かるフォルダだけを削除します。共有のGroup Containersは同じ開発元の複数アプリが使うことがあります。",
        "Mac版Disk Mopはアプリをデータ容量とともに一覧表示し、まとめてゴミ箱に移すので、戻すこともできます。"
      ],
      "dataTable": {
        "caption": "Macアプリがファイルを置く場所",
        "columns": [
          "場所",
          "中身",
          "削除すると"
        ],
        "rows": [
          [
            "/Applications",
            "アプリ本体",
            "必要なら再ダウンロードします"
          ],
          [
            "~/Library/Application Support",
            "書類、データベース、追加コンテンツ",
            "オンライン同期がなければ失われます"
          ],
          [
            "~/Library/Caches",
            "一時ファイル",
            "必要に応じて再作成されます"
          ],
          [
            "~/Library/Preferences",
            "設定",
            "初期設定で起動します"
          ],
          [
            "~/Library/Containers",
            "サンドボックスアプリのデータ",
            "そのアプリの設定とファイルが失われます"
          ]
        ]
      },
      "howTo": {
        "name": "Disk MopでMacのアプリを削除する",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "「アプリ」を開く",
            "text": "Disk Mopを起動し、サイドバーで「アプリ」を選びます。データを含むサイズの大きい順に並びます。"
          },
          {
            "name": "詳細を確認する",
            "text": "「詳細」を押すと、アプリと一緒に移動するフォルダがすべて表示されます。"
          },
          {
            "name": "ゴミ箱に入れる",
            "text": "アプリを終了し、「ゴミ箱に入れる」を選んで確認します。"
          },
          {
            "name": "ゴミ箱を空にする",
            "text": "空にすると容量が空きます。それまでは元に戻せます。"
          }
        ]
      },
      "sections": [
        {
          "title": "ゴミ箱に入れても残るもの",
          "content": [
            "Macのアプリはアプリケーションフォルダ内の1つのパッケージですが、実行中には設定、キャッシュ、ログ、ウインドウの状態、ときには数ギガバイトのコンテンツをライブラリに書き込みます。",
            "本体を消してもこれらは残ります。ゲーム、動画編集、チャットアプリは特に多く残します。"
          ]
        },
        {
          "title": "手動でアンインストールする",
          "content": [
            "アプリを終了してゴミ箱に入れます。Finderで「移動」>「フォルダへ移動」を選び、~/Libraryと入力して、Application Support、Caches、Preferences、Containers、Logs、Saved Application State、LaunchAgentsの中から、アプリ名や識別子（com.maker.appなど）の項目を探します。",
            "そのアプリと結びつけられるものだけを削除してください。開発元名のフォルダは複数の製品で使われている場合があります。"
          ]
        },
        {
          "title": "Disk Mopの「アプリ」ページ",
          "content": [
            "Mac版Disk Mop（diskmop.comからダウンロードした1.1.22以降）には「アプリ」ページがあります。各アプリ、データが占める容量、macOSが把握していれば最後に開いた時期を表示します。",
            "データは識別子、または他のアプリと重ならない名前で対応付けます。共有のGroup Containersには触れず、実行中のアプリは削除せず、Appleのアプリは対象外です。"
          ]
        },
        {
          "title": "削除する前の確認",
          "content": [
            "残したいもの（プロジェクト、ローカルのデータベース、同期されないゲームのセーブ）は書き出しておき、この端末に紐づくライセンスは解除します。",
            "全ユーザ向けにインストールされた一部のアプリには管理者権限が必要です。macOSがデータの一部を保護している場合、アプリは削除され、そのデータは残ります。"
          ]
        }
      ],
      "faq": [
        {
          "question": "ゴミ箱に入れればアンインストールできますか？",
          "answer": "アプリ本体は消えますが、設定・キャッシュ・データの多くはライブラリに残ります。"
        },
        {
          "question": "削除したアプリは戻せますか？",
          "answer": "ゴミ箱を空にしていなければ戻せます。項目を選んで「戻す」を実行します。"
        },
        {
          "question": "~/Library内のフォルダを削除しても安全ですか？",
          "answer": "削除したアプリのものに限ります。その設定とローカルデータは失われます。"
        },
        {
          "question": "すでに削除したアプリは？",
          "answer": "フォルダが残っている場合があります。Disk Mopはライブラリと残骸のページに一覧表示します。"
        }
      ],
      "verdict": [
        "アプリをゴミ箱に入れたら、ライブラリのフォルダも処理しましょう。手動でも「アプリ」ページでもかまいません。ゴミ箱は確認してから空にしてください。"
      ],
      "ctaText": "Mac版Disk Mopを無料でダウンロード"
    },
    "ar": {
      "title": "كيفية إلغاء تثبيت التطبيقات على Mac بالكامل (مع بياناتها المتبقية)",
      "metaDescription": "سحب التطبيق إلى سلة المهملات يُبقي بياناته في المكتبة. تعرّف على طريقة إزالته بالكامل يدويًا أو باستخدام Disk Mop دون حذف ما لا تزال تحتاج إليه، وما الذي يمكن حذفه بأمان.",
      "subtitle": "أزل التطبيق وما تركه في المكتبة دون المساس بما تحتاج إليه",
      "intro": [
        "باختصار: لإلغاء تثبيت تطبيق على Mac بالكامل، أغلقه ثم انقله من مجلد التطبيقات إلى سلة المهملات، واحذف المجلدات التي أنشأها في مكتبتك مثل Application Support وCaches وPreferences، ثم أفرغ السلة.",
        "إذا كان للتطبيق أداة إزالة خاصة فاستخدمها أولًا، خصوصًا مضادات الفيروسات وشبكات VPN وبرامج التشغيل التي تثبّت مكونات في النظام."
      ],
      "keyTakeaways": [
        "النقل إلى سلة المهملات يزيل التطبيق فقط، وغالبًا تبقى الإعدادات والذاكرة المؤقتة والبيانات في ~/Library.",
        "احذف فقط المجلدات التي تخص ذلك التطبيق بوضوح. قد تستخدم عدة تطبيقات من المطوّر نفسه مجلدات Group Containers المشتركة.",
        "يعرض Disk Mop لنظام Mac التطبيقات مع حجم بياناتها وينقلهما معًا إلى سلة المهملات حيث يمكنك استعادتهما."
      ],
      "dataTable": {
        "caption": "أين يحفظ تطبيق Mac ملفاته",
        "columns": [
          "الموقع",
          "ما فيه",
          "عند حذفه"
        ],
        "rows": [
          [
            "/Applications",
            "التطبيق نفسه",
            "يختفي ويمكن تنزيله من جديد"
          ],
          [
            "~/Library/Application Support",
            "المستندات وقواعد البيانات والمحتوى المنزّل",
            "تضيع إن لم تكن متزامنة"
          ],
          [
            "~/Library/Caches",
            "ملفات مؤقتة",
            "تُنشأ من جديد عند الحاجة"
          ],
          [
            "~/Library/Preferences",
            "الإعدادات",
            "يبدأ التطبيق بالإعدادات الافتراضية"
          ],
          [
            "~/Library/Containers",
            "بيانات التطبيقات المعزولة",
            "تضيع إعدادات التطبيق وملفاته"
          ]
        ]
      },
      "howTo": {
        "name": "إلغاء تثبيت تطبيق على Mac باستخدام Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "افتح التطبيقات",
            "text": "شغّل Disk Mop واختر التطبيقات من الشريط الجانبي. تُرتّب القائمة من الأكبر حجمًا مع البيانات."
          },
          {
            "name": "راجع التفاصيل",
            "text": "اضغط التفاصيل لرؤية التطبيق وكل مجلد سيُنقل معه."
          },
          {
            "name": "انقل إلى سلة المهملات",
            "text": "أغلق التطبيق ثم اختر نقل إلى سلة المهملات وأكّد."
          },
          {
            "name": "أفرغ سلة المهملات",
            "text": "لا تتحرر المساحة إلا بعد الإفراغ، وقبل ذلك يمكنك إعادة كل شيء."
          }
        ]
      },
      "sections": [
        {
          "title": "ما يبقى بعد السحب إلى السلة",
          "content": [
            "تطبيق Mac حزمة واحدة في مجلد التطبيقات، لكنه يكتب في أماكن أخرى: الإعدادات والذاكرة المؤقتة والسجلات وحالة النوافذ وأحيانًا عدة غيغابايت من المحتوى في مكتبتك.",
            "حذف الحزمة لا يحذف هذه المجلدات، وتترك الألعاب ومحررات الفيديو وتطبيقات المحادثة الكثير عادة."
          ]
        },
        {
          "title": "الإزالة اليدوية",
          "content": [
            "أغلق التطبيق وانقله إلى السلة. في Finder اختر Go ثم Go to Folder واكتب ~/Library، وابحث في Application Support وCaches وPreferences وContainers وLogs وSaved Application State وLaunchAgents عن عناصر تحمل اسم التطبيق أو معرّفه مثل com.maker.app.",
            "احذف فقط ما تستطيع ربطه بذلك التطبيق، فالمجلد الذي يحمل اسم المطوّر قد يخص عدة منتجات."
          ]
        },
        {
          "title": "صفحة التطبيقات في Disk Mop",
          "content": [
            "يتضمن Disk Mop لنظام Mac (الإصدار 1.1.22 أو أحدث من diskmop.com) صفحة التطبيقات، وتعرض كل تطبيق وحجم بياناته ووقت آخر فتح له إذا كان macOS يعرفه.",
            "تُربط البيانات بمعرّف التطبيق أو باسم لا يشاركه تطبيق آخر، ولا تُمس مجلدات Group Containers المشتركة، ولا يُزال تطبيق قيد التشغيل، ولا تُعرض تطبيقات Apple."
          ]
        },
        {
          "title": "ما يجب فحصه قبل الإزالة",
          "content": [
            "صدّر ما تريد الاحتفاظ به: المشاريع وقواعد البيانات المحلية وملفات حفظ الألعاب غير المتزامنة، وألغِ التراخيص المرتبطة بالجهاز.",
            "بعض التطبيقات المثبتة لجميع المستخدمين تحتاج إلى مسؤول، وقد يحمي macOS جزءًا من البيانات، فيُزال التطبيق وتبقى البيانات المحمية."
          ]
        }
      ],
      "faq": [
        {
          "question": "هل سحب التطبيق إلى السلة يلغي تثبيته؟",
          "answer": "يزيل التطبيق نفسه، لكن معظم الإعدادات والذاكرة المؤقتة والبيانات تبقى في المكتبة."
        },
        {
          "question": "هل يمكن استعادة تطبيق أزلته؟",
          "answer": "نعم ما دمت لم تفرغ السلة. حدّد العناصر واختر Put Back."
        },
        {
          "question": "هل حذف مجلدات ~/Library آمن؟",
          "answer": "فقط مجلدات التطبيق الذي أزلته، وستفقد إعداداته وبياناته المحلية."
        },
        {
          "question": "وماذا عن التطبيقات المحذوفة سابقًا؟",
          "answer": "قد تبقى مجلداتها، ويعرضها Disk Mop في صفحة المكتبة والبقايا."
        }
      ],
      "verdict": [
        "انقل التطبيق إلى سلة المهملات ثم تعامل مع مجلداته في المكتبة يدويًا أو عبر صفحة التطبيقات، ولا تفرغ السلة إلا عندما تتأكد."
      ],
      "ctaText": "نزّل Disk Mop لنظام Mac مجانًا"
    },
    "he": {
      "title": "איך מסירים אפליקציה ב-Mac לגמרי (כולל הנתונים שנשארים)",
      "metaDescription": "גרירת אפליקציה לפח משאירה את הנתונים שלה בספרייה. כך מסירים אותה לגמרי, ידנית או עם Disk Mop, בלי למחוק את מה שעדיין נחוץ לכם.",
      "subtitle": "הסירו את האפליקציה ואת מה שהשאירה בספרייה, בלי לגעת בשאר",
      "intro": [
        "בקצרה: כדי להסיר אפליקציה מ-Mac לגמרי, סגרו אותה, העבירו אותה מתיקיית היישומים לפח, מחקו את התיקיות שיצרה בספרייה שלכם (Application Support, ‏Caches, ‏Preferences) ורוקנו את הפח.",
        "אם לאפליקציה יש מסיר משלה, השתמשו בו קודם, במיוחד באנטי־וירוס, ב-VPN ובמנהלי התקנים שמתקינים רכיבי מערכת."
      ],
      "keyTakeaways": [
        "העברה לפח מסירה רק את האפליקציה; הגדרות, מטמון ונתונים נשארים לרוב ב-~/Library.",
        "מחקו רק תיקיות ששייכות בבירור לאפליקציה. Group Containers משותפים עשויים לשרת כמה אפליקציות של אותו מפתח.",
        "Disk Mop ל-Mac מציג אפליקציות עם גודל הנתונים שלהן ומעביר הכול יחד לפח, משם אפשר להחזיר."
      ],
      "dataTable": {
        "caption": "היכן אפליקציית Mac שומרת קבצים",
        "columns": [
          "מיקום",
          "מה יש שם",
          "אם מוחקים"
        ],
        "rows": [
          [
            "/Applications",
            "האפליקציה עצמה",
            "נעלמת; אפשר להוריד שוב"
          ],
          [
            "~/Library/Application Support",
            "מסמכים, מסדי נתונים, תוכן שהורד",
            "אובדים אם אינם מסונכרנים"
          ],
          [
            "~/Library/Caches",
            "קבצים זמניים",
            "נוצרים מחדש בעת הצורך"
          ],
          [
            "~/Library/Preferences",
            "הגדרות",
            "האפליקציה עולה עם ברירות מחדל"
          ],
          [
            "~/Library/Containers",
            "נתוני אפליקציות מבודדות",
            "ההגדרות והקבצים של האפליקציה אובדים"
          ]
        ]
      },
      "howTo": {
        "name": "הסרת אפליקציה ב-Mac עם Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "פתחו את יישומים",
            "text": "הפעילו את Disk Mop ובחרו יישומים בסרגל הצד. הרשימה מסודרת לפי גודל כולל נתונים."
          },
          {
            "name": "בדקו את הפרטים",
            "text": "פרטים מציג את האפליקציה וכל תיקייה שתעבור איתה."
          },
          {
            "name": "העברה לפח",
            "text": "סגרו את האפליקציה, בחרו העברה לפח האשפה ואשרו."
          },
          {
            "name": "רוקנו את הפח",
            "text": "המקום מתפנה רק לאחר הריקון. עד אז אפשר להחזיר הכול."
          }
        ]
      },
      "sections": [
        {
          "title": "מה נשאר אחרי גרירה לפח",
          "content": [
            "אפליקציית Mac היא חבילה אחת בתיקיית היישומים, אבל בזמן הפעולה היא כותבת גם במקומות אחרים: הגדרות, מטמון, יומנים, מצב חלונות ולפעמים ג׳יגה־בייטים של תוכן בספרייה.",
            "מחיקת החבילה לא מוחקת את התיקיות האלה. משחקים, עורכי וידאו ואפליקציות צ׳אט משאירים הכי הרבה."
          ]
        },
        {
          "title": "הסרה ידנית",
          "content": [
            "סגרו את האפליקציה והעבירו לפח. ב-Finder בחרו Go ואז Go to Folder, הקלידו ~/Library וחפשו ב-Application Support, ‏Caches, ‏Preferences, ‏Containers, ‏Logs, ‏Saved Application State ו-LaunchAgents פריטים בשם האפליקציה או במזהה שלה, כמו com.maker.app.",
            "מחקו רק מה שאפשר לקשור לאותה אפליקציה. תיקייה בשם המפתח עשויה להשתייך לכמה מוצרים."
          ]
        },
        {
          "title": "עמוד היישומים ב-Disk Mop",
          "content": [
            "ב-Disk Mop ל-Mac (גרסה 1.1.22 ומעלה מ-diskmop.com) יש עמוד יישומים. הוא מציג כל אפליקציה, כמה מגודלה הוא נתונים, ואם macOS יודע, מתי נפתחה לאחרונה.",
            "הנתונים משויכים לפי המזהה או שם שאף אפליקציה אחרת לא משתמשת בו, Group Containers משותפים אינם נפגעים, אפליקציה פתוחה לא מוסרת ואפליקציות של Apple אינן מוצעות."
          ]
        },
        {
          "title": "מה לבדוק לפני ההסרה",
          "content": [
            "ייצאו את מה שתרצו לשמור: פרויקטים, מסדי נתונים מקומיים, שמירות משחק שאינן מסונכרנות. בטלו רישיונות הקשורים למחשב.",
            "חלק מהאפליקציות שהותקנו לכל המשתמשים דורשות מנהל, ו-macOS עשוי להגן על חלק מהנתונים. אז האפליקציה מוסרת והנתונים המוגנים נשארים."
          ]
        }
      ],
      "faq": [
        {
          "question": "האם גרירה לפח מסירה את האפליקציה?",
          "answer": "האפליקציה נמחקת, אבל רוב ההגדרות, המטמון והנתונים נשארים בספרייה."
        },
        {
          "question": "אפשר לשחזר אפליקציה שהוסרה?",
          "answer": "כן, כל עוד הפח לא רוקן. בחרו את הפריטים ואז Put Back."
        },
        {
          "question": "בטוח למחוק תיקיות ב-~/Library?",
          "answer": "רק של האפליקציה שהוסרה. ההגדרות והנתונים המקומיים שלה יאבדו."
        },
        {
          "question": "ומה עם אפליקציות שכבר מחקתי?",
          "answer": "התיקיות שלהן עשויות להישאר. Disk Mop מציג אותן בעמוד הספרייה והשאריות."
        }
      ],
      "verdict": [
        "העבירו את האפליקציה לפח וטפלו בתיקיות הספרייה, ידנית או דרך עמוד היישומים. רוקנו את הפח רק כשאתם בטוחים."
      ],
      "ctaText": "הורידו את Disk Mop ל-Mac בחינם"
    },
    "id": {
      "title": "Cara Uninstall Aplikasi di Mac Sampai Bersih (Beserta Datanya)",
      "metaDescription": "Menyeret aplikasi ke Tong Sampah masih menyisakan data di Library. Pelajari cara menghapusnya sampai bersih, manual atau dengan Disk Mop, dengan aman.",
      "subtitle": "Hapus aplikasi dan sisa datanya di Library tanpa menyentuh yang masih perlu",
      "intro": [
        "Jawaban singkat: untuk menghapus aplikasi Mac sampai bersih, keluar dari aplikasinya, pindahkan dari Applications ke Tong Sampah, hapus folder yang dibuatnya di Library (Application Support, Caches, Preferences), lalu kosongkan Tong Sampah.",
        "Jika aplikasi punya penghapus bawaan, gunakan itu dulu, terutama untuk antivirus, VPN, dan driver yang memasang komponen sistem."
      ],
      "keyTakeaways": [
        "Memindahkan ke Tong Sampah hanya menghapus aplikasinya; pengaturan, cache, dan data sering tertinggal di ~/Library.",
        "Hapus hanya folder yang jelas milik aplikasi tersebut. Group Containers bersama bisa dipakai beberapa aplikasi dari pembuat yang sama.",
        "Disk Mop untuk Mac menampilkan aplikasi beserta ukuran datanya dan memindahkan keduanya ke Tong Sampah, sehingga bisa dikembalikan."
      ],
      "dataTable": {
        "caption": "Tempat aplikasi Mac menyimpan file",
        "columns": [
          "Lokasi",
          "Isinya",
          "Jika dihapus"
        ],
        "rows": [
          [
            "/Applications",
            "Aplikasinya",
            "Hilang; unduh lagi bila perlu"
          ],
          [
            "~/Library/Application Support",
            "Dokumen, basis data, konten unduhan",
            "Hilang jika tidak disinkronkan"
          ],
          [
            "~/Library/Caches",
            "File sementara",
            "Dibuat ulang saat perlu"
          ],
          [
            "~/Library/Preferences",
            "Pengaturan",
            "Aplikasi mulai dengan setelan bawaan"
          ],
          [
            "~/Library/Containers",
            "Data aplikasi bersandbox",
            "Pengaturan dan file aplikasi hilang"
          ]
        ]
      },
      "howTo": {
        "name": "Uninstall aplikasi Mac dengan Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Buka Aplikasi",
            "text": "Jalankan Disk Mop dan pilih Aplikasi di bilah samping. Daftar diurutkan dari yang terbesar, termasuk datanya."
          },
          {
            "name": "Periksa rincian",
            "text": "Rincian menampilkan aplikasi dan setiap folder yang ikut dipindahkan."
          },
          {
            "name": "Pindahkan ke Sampah",
            "text": "Keluar dari aplikasi, pilih Pindahkan ke Sampah, lalu konfirmasi."
          },
          {
            "name": "Kosongkan Tong Sampah",
            "text": "Ruang baru bebas setelah dikosongkan. Sebelum itu semua bisa dikembalikan."
          }
        ]
      },
      "sections": [
        {
          "title": "Yang tertinggal setelah diseret ke Sampah",
          "content": [
            "Aplikasi Mac adalah satu paket di folder Applications, tetapi saat berjalan ia menulis di tempat lain: pengaturan, cache, log, status jendela, dan kadang bergiga-giga konten di Library.",
            "Menghapus paket tidak menghapus folder itu. Game, editor video, dan aplikasi obrolan biasanya menyisakan paling banyak."
          ]
        },
        {
          "title": "Uninstall manual",
          "content": [
            "Keluar dari aplikasi dan pindahkan ke Tong Sampah. Di Finder pilih Go > Go to Folder, ketik ~/Library, lalu cari di Application Support, Caches, Preferences, Containers, Logs, Saved Application State, dan LaunchAgents item bernama aplikasi atau pengenalnya, misalnya com.pembuat.app.",
            "Hapus hanya yang bisa Anda kaitkan dengan aplikasi itu. Folder bernama pembuatnya bisa milik beberapa produk."
          ]
        },
        {
          "title": "Halaman Aplikasi di Disk Mop",
          "content": [
            "Disk Mop untuk Mac (versi 1.1.22 atau lebih baru dari diskmop.com) punya halaman Aplikasi. Terlihat tiap aplikasi, berapa bagian datanya, dan jika macOS tahu, kapan terakhir dibuka.",
            "Data dicocokkan lewat pengenal atau nama yang tidak dipakai aplikasi lain, Group Containers bersama tidak disentuh, aplikasi yang sedang berjalan tidak dihapus, dan aplikasi Apple tidak ditawarkan."
          ]
        },
        {
          "title": "Periksa sebelum menghapus",
          "content": [
            "Ekspor yang ingin disimpan: proyek, basis data lokal, simpanan game yang tidak disinkronkan. Nonaktifkan lisensi yang terikat komputer.",
            "Sebagian aplikasi yang dipasang untuk semua pengguna perlu administrator, dan macOS bisa melindungi sebagian data. Saat itu aplikasinya terhapus dan data terlindungi tetap ada."
          ]
        }
      ],
      "faq": [
        {
          "question": "Apakah menyeret ke Tong Sampah berarti uninstall?",
          "answer": "Aplikasinya terhapus, tetapi sebagian besar pengaturan, cache, dan data tetap di Library."
        },
        {
          "question": "Bisakah aplikasi dikembalikan?",
          "answer": "Bisa, selama Tong Sampah belum dikosongkan. Pilih itemnya lalu Put Back."
        },
        {
          "question": "Amankah menghapus folder di ~/Library?",
          "answer": "Hanya milik aplikasi yang dihapus. Pengaturan dan data lokalnya akan hilang."
        },
        {
          "question": "Bagaimana dengan aplikasi yang sudah dihapus?",
          "answer": "Foldernya mungkin masih ada. Disk Mop menampilkannya di halaman Library dan sisa file."
        }
      ],
      "verdict": [
        "Pindahkan aplikasi ke Tong Sampah, lalu urus folder Library-nya, manual atau lewat halaman Aplikasi. Kosongkan Tong Sampah hanya bila yakin."
      ],
      "ctaText": "Unduh Disk Mop untuk Mac gratis"
    },
    "ko": {
      "title": "Mac에서 앱을 완전히 삭제하는 방법 (남은 데이터 포함)",
      "metaDescription": "앱을 휴지통에 끌어다 놓아도 라이브러리의 데이터는 남습니다. 직접 또는 Disk Mop으로 필요한 것은 지키면서 Mac 앱을 완전히 삭제하는 방법을 알아보세요.",
      "subtitle": "앱과 라이브러리에 남긴 데이터를 안전하게 제거하기",
      "intro": [
        "요약: Mac 앱을 완전히 삭제하려면 앱을 종료하고 응용 프로그램 폴더에서 휴지통으로 옮긴 뒤, 사용자 라이브러리에 만든 Application Support, Caches, Preferences 폴더를 지우고 휴지통을 비우세요.",
        "앱에 자체 제거 프로그램이 있으면 먼저 사용하세요. 특히 백신, VPN, 드라이버는 시스템 구성 요소를 설치하므로 휴지통으로 옮겨도 남습니다."
      ],
      "keyTakeaways": [
        "휴지통으로 옮기면 앱 본체만 사라지고 설정, 캐시, 데이터는 대개 ~/Library에 남습니다.",
        "해당 앱의 것이 분명한 폴더만 지우세요. 공유 Group Containers는 같은 개발사의 여러 앱이 쓸 수 있습니다.",
        "Mac용 Disk Mop은 앱을 데이터 크기와 함께 보여 주고 둘을 함께 휴지통으로 옮겨 되돌릴 수 있게 합니다."
      ],
      "dataTable": {
        "caption": "Mac 앱이 파일을 두는 위치",
        "columns": [
          "위치",
          "내용",
          "삭제하면"
        ],
        "rows": [
          [
            "/Applications",
            "앱 본체",
            "필요하면 다시 내려받습니다"
          ],
          [
            "~/Library/Application Support",
            "문서, 데이터베이스, 내려받은 콘텐츠",
            "온라인 동기화가 없으면 사라집니다"
          ],
          [
            "~/Library/Caches",
            "임시 파일",
            "필요할 때 다시 만들어집니다"
          ],
          [
            "~/Library/Preferences",
            "설정",
            "기본 설정으로 실행됩니다"
          ],
          [
            "~/Library/Containers",
            "샌드박스 앱의 데이터",
            "해당 앱의 설정과 파일이 사라집니다"
          ]
        ]
      },
      "howTo": {
        "name": "Disk Mop으로 Mac 앱 삭제하기",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "앱 열기",
            "text": "Disk Mop을 실행하고 사이드바에서 앱을 선택합니다. 데이터를 포함한 크기순으로 표시됩니다."
          },
          {
            "name": "자세히 확인",
            "text": "자세히를 눌러 앱과 함께 이동할 모든 폴더를 확인합니다."
          },
          {
            "name": "휴지통으로 이동",
            "text": "앱을 종료한 뒤 휴지통으로 이동을 선택하고 확인합니다."
          },
          {
            "name": "휴지통 비우기",
            "text": "비워야 공간이 확보됩니다. 그 전에는 되돌릴 수 있습니다."
          }
        ]
      },
      "sections": [
        {
          "title": "휴지통에 넣어도 남는 것",
          "content": [
            "Mac 앱은 응용 프로그램 폴더의 패키지 하나지만, 실행하면서 설정, 캐시, 로그, 창 상태, 때로는 수 GB의 콘텐츠를 라이브러리에 기록합니다.",
            "패키지를 지워도 이 폴더들은 남습니다. 게임, 영상 편집, 채팅 앱이 특히 많이 남깁니다."
          ]
        },
        {
          "title": "직접 삭제하기",
          "content": [
            "앱을 종료하고 휴지통으로 옮깁니다. Finder에서 이동 > 폴더로 이동을 선택해 ~/Library를 입력하고 Application Support, Caches, Preferences, Containers, Logs, Saved Application State, LaunchAgents에서 앱 이름이나 식별자(com.maker.app 등) 항목을 찾습니다.",
            "해당 앱과 연결되는 것만 지우세요. 개발사 이름의 폴더는 여러 제품이 함께 쓸 수 있습니다."
          ]
        },
        {
          "title": "Disk Mop의 앱 페이지",
          "content": [
            "Mac용 Disk Mop(diskmop.com에서 받은 1.1.22 이상)에는 앱 페이지가 있습니다. 각 앱과 데이터 크기, macOS가 아는 경우 마지막으로 연 시점을 보여 줍니다.",
            "데이터는 식별자나 다른 앱과 겹치지 않는 이름으로 연결하며, 공유 Group Containers는 건드리지 않고, 실행 중인 앱은 삭제하지 않으며, Apple 앱은 제외합니다."
          ]
        },
        {
          "title": "삭제 전에 확인할 것",
          "content": [
            "프로젝트, 로컬 데이터베이스, 동기화되지 않는 게임 저장 파일은 내보내 두고, 컴퓨터에 묶인 라이선스는 해제하세요.",
            "모든 사용자용으로 설치된 일부 앱은 관리자 권한이 필요하며, macOS가 일부 데이터를 보호할 수 있습니다. 이 경우 앱은 삭제되고 보호된 데이터는 남습니다."
          ]
        }
      ],
      "faq": [
        {
          "question": "휴지통에 넣으면 삭제되나요?",
          "answer": "앱 본체는 사라지지만 설정, 캐시, 데이터 대부분은 라이브러리에 남습니다."
        },
        {
          "question": "삭제한 앱을 되돌릴 수 있나요?",
          "answer": "휴지통을 비우기 전이라면 가능합니다. 항목을 선택하고 되돌려 놓기를 누르세요."
        },
        {
          "question": "~/Library 폴더를 지워도 안전한가요?",
          "answer": "삭제한 앱의 폴더만 그렇습니다. 그 앱의 설정과 로컬 데이터는 사라집니다."
        },
        {
          "question": "이미 지운 앱은요?",
          "answer": "폴더가 남아 있을 수 있습니다. Disk Mop은 라이브러리 및 잔여 파일 페이지에 보여 줍니다."
        }
      ],
      "verdict": [
        "앱을 휴지통으로 옮긴 뒤 라이브러리 폴더를 정리하세요. 직접 해도 되고 앱 페이지에 맡겨도 됩니다. 확실할 때 휴지통을 비우세요."
      ],
      "ctaText": "Mac용 Disk Mop 무료 다운로드"
    },
    "pl": {
      "title": "Jak całkowicie odinstalować aplikację na Macu (razem z danymi)",
      "metaDescription": "Przeciągnięcie aplikacji do Kosza zostawia jej dane w Bibliotece. Zobacz, jak usunąć ją całkowicie ręcznie lub z Disk Mop, nie kasując potrzebnych rzeczy.",
      "subtitle": "Usuń aplikację i to, co zostawiła w Bibliotece, bez ruszania reszty",
      "intro": [
        "W skrócie: aby całkowicie odinstalować aplikację na Macu, zamknij ją, przenieś z folderu Aplikacje do Kosza, usuń utworzone przez nią foldery w Bibliotece (Application Support, Caches, Preferences) i opróżnij Kosz.",
        "Jeśli aplikacja ma własny deinstalator, użyj go najpierw, zwłaszcza przy antywirusach, VPN i sterownikach, których składniki systemowe nie znikają po przeciągnięciu do Kosza."
      ],
      "keyTakeaways": [
        "Do Kosza trafia tylko sama aplikacja; ustawienia, pamięć podręczna i dane zwykle zostają w ~/Library.",
        "Usuwaj tylko foldery wyraźnie należące do tej aplikacji. Wspólne Group Containers mogą służyć kilku aplikacjom jednego producenta.",
        "Disk Mop dla Maca pokazuje aplikacje z rozmiarem danych i przenosi wszystko razem do Kosza, skąd można to odłożyć."
      ],
      "dataTable": {
        "caption": "Gdzie aplikacja na Macu trzyma pliki",
        "columns": [
          "Miejsce",
          "Zawartość",
          "Po usunięciu"
        ],
        "rows": [
          [
            "/Applications",
            "Sama aplikacja",
            "Znika; w razie potrzeby pobierz ponownie"
          ],
          [
            "~/Library/Application Support",
            "Dokumenty, bazy, pobrane treści",
            "Przepadają, jeśli nie są synchronizowane"
          ],
          [
            "~/Library/Caches",
            "Pliki tymczasowe",
            "Powstają na nowo"
          ],
          [
            "~/Library/Preferences",
            "Ustawienia",
            "Aplikacja startuje z domyślnymi"
          ],
          [
            "~/Library/Containers",
            "Dane aplikacji w piaskownicy",
            "Znikają ustawienia i pliki tej aplikacji"
          ]
        ]
      },
      "howTo": {
        "name": "Odinstalowanie aplikacji na Macu z Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Otwórz Aplikacje",
            "text": "Uruchom Disk Mop i wybierz Aplikacje na pasku bocznym. Lista jest ułożona od największych, razem z danymi."
          },
          {
            "name": "Sprawdź szczegóły",
            "text": "Szczegóły pokazują aplikację i każdy folder, który zniknie razem z nią."
          },
          {
            "name": "Przenieś do Kosza",
            "text": "Zamknij aplikację, wybierz Przenieś do Kosza i potwierdź."
          },
          {
            "name": "Opróżnij Kosz",
            "text": "Miejsce zwolni się dopiero wtedy. Wcześniej wszystko można odłożyć."
          }
        ]
      },
      "sections": [
        {
          "title": "Co zostaje po przeciągnięciu do Kosza",
          "content": [
            "Aplikacja na Macu to jeden pakiet w folderze Aplikacje, ale podczas pracy zapisuje też gdzie indziej: ustawienia, pamięć podręczną, dzienniki, stan okien, a czasem wiele gigabajtów treści w Bibliotece.",
            "Usunięcie pakietu nie usuwa tych folderów. Najwięcej zostawiają gry, montaż wideo i komunikatory."
          ]
        },
        {
          "title": "Odinstalowanie ręczne",
          "content": [
            "Zamknij aplikację i przenieś ją do Kosza. W Finderze wybierz Idź > Idź do folderu, wpisz ~/Library i poszukaj w Application Support, Caches, Preferences, Containers, Logs, Saved Application State i LaunchAgents pozycji z jej nazwą lub identyfikatorem, np. com.producent.app.",
            "Usuwaj tylko to, co umiesz przypisać tej aplikacji. Folder z nazwą producenta może dotyczyć kilku produktów."
          ]
        },
        {
          "title": "Strona Aplikacje w Disk Mop",
          "content": [
            "Disk Mop dla Maca (wersja 1.1.22 lub nowsza z diskmop.com) ma stronę Aplikacje. Pokazuje każdą aplikację, ile jej rozmiaru to dane i, gdy macOS to wie, kiedy ostatnio ją otwierano.",
            "Dane łączy po identyfikatorze lub nazwie, której nie dzieli żadna inna aplikacja, nie rusza wspólnych Group Containers, nie usuwa uruchomionej aplikacji i nie proponuje aplikacji Apple."
          ]
        },
        {
          "title": "Co sprawdzić wcześniej",
          "content": [
            "Wyeksportuj to, co chcesz zachować: projekty, lokalne bazy, niesynchronizowane zapisy gier. Dezaktywuj licencje przypisane do komputera.",
            "Niektóre aplikacje zainstalowane dla wszystkich wymagają administratora, a część danych może chronić macOS. Wtedy aplikacja znika, a chronione dane zostają."
          ]
        }
      ],
      "faq": [
        {
          "question": "Czy przeciągnięcie do Kosza odinstalowuje?",
          "answer": "Usuwa aplikację, ale większość ustawień, pamięci podręcznej i danych zostaje w Bibliotece."
        },
        {
          "question": "Czy mogę przywrócić usuniętą aplikację?",
          "answer": "Tak, dopóki nie opróżnisz Kosza. Zaznacz pozycje i wybierz Odłóż."
        },
        {
          "question": "Czy usuwanie folderów z ~/Library jest bezpieczne?",
          "answer": "Tylko tych po usuniętej aplikacji. Stracisz jej ustawienia i dane lokalne."
        },
        {
          "question": "A aplikacje usunięte wcześniej?",
          "answer": "Ich foldery mogą nadal istnieć. Disk Mop pokazuje je na stronie Biblioteki i pozostałości."
        }
      ],
      "verdict": [
        "Przenieś aplikację do Kosza, potem zajmij się folderami w Bibliotece, ręcznie lub przez stronę Aplikacje. Kosz opróżnij dopiero, gdy masz pewność."
      ],
      "ctaText": "Pobierz Disk Mop dla Maca za darmo"
    },
    "ro": {
      "title": "Cum dezinstalezi complet o aplicație pe Mac (cu datele rămase)",
      "metaDescription": "Mutarea unei aplicații în Coș lasă datele în Bibliotecă. Află cum o dezinstalezi complet, manual sau cu Disk Mop, fără să ștergi ce îți mai trebuie.",
      "subtitle": "Elimină aplicația și ce a lăsat în Bibliotecă, fără să atingi restul",
      "intro": [
        "Pe scurt: pentru a dezinstala complet o aplicație pe Mac, închide-o, mut-o din Aplicații în Coș, șterge dosarele create de ea în Biblioteca ta (Application Support, Caches, Preferences) și golește Coșul.",
        "Dacă aplicația are propriul program de dezinstalare, folosește-l întâi, mai ales la antiviruși, VPN-uri și drivere, ale căror componente de sistem nu dispar prin mutarea în Coș."
      ],
      "keyTakeaways": [
        "Mutarea în Coș elimină doar aplicația; setările, memoria cache și datele rămân adesea în ~/Library.",
        "Șterge numai dosare care aparțin clar acelei aplicații. Group Containers partajate pot fi folosite de mai multe aplicații ale aceluiași producător.",
        "Disk Mop pentru Mac arată aplicațiile cu mărimea datelor și le mută împreună în Coș, de unde le poți recupera."
      ],
      "dataTable": {
        "caption": "Unde își ține fișierele o aplicație Mac",
        "columns": [
          "Loc",
          "Ce conține",
          "Dacă îl ștergi"
        ],
        "rows": [
          [
            "/Applications",
            "Aplicația",
            "Dispare; o descarci din nou la nevoie"
          ],
          [
            "~/Library/Application Support",
            "Documente, baze de date, conținut descărcat",
            "Se pierd dacă nu sunt sincronizate"
          ],
          [
            "~/Library/Caches",
            "Fișiere temporare",
            "Se refac la nevoie"
          ],
          [
            "~/Library/Preferences",
            "Setări",
            "Aplicația pornește cu valorile implicite"
          ],
          [
            "~/Library/Containers",
            "Datele aplicațiilor izolate",
            "Se pierd setările și fișierele aplicației"
          ]
        ]
      },
      "howTo": {
        "name": "Dezinstalarea unei aplicații Mac cu Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Deschide Aplicații",
            "text": "Pornește Disk Mop și alege Aplicații din bara laterală. Lista e ordonată după mărime, cu tot cu date."
          },
          {
            "name": "Vezi detaliile",
            "text": "Detalii arată aplicația și fiecare dosar care ar pleca odată cu ea."
          },
          {
            "name": "Mută în Coș",
            "text": "Închide aplicația, alege Mută în Coșul de gunoi și confirmă."
          },
          {
            "name": "Golește Coșul",
            "text": "Spațiul se eliberează abia atunci. Până atunci poți pune totul la loc."
          }
        ]
      },
      "sections": [
        {
          "title": "Ce rămâne după mutarea în Coș",
          "content": [
            "O aplicație Mac este un singur pachet în Aplicații, dar scrie și în alte locuri: setări, cache, jurnale, starea ferestrelor și uneori mulți gigaocteți de conținut în Bibliotecă.",
            "Ștergerea pachetului nu șterge aceste dosare. Jocurile, editoarele video și aplicațiile de chat lasă cel mai mult."
          ]
        },
        {
          "title": "Dezinstalarea manuală",
          "content": [
            "Închide aplicația și mut-o în Coș. În Finder alege Go > Go to Folder, scrie ~/Library și caută în Application Support, Caches, Preferences, Containers, Logs, Saved Application State și LaunchAgents elemente cu numele sau identificatorul ei, de exemplu com.producator.app.",
            "Șterge doar ce poți lega de acea aplicație. Un dosar cu numele producătorului poate ține de mai multe produse."
          ]
        },
        {
          "title": "Pagina Aplicații din Disk Mop",
          "content": [
            "Disk Mop pentru Mac (versiunea 1.1.22 sau mai nouă, de pe diskmop.com) are o pagină Aplicații. Arată fiecare aplicație, cât din mărime sunt date și, când macOS știe, ultima deschidere.",
            "Leagă datele după identificator sau un nume pe care nu îl folosește altă aplicație, nu atinge Group Containers partajate, nu elimină o aplicație deschisă și nu oferă aplicațiile Apple."
          ]
        },
        {
          "title": "Ce verifici înainte",
          "content": [
            "Exportă ce vrei să păstrezi: proiecte, baze locale, salvări nesincronizate. Dezactivează licențele legate de calculator.",
            "Unele aplicații instalate pentru toți utilizatorii cer administrator, iar macOS poate proteja o parte din date. Atunci aplicația este eliminată, iar datele protejate rămân."
          ]
        }
      ],
      "faq": [
        {
          "question": "Mutarea în Coș dezinstalează aplicația?",
          "answer": "Elimină aplicația, dar majoritatea setărilor, cache-ului și datelor rămân în Bibliotecă."
        },
        {
          "question": "Pot recupera o aplicație eliminată?",
          "answer": "Da, cât timp nu golești Coșul. Selectează elementele și alege Put Back."
        },
        {
          "question": "E sigur să șterg dosare din ~/Library?",
          "answer": "Doar pe ale aplicației eliminate. Vei pierde setările și datele ei locale."
        },
        {
          "question": "Dar aplicațiile șterse deja?",
          "answer": "Dosarele lor pot exista încă. Disk Mop le arată pe pagina Bibliotecă și resturi."
        }
      ],
      "verdict": [
        "Mută aplicația în Coș, apoi ocupă-te de dosarele din Bibliotecă, manual sau din pagina Aplicații. Golește Coșul doar când ești sigur."
      ],
      "ctaText": "Descarcă gratuit Disk Mop pentru Mac"
    },
    "ru": {
      "title": "Как полностью удалить программу на Mac (вместе с её данными)",
      "metaDescription": "Перетаскивание программы в Корзину оставляет её данные в Библиотеке. Как удалить программу на Mac полностью вручную или с Disk Mop и не стереть нужное.",
      "subtitle": "Удалите программу и то, что она оставила в Библиотеке, не трогая нужное",
      "intro": [
        "Коротко: чтобы полностью удалить программу на Mac, завершите её, переместите из папки «Программы» в Корзину, удалите созданные ею папки в вашей Библиотеке (Application Support, Caches, Preferences) и очистите Корзину.",
        "Если у программы есть собственный деинсталлятор, сначала используйте его. Особенно это касается антивирусов, VPN и драйверов: их системные компоненты перетаскиванием в Корзину не удаляются."
      ],
      "keyTakeaways": [
        "В Корзину уходит только сама программа; настройки, кэш и данные обычно остаются в ~/Library.",
        "Удаляйте только папки, явно принадлежащие этой программе. Общие Group Containers могут использоваться несколькими программами одного разработчика.",
        "Disk Mop для Mac показывает программы с размером их данных и перемещает всё вместе в Корзину, откуда это можно вернуть."
      ],
      "dataTable": {
        "caption": "Где программа на Mac хранит файлы",
        "columns": [
          "Папка",
          "Что там",
          "Если удалить"
        ],
        "rows": [
          [
            "/Applications",
            "Сама программа",
            "Исчезнет; при необходимости скачайте заново"
          ],
          [
            "~/Library/Application Support",
            "Документы, базы, загруженный контент",
            "Пропадут, если нет синхронизации"
          ],
          [
            "~/Library/Caches",
            "Временные файлы",
            "Создадутся заново"
          ],
          [
            "~/Library/Preferences",
            "Настройки",
            "Программа запустится с настройками по умолчанию"
          ],
          [
            "~/Library/Containers",
            "Данные программ в песочнице",
            "Настройки и файлы программы пропадут"
          ]
        ]
      },
      "howTo": {
        "name": "Удаление программы на Mac с помощью Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Откройте «Программы»",
            "text": "Запустите Disk Mop и выберите «Программы» в боковом меню. Список отсортирован по размеру вместе с данными."
          },
          {
            "name": "Проверьте подробности",
            "text": "Кнопка «Подробнее» покажет программу и все папки, которые уйдут с ней."
          },
          {
            "name": "Переместите в Корзину",
            "text": "Завершите программу, нажмите «В Корзину» и подтвердите."
          },
          {
            "name": "Очистите Корзину",
            "text": "Место освободится только после очистки. До этого всё можно вернуть."
          }
        ]
      },
      "sections": [
        {
          "title": "Что остаётся после перетаскивания в Корзину",
          "content": [
            "Программа на Mac — это один пакет в папке «Программы», но во время работы она пишет и в другие места: настройки, кэш, журналы, состояние окон и иногда гигабайты загрузок в вашей Библиотеке.",
            "Удаление пакета не удаляет эти папки. Больше всего оставляют игры, видеоредакторы и мессенджеры."
          ]
        },
        {
          "title": "Удаление вручную",
          "content": [
            "Завершите программу и переместите её в Корзину. В Finder выберите «Переход» > «Переход к папке», введите ~/Library и поищите в Application Support, Caches, Preferences, Containers, Logs, Saved Application State и LaunchAgents объекты с её названием или идентификатором, например com.maker.app.",
            "Удаляйте только то, что точно связано с этой программой. Папка с именем разработчика может относиться к нескольким продуктам."
          ]
        },
        {
          "title": "Страница «Программы» в Disk Mop",
          "content": [
            "В Disk Mop для Mac (версия 1.1.22 и новее с diskmop.com) есть страница «Программы». Она показывает каждую программу, долю данных и, если macOS это знает, когда вы открывали её в последний раз.",
            "Данные сопоставляются по идентификатору или по имени, которое не использует другая программа. Общие Group Containers не затрагиваются, запущенная программа не удаляется, программы Apple не предлагаются."
          ]
        },
        {
          "title": "Что проверить перед удалением",
          "content": [
            "Экспортируйте всё нужное: проекты, локальные базы, несинхронизируемые сохранения игр. Деактивируйте лицензии, привязанные к компьютеру.",
            "Некоторые программы, установленные для всех пользователей, требуют администратора, а часть данных может защищать macOS. Тогда программа удаляется, а защищённые данные остаются."
          ]
        }
      ],
      "faq": [
        {
          "question": "Достаточно ли перетащить программу в Корзину?",
          "answer": "Сама программа удалится, но большая часть настроек, кэша и данных останется в Библиотеке."
        },
        {
          "question": "Можно ли вернуть удалённую программу?",
          "answer": "Да, пока Корзина не очищена. Выделите объекты и выберите «Вернуть на место»."
        },
        {
          "question": "Безопасно ли удалять папки в ~/Library?",
          "answer": "Только папки удалённой программы. Её настройки и локальные данные пропадут."
        },
        {
          "question": "А программы, удалённые раньше?",
          "answer": "Их папки могли остаться. Disk Mop показывает их на странице остатков в Библиотеке."
        }
      ],
      "verdict": [
        "Переместите программу в Корзину, затем разберитесь с папками в Библиотеке — вручную или через страницу «Программы». Очищайте Корзину, только когда уверены."
      ],
      "ctaText": "Скачать Disk Mop для Mac бесплатно"
    },
    "th": {
      "title": "วิธีถอนการติดตั้งแอปบน Mac ให้หมดจด (รวมข้อมูลที่ค้างอยู่)",
      "metaDescription": "การลากแอปลงถังขยะยังทิ้งข้อมูลไว้ใน Library เรียนรู้วิธีลบแอปบน Mac ให้หมดจด ทั้งแบบทำเองหรือใช้ Disk Mop โดยไม่ลบสิ่งที่ยังต้องใช้",
      "subtitle": "ลบแอปและข้อมูลที่ทิ้งไว้ใน Library โดยไม่แตะสิ่งที่ยังจำเป็น",
      "intro": [
        "คำตอบสั้น ๆ: หากต้องการลบแอปบน Mac ให้หมด ให้ออกจากแอป ย้ายจากโฟลเดอร์ Applications ไปถังขยะ ลบโฟลเดอร์ที่แอปสร้างใน Library ของคุณ (Application Support, Caches, Preferences) แล้วล้างถังขยะ",
        "หากแอปมีตัวถอนการติดตั้งของตัวเองให้ใช้ก่อน โดยเฉพาะโปรแกรมป้องกันไวรัส VPN และไดรเวอร์ ซึ่งติดตั้งส่วนประกอบของระบบไว้"
      ],
      "keyTakeaways": [
        "การย้ายไปถังขยะลบเพียงตัวแอป การตั้งค่า แคช และข้อมูลมักยังอยู่ใน ~/Library",
        "ลบเฉพาะโฟลเดอร์ที่เป็นของแอปนั้นชัดเจน Group Containers ที่ใช้ร่วมกันอาจเป็นของหลายแอปจากผู้พัฒนารายเดียวกัน",
        "Disk Mop สำหรับ Mac แสดงแอปพร้อมขนาดข้อมูล และย้ายทั้งหมดไปถังขยะพร้อมกัน จึงนำกลับได้"
      ],
      "dataTable": {
        "caption": "แอปบน Mac เก็บไฟล์ไว้ที่ไหน",
        "columns": [
          "ตำแหน่ง",
          "มีอะไร",
          "ถ้าลบ"
        ],
        "rows": [
          [
            "/Applications",
            "ตัวแอป",
            "หายไป ดาวน์โหลดใหม่ได้"
          ],
          [
            "~/Library/Application Support",
            "เอกสาร ฐานข้อมูล เนื้อหาที่ดาวน์โหลด",
            "สูญหายหากไม่ได้ซิงก์"
          ],
          [
            "~/Library/Caches",
            "ไฟล์ชั่วคราว",
            "สร้างใหม่เมื่อจำเป็น"
          ],
          [
            "~/Library/Preferences",
            "การตั้งค่า",
            "แอปเริ่มด้วยค่าเริ่มต้น"
          ],
          [
            "~/Library/Containers",
            "ข้อมูลของแอปแบบแซนด์บ็อกซ์",
            "การตั้งค่าและไฟล์ของแอปหายไป"
          ]
        ]
      },
      "howTo": {
        "name": "ถอนการติดตั้งแอปบน Mac ด้วย Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "เปิดหน้าแอปพลิเคชัน",
            "text": "เปิด Disk Mop แล้วเลือกแอปพลิเคชันในแถบด้านข้าง รายการเรียงตามขนาดรวมข้อมูล"
          },
          {
            "name": "ดูรายละเอียด",
            "text": "กดรายละเอียดเพื่อดูแอปและทุกโฟลเดอร์ที่จะย้ายไปด้วย"
          },
          {
            "name": "ย้ายไปถังขยะ",
            "text": "ออกจากแอป เลือกย้ายไปถังขยะ แล้วยืนยัน"
          },
          {
            "name": "ล้างถังขยะ",
            "text": "พื้นที่จะว่างเมื่อล้างแล้ว ก่อนหน้านั้นยังนำกลับได้"
          }
        ]
      },
      "sections": [
        {
          "title": "ลากลงถังขยะแล้วเหลืออะไร",
          "content": [
            "แอปบน Mac เป็นแพ็กเกจเดียวในโฟลเดอร์ Applications แต่ขณะทำงานจะเขียนไว้ที่อื่นด้วย ทั้งการตั้งค่า แคช บันทึก สถานะหน้าต่าง และบางครั้งเนื้อหาหลายกิกะไบต์ใน Library",
            "การลบแพ็กเกจไม่ได้ลบโฟลเดอร์เหล่านี้ เกม โปรแกรมตัดต่อวิดีโอ และแอปแชตมักเหลือมากที่สุด"
          ]
        },
        {
          "title": "ถอนการติดตั้งด้วยตัวเอง",
          "content": [
            "ออกจากแอปและย้ายไปถังขยะ ใน Finder เลือก Go > Go to Folder พิมพ์ ~/Library แล้วค้นใน Application Support, Caches, Preferences, Containers, Logs, Saved Application State และ LaunchAgents หารายการที่มีชื่อหรือตัวระบุของแอป เช่น com.maker.app",
            "ลบเฉพาะสิ่งที่ยืนยันได้ว่าเป็นของแอปนั้น โฟลเดอร์ชื่อผู้พัฒนาอาจใช้กับหลายผลิตภัณฑ์"
          ]
        },
        {
          "title": "หน้าแอปพลิเคชันใน Disk Mop",
          "content": [
            "Disk Mop สำหรับ Mac (เวอร์ชัน 1.1.22 ขึ้นไปจาก diskmop.com) มีหน้าแอปพลิเคชัน แสดงแต่ละแอป ขนาดส่วนที่เป็นข้อมูล และเวลาที่เปิดครั้งล่าสุดหาก macOS ทราบ",
            "จับคู่ข้อมูลด้วยตัวระบุหรือชื่อที่ไม่ซ้ำกับแอปอื่น ไม่แตะ Group Containers ที่ใช้ร่วมกัน ไม่ลบแอปที่กำลังทำงาน และไม่แสดงแอปของ Apple"
          ]
        },
        {
          "title": "ตรวจสอบก่อนลบ",
          "content": [
            "ส่งออกสิ่งที่ต้องการเก็บ เช่น โปรเจกต์ ฐานข้อมูลในเครื่อง เซฟเกมที่ไม่ได้ซิงก์ และยกเลิกไลเซนส์ที่ผูกกับเครื่อง",
            "แอปบางตัวที่ติดตั้งให้ผู้ใช้ทุกคนต้องใช้สิทธิ์ผู้ดูแล และ macOS อาจปกป้องข้อมูลบางส่วน กรณีนั้นแอปจะถูกลบ ส่วนข้อมูลที่ปกป้องยังอยู่"
          ]
        }
      ],
      "faq": [
        {
          "question": "ลากแอปลงถังขยะคือการถอนการติดตั้งหรือไม่",
          "answer": "ตัวแอปถูกลบ แต่การตั้งค่า แคช และข้อมูลส่วนใหญ่ยังอยู่ใน Library"
        },
        {
          "question": "นำแอปที่ลบกลับมาได้ไหม",
          "answer": "ได้ ตราบใดที่ยังไม่ล้างถังขยะ เลือกรายการแล้วกด Put Back"
        },
        {
          "question": "ลบโฟลเดอร์ใน ~/Library ปลอดภัยไหม",
          "answer": "เฉพาะของแอปที่ลบแล้ว การตั้งค่าและข้อมูลในเครื่องจะหายไป"
        },
        {
          "question": "แอปที่ลบไปก่อนหน้านี้ล่ะ",
          "answer": "โฟลเดอร์อาจยังอยู่ Disk Mop แสดงไว้ในหน้า Library และไฟล์ตกค้าง"
        }
      ],
      "verdict": [
        "ย้ายแอปไปถังขยะ แล้วจัดการโฟลเดอร์ใน Library จะทำเองหรือใช้หน้าแอปพลิเคชันก็ได้ ล้างถังขยะเมื่อแน่ใจแล้วเท่านั้น"
      ],
      "ctaText": "ดาวน์โหลด Disk Mop สำหรับ Mac ฟรี"
    },
    "vi": {
      "title": "Cách gỡ ứng dụng trên Mac triệt để (cả dữ liệu còn sót)",
      "metaDescription": "Kéo ứng dụng vào Thùng rác vẫn để lại dữ liệu trong Thư viện. Cách gỡ triệt để bằng tay hoặc bằng Disk Mop mà không xóa nhầm thứ bạn còn cần.",
      "subtitle": "Gỡ ứng dụng và dữ liệu nó để lại trong Thư viện, không đụng tới phần còn lại",
      "intro": [
        "Trả lời ngắn: để gỡ triệt để một ứng dụng Mac, hãy thoát ứng dụng, chuyển nó từ Applications vào Thùng rác, xóa các thư mục nó tạo trong Thư viện của bạn (Application Support, Caches, Preferences) rồi dọn sạch Thùng rác.",
        "Nếu ứng dụng có trình gỡ riêng, hãy dùng nó trước, nhất là phần mềm diệt virus, VPN và trình điều khiển có cài thành phần hệ thống."
      ],
      "keyTakeaways": [
        "Chuyển vào Thùng rác chỉ gỡ ứng dụng; cài đặt, bộ nhớ đệm và dữ liệu thường còn trong ~/Library.",
        "Chỉ xóa thư mục rõ ràng thuộc ứng dụng đó. Group Containers dùng chung có thể phục vụ nhiều ứng dụng cùng nhà phát triển.",
        "Disk Mop cho Mac liệt kê ứng dụng kèm dung lượng dữ liệu và chuyển cả hai vào Thùng rác để bạn có thể khôi phục."
      ],
      "dataTable": {
        "caption": "Ứng dụng Mac lưu tệp ở đâu",
        "columns": [
          "Vị trí",
          "Nội dung",
          "Nếu xóa"
        ],
        "rows": [
          [
            "/Applications",
            "Bản thân ứng dụng",
            "Mất; tải lại khi cần"
          ],
          [
            "~/Library/Application Support",
            "Tài liệu, cơ sở dữ liệu, nội dung tải về",
            "Mất nếu không đồng bộ"
          ],
          [
            "~/Library/Caches",
            "Tệp tạm",
            "Được tạo lại khi cần"
          ],
          [
            "~/Library/Preferences",
            "Cài đặt",
            "Ứng dụng dùng cài đặt mặc định"
          ],
          [
            "~/Library/Containers",
            "Dữ liệu ứng dụng sandbox",
            "Mất cài đặt và tệp của ứng dụng"
          ]
        ]
      },
      "howTo": {
        "name": "Gỡ ứng dụng Mac bằng Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Mở Ứng dụng",
            "text": "Khởi chạy Disk Mop, chọn Ứng dụng ở thanh bên. Danh sách xếp từ lớn đến nhỏ, tính cả dữ liệu."
          },
          {
            "name": "Xem chi tiết",
            "text": "Chi tiết hiển thị ứng dụng và mọi thư mục sẽ đi cùng."
          },
          {
            "name": "Chuyển vào Thùng rác",
            "text": "Thoát ứng dụng, chọn Chuyển vào Thùng rác và xác nhận."
          },
          {
            "name": "Dọn sạch Thùng rác",
            "text": "Dung lượng chỉ được giải phóng khi dọn. Trước đó vẫn khôi phục được."
          }
        ]
      },
      "sections": [
        {
          "title": "Kéo vào Thùng rác còn sót gì",
          "content": [
            "Ứng dụng Mac là một gói trong thư mục Applications, nhưng khi chạy còn ghi nơi khác: cài đặt, bộ nhớ đệm, nhật ký, trạng thái cửa sổ và đôi khi hàng gigabyte nội dung trong Thư viện.",
            "Xóa gói không xóa các thư mục đó. Trò chơi, trình dựng video và ứng dụng chat thường để lại nhiều nhất."
          ]
        },
        {
          "title": "Gỡ bằng tay",
          "content": [
            "Thoát ứng dụng và chuyển vào Thùng rác. Trong Finder chọn Go > Go to Folder, nhập ~/Library rồi tìm trong Application Support, Caches, Preferences, Containers, Logs, Saved Application State và LaunchAgents các mục mang tên hoặc mã định danh của ứng dụng, ví dụ com.nhaphattrien.app.",
            "Chỉ xóa những gì chắc chắn thuộc ứng dụng đó. Thư mục mang tên nhà phát triển có thể của nhiều sản phẩm."
          ]
        },
        {
          "title": "Trang Ứng dụng trong Disk Mop",
          "content": [
            "Disk Mop cho Mac (bản 1.1.22 trở lên tải từ diskmop.com) có trang Ứng dụng, hiển thị từng ứng dụng, phần dung lượng là dữ liệu và, nếu macOS biết, lần mở gần nhất.",
            "Dữ liệu được khớp theo mã định danh hoặc tên không trùng ứng dụng khác, không đụng Group Containers dùng chung, không gỡ ứng dụng đang chạy và không đưa ra ứng dụng của Apple."
          ]
        },
        {
          "title": "Kiểm tra trước khi gỡ",
          "content": [
            "Xuất những gì cần giữ: dự án, cơ sở dữ liệu cục bộ, file lưu game không đồng bộ. Hủy kích hoạt giấy phép gắn với máy.",
            "Một số ứng dụng cài cho mọi người dùng cần quản trị viên, và macOS có thể bảo vệ một phần dữ liệu. Khi đó ứng dụng bị gỡ, dữ liệu được bảo vệ vẫn còn."
          ]
        }
      ],
      "faq": [
        {
          "question": "Kéo vào Thùng rác có phải là gỡ cài đặt?",
          "answer": "Ứng dụng bị xóa nhưng phần lớn cài đặt, bộ nhớ đệm và dữ liệu vẫn trong Thư viện."
        },
        {
          "question": "Có khôi phục được ứng dụng đã gỡ không?",
          "answer": "Được, nếu chưa dọn Thùng rác. Chọn mục và bấm Put Back."
        },
        {
          "question": "Xóa thư mục trong ~/Library có an toàn không?",
          "answer": "Chỉ với thư mục của ứng dụng đã gỡ. Cài đặt và dữ liệu cục bộ sẽ mất."
        },
        {
          "question": "Còn ứng dụng đã xóa trước đó?",
          "answer": "Thư mục có thể vẫn còn. Disk Mop liệt kê chúng ở trang Thư viện và tệp thừa."
        }
      ],
      "verdict": [
        "Chuyển ứng dụng vào Thùng rác rồi xử lý các thư mục Thư viện, bằng tay hoặc qua trang Ứng dụng. Chỉ dọn Thùng rác khi đã chắc chắn."
      ],
      "ctaText": "Tải Disk Mop cho Mac miễn phí"
    },
    "zh-Hans": {
      "title": "如何在 Mac 上彻底卸载应用（连同残留数据）",
      "metaDescription": "把应用拖到废纸篓后，资源库中的数据仍然保留。本文介绍如何手动或使用 Disk Mop 彻底卸载 Mac 应用，同时避免误删仍需要的内容，并说明哪些可以安全删除。",
      "subtitle": "删除应用及其留在资源库中的内容，又不误删需要的东西",
      "intro": [
        "简短回答：要彻底卸载 Mac 应用，请先退出应用，把它从“应用程序”移到废纸篓，再删除它在用户资源库中创建的 Application Support、Caches、Preferences 等文件夹，最后清倒废纸篓。",
        "如果应用自带卸载程序，请优先使用。杀毒软件、VPN 和驱动程序尤其如此，它们安装的系统组件不会因拖到废纸篓而移除。"
      ],
      "keyTakeaways": [
        "移到废纸篓只会删除应用本身，设置、缓存和数据通常留在 ~/Library 中。",
        "只删除明确属于该应用的文件夹。共享的 Group Containers 可能被同一开发商的多个应用使用。",
        "Mac 版 Disk Mop 会列出应用及其数据大小，并一起移到废纸篓，方便随时放回。"
      ],
      "dataTable": {
        "caption": "Mac 应用把文件放在哪里",
        "columns": [
          "位置",
          "内容",
          "删除后"
        ],
        "rows": [
          [
            "/Applications",
            "应用本身",
            "需要时重新下载"
          ],
          [
            "~/Library/Application Support",
            "文档、数据库、下载的内容",
            "如未在线同步则丢失"
          ],
          [
            "~/Library/Caches",
            "临时文件",
            "需要时重新生成"
          ],
          [
            "~/Library/Preferences",
            "设置",
            "应用以默认设置启动"
          ],
          [
            "~/Library/Containers",
            "沙盒应用的数据",
            "该应用的设置和文件丢失"
          ]
        ]
      },
      "howTo": {
        "name": "使用 Disk Mop 卸载 Mac 应用",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "打开“应用程序”页面",
            "text": "启动 Disk Mop，在侧边栏选择“应用程序”。列表按应用加数据的大小从大到小排列。"
          },
          {
            "name": "查看详情",
            "text": "点击“详情”查看应用以及会一并移走的每个文件夹。"
          },
          {
            "name": "移到废纸篓",
            "text": "退出该应用后，选择“移到废纸篓”并确认。"
          },
          {
            "name": "确认后清倒废纸篓",
            "text": "清倒后空间才会释放，在此之前都可以放回。"
          }
        ]
      },
      "sections": [
        {
          "title": "拖到废纸篓会留下什么",
          "content": [
            "Mac 应用是“应用程序”文件夹里的一个包，但运行时会在别处写入内容：设置、缓存、日志、窗口状态，有时还有数 GB 的下载内容，都在用户资源库中。",
            "删除应用包并不会删除这些文件夹。游戏、视频剪辑和聊天应用通常留下最多。"
          ]
        },
        {
          "title": "手动卸载",
          "content": [
            "退出应用并移到废纸篓。在访达中选择“前往”>“前往文件夹”，输入 ~/Library，在 Application Support、Caches、Preferences、Containers、Logs、Saved Application State 和 LaunchAgents 中查找以应用名称或标识符（如 com.maker.app）命名的项目。",
            "只删除能确认属于该应用的内容。以开发商命名的文件夹可能属于多个产品。"
          ]
        },
        {
          "title": "Disk Mop 的“应用程序”页面",
          "content": [
            "Mac 版 Disk Mop（从 diskmop.com 下载的 1.1.22 或更高版本）提供“应用程序”页面，显示每个应用、数据占用的大小，以及 macOS 记录的上次打开时间。",
            "它通过应用标识符或其他应用不共用的名称匹配数据，从不触碰共享的 Group Containers，不会删除正在运行的应用，也不列出 Apple 的应用。"
          ]
        },
        {
          "title": "删除前要检查什么",
          "content": [
            "先导出想保留的内容：项目、本地数据库、不同步的游戏存档；并停用绑定到本机的许可证。",
            "为所有用户安装的某些应用需要管理员权限，macOS 也可能保护部分数据。这种情况下应用会被删除，受保护的数据保留。"
          ]
        }
      ],
      "faq": [
        {
          "question": "把应用拖到废纸篓算卸载吗？",
          "answer": "应用本身会删除，但大部分设置、缓存和数据仍在资源库中。"
        },
        {
          "question": "删除的应用能找回吗？",
          "answer": "只要没有清倒废纸篓就可以。选中项目后选择“放回原处”。"
        },
        {
          "question": "删除 ~/Library 里的文件夹安全吗？",
          "answer": "仅限已删除应用的文件夹。该应用的设置和本地数据将丢失。"
        },
        {
          "question": "之前已经删除的应用呢？",
          "answer": "它们的文件夹可能还在。Disk Mop 会在资源库与残留页面列出。"
        }
      ],
      "verdict": [
        "先把应用移到废纸篓，再处理资源库中的文件夹；可以手动完成，也可以交给“应用程序”页面。确认无误后再清倒废纸篓。"
      ],
      "ctaText": "免费下载 Mac 版 Disk Mop"
    }
  }
};

import type { Article } from "../types";

export const uninstallProgramsWindows: Article = {
  "slug": "uninstall-programs-windows",
  "type": "guide",
  "category": "Windows Tips",
  "date": "2027-01-01",
  "updated": "2027-01-01",
  "readingTime": 5,
  "content": {
    "en": {
      "title": "How to Uninstall Programs on Windows and Remove What They Leave Behind",
      "metaDescription": "Uninstall programs on Windows 11 and 10 the right way: Settings, Control Panel, winget and game launchers, then find the folders left in AppData.",
      "subtitle": "Free space from programs you no longer use, without breaking the ones you need",
      "intro": [
        "Short answer: open Settings > Apps > Installed apps (Windows 10: Apps & features), sort by size and choose Uninstall. Each program is then removed by its own uninstaller, which is the safe way to do it.",
        "Deleting a program's folder by hand leaves services, startup entries and its line in the installed list behind. Even a proper uninstall can leave settings and caches in AppData."
      ],
      "keyTakeaways": [
        "Start with the program's own uninstaller; delete folders by hand only for leftovers.",
        "The sizes Windows shows come from the installers, so some are rough and some are missing.",
        "Do not remove Visual C++, .NET runtimes or drivers just because you do not recognise them: other programs need them."
      ],
      "howTo": {
        "name": "Uninstall programs with Disk Mop on Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Open the Applications page",
            "text": "Choose Applications in the side menu. Installed programs are listed with their size, largest first, and nothing is ticked."
          },
          {
            "name": "Tick what you no longer use",
            "text": "Check the name and publisher before ticking a program."
          },
          {
            "name": "Follow each uninstaller",
            "text": "Press Uninstall. Every program opens its own uninstaller; follow its steps and answer Windows if it asks for permission."
          },
          {
            "name": "Check the leftovers",
            "text": "Open AppData & leftovers to see folders of programs that are gone and caches you can clear."
          }
        ]
      },
      "sections": [
        {
          "title": "Uninstalling With Windows Itself",
          "content": [
            "In Windows 11 go to Settings > Apps > Installed apps; in Windows 10, Settings > Apps > Apps & features. Sort by size, open the menu next to a program and choose Uninstall. Older desktop programs are also listed in Control Panel > Programs and Features.",
            "From a terminal, winget list shows installed programs and winget uninstall removes one. Games installed through Steam, Epic or Riot are best removed inside their launcher."
          ]
        },
        {
          "title": "What Stays Behind",
          "content": [
            "Many uninstallers keep your settings, saved data and caches in AppData so that a reinstall can pick them up. Press Win+R and open %APPDATA% or %LOCALAPPDATA% to look.",
            "Delete a folder there only when you are sure which program it belongs to. If you plan to reinstall, keep it."
          ]
        },
        {
          "title": "Doing It From One List in Disk Mop",
          "content": [
            "Disk Mop for Windows (version 1.1.41 or later, downloaded from diskmop.com) has an Applications page that lists your programs by size and runs their own uninstallers, several in one go. Updates, shared runtimes and drivers are not listed.",
            "Its AppData & leftovers page marks a program's folder as a leftover when the program is no longer installed and nothing has been written there for 90 days, so a program you removed today may not appear right away. Removing programs counts against the free allowance of 1 GB; beyond that you need a licence."
          ]
        }
      ],
      "faq": [
        {
          "question": "Can I just delete the program's folder?",
          "answer": "No. Windows still lists the program, and its services and startup entries remain. Use the uninstaller."
        },
        {
          "question": "What if the uninstaller does not work?",
          "answer": "Restart the PC and try again, or reinstall the program and uninstall it. Microsoft also offers a Program Install and Uninstall troubleshooter."
        },
        {
          "question": "Why did free space barely change after uninstalling?",
          "answer": "The program's data may still be in AppData or Documents, and games often keep downloads in their launcher's library. Check your largest folders next."
        }
      ],
      "verdict": [
        "Uninstall from the list first, then look at AppData. A few big programs you forgot about are usually worth more than hundreds of small temporary files."
      ],
      "ctaText": "Download Disk Mop for Windows free"
    },
    "tr": {
      "title": "Windows'ta Program Kaldırma ve Geride Kalanları Temizleme",
      "metaDescription": "Windows 11 ve 10'da programları doğru kaldırın: Ayarlar, Denetim Masası, winget ve oyun başlatıcıları; ardından AppData'da kalan klasörleri bulun.",
      "subtitle": "Gerekenleri bozmadan, artık kullanmadığınız programlardan yer açın",
      "intro": [
        "Kısa cevap: Ayarlar > Uygulamalar > Yüklü uygulamalar'ı (Windows 10'da Uygulamalar ve özellikler) açın, boyuta göre sıralayın ve Kaldır'ı seçin. Böylece her program kendi kaldırıcısıyla silinir; güvenli yol budur.",
        "Bir programın klasörünü elle silmek hizmetlerini, başlangıç kayıtlarını ve yüklü listesindeki satırını geride bırakır. Doğru bir kaldırma bile AppData'da ayar ve önbellek bırakabilir."
      ],
      "keyTakeaways": [
        "Önce programın kendi kaldırıcısını kullanın; klasörleri yalnız artıklar için elle silin.",
        "Windows'un gösterdiği boyutlar kurulum programlarından gelir; bu yüzden bazıları yaklaşık, bazıları boştur.",
        "Tanımadığınız için Visual C++, .NET bileşenlerini ya da sürücüleri kaldırmayın: başka programlar onlara ihtiyaç duyar."
      ],
      "howTo": {
        "name": "Windows'ta Disk Mop ile program kaldırma",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Uygulamalar sayfasını açın",
            "text": "Yan menüden Uygulamalar'ı seçin. Yüklü programlar boyutlarıyla, en büyükten başlayarak listelenir; hiçbiri işaretli gelmez."
          },
          {
            "name": "Kullanmadıklarınızı işaretleyin",
            "text": "Bir programı işaretlemeden önce adına ve yayıncısına bakın."
          },
          {
            "name": "Her kaldırıcıyı tamamlayın",
            "text": "Kaldır'a basın. Her program kendi kaldırıcısını açar; adımları izleyin, Windows izin isterse yanıtlayın."
          },
          {
            "name": "Artıkları kontrol edin",
            "text": "Silinmiş programların klasörlerini ve temizlenebilecek önbellekleri görmek için AppData ve artıklar'ı açın."
          }
        ]
      },
      "sections": [
        {
          "title": "Windows'un Kendisiyle Kaldırma",
          "content": [
            "Windows 11'de Ayarlar > Uygulamalar > Yüklü uygulamalar'a, Windows 10'da Ayarlar > Uygulamalar > Uygulamalar ve özellikler'e gidin. Boyuta göre sıralayın, programın yanındaki menüden Kaldır'ı seçin. Eski masaüstü programları Denetim Masası > Programlar ve Özellikler'de de listelenir.",
            "Terminalde winget list yüklü programları gösterir, winget uninstall birini kaldırır. Steam, Epic ya da Riot ile kurulan oyunları kendi başlatıcılarından kaldırmak en iyisidir."
          ]
        },
        {
          "title": "Geride Ne Kalır",
          "content": [
            "Pek çok kaldırıcı, yeniden kurulumda kullanılsın diye ayarlarınızı, kayıtlı verilerinizi ve önbellekleri AppData'da bırakır. Win+R'ye basıp %APPDATA% ya da %LOCALAPPDATA% klasörünü açarak bakabilirsiniz.",
            "Oradaki bir klasörü yalnız hangi programa ait olduğundan eminseniz silin. Yeniden kurmayı düşünüyorsanız saklayın."
          ]
        },
        {
          "title": "Disk Mop'ta Tek Listeden Yapmak",
          "content": [
            "Windows için Disk Mop'ta (1.1.41 ve sonrası, diskmop.com'dan indirilen) Uygulamalar sayfası programlarınızı boyuta göre listeler ve kendi kaldırıcılarını, birkaçını arka arkaya, çalıştırır. Güncellemeler, ortak bileşenler ve sürücüler listelenmez.",
            "AppData ve artıklar sayfası bir programın klasörünü, program artık yüklü değilse ve klasöre 90 gündür bir şey yazılmadıysa artık olarak işaretler; bu yüzden bugün kaldırdığınız program hemen görünmeyebilir. Program kaldırmak 1 GB'lık ücretsiz haktan düşer; fazlası için lisans gerekir."
          ]
        }
      ],
      "faq": [
        {
          "question": "Programın klasörünü silsem olmaz mı?",
          "answer": "Hayır. Windows programı listede göstermeye devam eder, hizmetleri ve başlangıç kayıtları kalır. Kaldırıcıyı kullanın."
        },
        {
          "question": "Kaldırıcı çalışmazsa ne yapmalı?",
          "answer": "Bilgisayarı yeniden başlatıp tekrar deneyin ya da programı yeniden kurup kaldırın. Microsoft'un program yükleme ve kaldırma sorun gidericisi de vardır."
        },
        {
          "question": "Kaldırdıktan sonra boş alan neden pek değişmedi?",
          "answer": "Programın verileri AppData'da ya da Belgeler'de duruyor olabilir; oyunlar indirmelerini çoğu zaman başlatıcının kitaplığında tutar. Sırada en büyük klasörlerinize bakın."
        }
      ],
      "verdict": [
        "Önce listeden kaldırın, sonra AppData'ya bakın. Unuttuğunuz birkaç büyük program, yüzlerce küçük geçici dosyadan daha çok yer açar."
      ],
      "ctaText": "Windows için Disk Mop'u ücretsiz indirin"
    },
    "de": {
      "title": "Programme unter Windows deinstallieren und Reste entfernen",
      "metaDescription": "Programme unter Windows 11 und 10 richtig deinstallieren: Einstellungen, Systemsteuerung, winget und Spiele-Launcher, dann Reste in AppData finden.",
      "subtitle": "Platz von ungenutzten Programmen zurückholen, ohne benötigte zu beschädigen",
      "intro": [
        "Kurz gesagt: Öffnen Sie Einstellungen > Apps > Installierte Apps (Windows 10: Apps & Features), sortieren Sie nach Größe und wählen Sie Deinstallieren. So entfernt sich jedes Programm mit seinem eigenen Deinstallationsprogramm, und das ist der sichere Weg.",
        "Wer den Programmordner von Hand löscht, lässt Dienste, Autostart-Einträge und den Eintrag in der Liste zurück. Selbst eine saubere Deinstallation kann Einstellungen und Caches in AppData hinterlassen."
      ],
      "keyTakeaways": [
        "Beginnen Sie mit dem Deinstallationsprogramm; Ordner nur bei Resten von Hand löschen.",
        "Die Größenangaben von Windows stammen von den Installern; manche sind grob, manche fehlen.",
        "Entfernen Sie Visual C++, .NET-Laufzeiten oder Treiber nicht, nur weil Sie sie nicht kennen: Andere Programme brauchen sie."
      ],
      "howTo": {
        "name": "Programme mit Disk Mop unter Windows deinstallieren",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Seite Programme öffnen",
            "text": "Wählen Sie im Seitenmenü Programme. Installierte Programme erscheinen mit Größe, die größten zuerst, und nichts ist angehakt."
          },
          {
            "name": "Ungenutztes anhaken",
            "text": "Prüfen Sie Name und Herausgeber, bevor Sie ein Programm anhaken."
          },
          {
            "name": "Jedem Deinstallationsprogramm folgen",
            "text": "Klicken Sie auf Deinstallieren. Jedes Programm öffnet sein eigenes Deinstallationsprogramm; folgen Sie den Schritten und bestätigen Sie Windows, falls es nach Berechtigung fragt."
          },
          {
            "name": "Reste prüfen",
            "text": "Öffnen Sie AppData & Reste, um Ordner entfernter Programme und löschbare Caches zu sehen."
          }
        ]
      },
      "sections": [
        {
          "title": "Mit Windows selbst deinstallieren",
          "content": [
            "Unter Windows 11: Einstellungen > Apps > Installierte Apps; unter Windows 10: Einstellungen > Apps > Apps & Features. Nach Größe sortieren, das Menü neben dem Programm öffnen und Deinstallieren wählen. Ältere Desktop-Programme stehen auch in der Systemsteuerung unter Programme und Features.",
            "Im Terminal zeigt winget list die installierten Programme, winget uninstall entfernt eines. Spiele aus Steam, Epic oder Riot entfernt man am besten im jeweiligen Launcher."
          ]
        },
        {
          "title": "Was zurückbleibt",
          "content": [
            "Viele Deinstallationsprogramme behalten Einstellungen, Daten und Caches in AppData, damit eine Neuinstallation sie weiterverwenden kann. Mit Win+R und %APPDATA% oder %LOCALAPPDATA% können Sie nachsehen.",
            "Löschen Sie dort einen Ordner nur, wenn Sie sicher wissen, zu welchem Programm er gehört. Wollen Sie neu installieren, behalten Sie ihn."
          ]
        },
        {
          "title": "Alles aus einer Liste mit Disk Mop",
          "content": [
            "Disk Mop für Windows (ab Version 1.1.41, von diskmop.com) hat die Seite Programme: Sie listet Ihre Programme nach Größe und startet deren eigene Deinstallationsprogramme, auch mehrere nacheinander. Updates, gemeinsame Laufzeiten und Treiber werden nicht aufgeführt.",
            "Die Seite AppData & Reste markiert einen Programmordner als Rest, wenn das Programm nicht mehr installiert ist und seit 90 Tagen nichts hineingeschrieben wurde; ein heute entferntes Programm erscheint dort also nicht unbedingt sofort. Deinstallationen zählen zum kostenlosen Kontingent von 1 GB; darüber hinaus ist eine Lizenz nötig."
          ]
        }
      ],
      "faq": [
        {
          "question": "Kann ich einfach den Programmordner löschen?",
          "answer": "Nein. Windows führt das Programm weiter auf, und Dienste und Autostart-Einträge bleiben. Nutzen Sie das Deinstallationsprogramm."
        },
        {
          "question": "Was, wenn das Deinstallationsprogramm nicht funktioniert?",
          "answer": "Starten Sie den PC neu und versuchen Sie es erneut, oder installieren Sie das Programm neu und deinstallieren Sie es. Microsoft bietet außerdem eine Problembehandlung für Installation und Deinstallation an."
        },
        {
          "question": "Warum ist danach kaum mehr Platz frei?",
          "answer": "Die Daten des Programms liegen vielleicht noch in AppData oder Dokumente, und Spiele behalten Downloads oft in der Bibliothek des Launchers. Prüfen Sie als Nächstes die größten Ordner."
        }
      ],
      "verdict": [
        "Zuerst aus der Liste deinstallieren, dann in AppData schauen. Ein paar vergessene große Programme bringen meist mehr als hunderte kleine temporäre Dateien."
      ],
      "ctaText": "Disk Mop für Windows kostenlos laden"
    },
    "fr": {
      "title": "Désinstaller des programmes sous Windows et supprimer les restes",
      "metaDescription": "Désinstallez proprement sous Windows 11 et 10 : Paramètres, Panneau de configuration, winget et lanceurs de jeux, puis trouvez les restes dans AppData.",
      "subtitle": "Récupérez l'espace des programmes inutilisés sans casser ceux dont vous avez besoin",
      "intro": [
        "En bref : ouvrez Paramètres > Applications > Applications installées (Windows 10 : Applications et fonctionnalités), triez par taille et choisissez Désinstaller. Chaque programme est alors retiré par son propre désinstalleur, ce qui est la méthode sûre.",
        "Supprimer le dossier d'un programme à la main laisse ses services, ses entrées de démarrage et sa ligne dans la liste. Même une désinstallation correcte peut laisser des réglages et des caches dans AppData."
      ],
      "keyTakeaways": [
        "Commencez par le désinstalleur du programme ; ne supprimez des dossiers à la main que pour les restes.",
        "Les tailles affichées par Windows viennent des installateurs : certaines sont approximatives, d'autres manquent.",
        "Ne retirez pas Visual C++, les runtimes .NET ou des pilotes parce que vous ne les reconnaissez pas : d'autres programmes en ont besoin."
      ],
      "howTo": {
        "name": "Désinstaller des programmes avec Disk Mop sous Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Ouvrir la page Applications",
            "text": "Choisissez Applications dans le menu latéral. Les programmes installés sont listés avec leur taille, les plus gros d'abord, et rien n'est coché."
          },
          {
            "name": "Cocher ce que vous n'utilisez plus",
            "text": "Vérifiez le nom et l'éditeur avant de cocher un programme."
          },
          {
            "name": "Suivre chaque désinstalleur",
            "text": "Appuyez sur Désinstaller. Chaque programme ouvre son propre désinstalleur ; suivez ses étapes et répondez à Windows s'il demande une autorisation."
          },
          {
            "name": "Vérifier les restes",
            "text": "Ouvrez AppData et restes pour voir les dossiers de programmes disparus et les caches à vider."
          }
        ]
      },
      "sections": [
        {
          "title": "Désinstaller avec Windows",
          "content": [
            "Sous Windows 11, allez dans Paramètres > Applications > Applications installées ; sous Windows 10, Paramètres > Applications > Applications et fonctionnalités. Triez par taille, ouvrez le menu à côté d'un programme et choisissez Désinstaller. Les anciens programmes figurent aussi dans Panneau de configuration > Programmes et fonctionnalités.",
            "Dans un terminal, winget list affiche les programmes installés et winget uninstall en retire un. Les jeux installés via Steam, Epic ou Riot se retirent de préférence depuis leur lanceur."
          ]
        },
        {
          "title": "Ce qui reste",
          "content": [
            "Beaucoup de désinstalleurs conservent réglages, données et caches dans AppData pour qu'une réinstallation les retrouve. Appuyez sur Win+R et ouvrez %APPDATA% ou %LOCALAPPDATA% pour regarder.",
            "N'y supprimez un dossier que si vous savez à quel programme il appartient. Si vous comptez réinstaller, gardez-le."
          ]
        },
        {
          "title": "Tout depuis une seule liste avec Disk Mop",
          "content": [
            "Disk Mop pour Windows (version 1.1.41 ou ultérieure, téléchargée sur diskmop.com) propose une page Applications qui liste vos programmes par taille et lance leurs propres désinstalleurs, plusieurs à la suite. Les mises à jour, les runtimes partagés et les pilotes ne sont pas listés.",
            "La page AppData et restes signale le dossier d'un programme comme reste lorsque celui-ci n'est plus installé et que rien n'y a été écrit depuis 90 jours : un programme retiré aujourd'hui peut donc ne pas apparaître tout de suite. La désinstallation compte dans le quota gratuit de 1 Go ; au-delà, une licence est nécessaire."
          ]
        }
      ],
      "faq": [
        {
          "question": "Puis-je simplement supprimer le dossier du programme ?",
          "answer": "Non. Windows continue de le lister, et ses services et entrées de démarrage restent. Utilisez le désinstalleur."
        },
        {
          "question": "Et si le désinstalleur ne fonctionne pas ?",
          "answer": "Redémarrez le PC et réessayez, ou réinstallez le programme puis désinstallez-le. Microsoft propose aussi un utilitaire de résolution des problèmes d'installation et de désinstallation."
        },
        {
          "question": "Pourquoi l'espace libre a-t-il à peine changé ?",
          "answer": "Les données du programme sont peut-être encore dans AppData ou Documents, et les jeux gardent souvent leurs téléchargements dans la bibliothèque du lanceur. Regardez ensuite vos plus gros dossiers."
        }
      ],
      "verdict": [
        "Désinstallez d'abord depuis la liste, puis regardez AppData. Quelques gros programmes oubliés libèrent souvent plus que des centaines de petits fichiers temporaires."
      ],
      "ctaText": "Télécharger gratuitement Disk Mop pour Windows"
    },
    "es": {
      "title": "Cómo desinstalar programas en Windows y borrar lo que dejan",
      "metaDescription": "Desinstale bien en Windows 11 y 10: Configuración, Panel de control, winget y lanzadores de juegos; después localice las carpetas que quedan en AppData.",
      "subtitle": "Recupere el espacio de los programas que no usa sin romper los que necesita",
      "intro": [
        "Respuesta corta: abra Configuración > Aplicaciones > Aplicaciones instaladas (Windows 10: Aplicaciones y características), ordene por tamaño y elija Desinstalar. Así cada programa se elimina con su propio desinstalador, que es la forma segura.",
        "Borrar a mano la carpeta de un programa deja sus servicios, entradas de inicio y su línea en la lista. Incluso una desinstalación correcta puede dejar ajustes y cachés en AppData."
      ],
      "keyTakeaways": [
        "Empiece por el desinstalador del programa; borre carpetas a mano solo para los restos.",
        "Los tamaños que muestra Windows vienen de los instaladores: algunos son aproximados y otros faltan.",
        "No quite Visual C++, los runtimes de .NET ni los controladores solo porque no los reconoce: otros programas los necesitan."
      ],
      "howTo": {
        "name": "Desinstalar programas con Disk Mop en Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Abrir la página Aplicaciones",
            "text": "Elija Aplicaciones en el menú lateral. Los programas instalados aparecen con su tamaño, los más grandes primero, y nada está marcado."
          },
          {
            "name": "Marcar lo que ya no usa",
            "text": "Compruebe el nombre y el editor antes de marcar un programa."
          },
          {
            "name": "Seguir cada desinstalador",
            "text": "Pulse Desinstalar. Cada programa abre su propio desinstalador; siga sus pasos y responda a Windows si pide permiso."
          },
          {
            "name": "Revisar los restos",
            "text": "Abra AppData y restos para ver las carpetas de programas que ya no están y las cachés que puede borrar."
          }
        ]
      },
      "sections": [
        {
          "title": "Desinstalar con el propio Windows",
          "content": [
            "En Windows 11 vaya a Configuración > Aplicaciones > Aplicaciones instaladas; en Windows 10, a Configuración > Aplicaciones > Aplicaciones y características. Ordene por tamaño, abra el menú junto al programa y elija Desinstalar. Los programas antiguos aparecen también en Panel de control > Programas y características.",
            "Desde una terminal, winget list muestra los programas instalados y winget uninstall quita uno. Los juegos de Steam, Epic o Riot conviene eliminarlos desde su propio lanzador."
          ]
        },
        {
          "title": "Lo que queda",
          "content": [
            "Muchos desinstaladores conservan ajustes, datos y cachés en AppData para que una reinstalación los recupere. Pulse Win+R y abra %APPDATA% o %LOCALAPPDATA% para mirarlo.",
            "Borre allí una carpeta solo si sabe seguro a qué programa pertenece. Si piensa reinstalarlo, consérvela."
          ]
        },
        {
          "title": "Hacerlo desde una sola lista en Disk Mop",
          "content": [
            "Disk Mop para Windows (versión 1.1.41 o posterior, descargada de diskmop.com) tiene una página Aplicaciones que lista los programas por tamaño y ejecuta sus propios desinstaladores, varios seguidos. No se listan actualizaciones, runtimes compartidos ni controladores.",
            "La página AppData y restos marca la carpeta de un programa como resto cuando ya no está instalado y no se ha escrito nada en ella durante 90 días, así que un programa quitado hoy puede no aparecer enseguida. Desinstalar programas cuenta para el cupo gratuito de 1 GB; a partir de ahí hace falta una licencia."
          ]
        }
      ],
      "faq": [
        {
          "question": "¿Puedo borrar simplemente la carpeta del programa?",
          "answer": "No. Windows sigue listando el programa y quedan sus servicios y entradas de inicio. Use el desinstalador."
        },
        {
          "question": "¿Y si el desinstalador no funciona?",
          "answer": "Reinicie el PC e inténtelo de nuevo, o reinstale el programa y desinstálelo. Microsoft ofrece además un solucionador de problemas de instalación y desinstalación."
        },
        {
          "question": "¿Por qué apenas ha cambiado el espacio libre?",
          "answer": "Los datos del programa pueden seguir en AppData o Documentos, y los juegos suelen guardar descargas en la biblioteca de su lanzador. Revise después sus carpetas más grandes."
        }
      ],
      "verdict": [
        "Primero desinstale desde la lista y luego mire AppData. Unos pocos programas grandes olvidados suelen liberar más que cientos de archivos temporales pequeños."
      ],
      "ctaText": "Descargue gratis Disk Mop para Windows"
    },
    "it": {
      "title": "Come disinstallare i programmi su Windows e rimuovere i residui",
      "metaDescription": "Disinstallare bene su Windows 11 e 10: Impostazioni, Pannello di controllo, winget e launcher di giochi, poi trovare le cartelle rimaste in AppData.",
      "subtitle": "Recuperate lo spazio dei programmi inutilizzati senza rompere quelli necessari",
      "intro": [
        "In breve: aprite Impostazioni > App > App installate (Windows 10: App e funzionalità), ordinate per dimensione e scegliete Disinstalla. Ogni programma viene così rimosso dal proprio programma di disinstallazione, ed è il modo sicuro.",
        "Cancellare a mano la cartella di un programma lascia servizi, voci di avvio e la riga nell'elenco. Anche una disinstallazione corretta può lasciare impostazioni e cache in AppData."
      ],
      "keyTakeaways": [
        "Partite dal programma di disinstallazione; cancellate cartelle a mano solo per i residui.",
        "Le dimensioni mostrate da Windows arrivano dagli installer: alcune sono approssimative, altre mancano.",
        "Non rimuovete Visual C++, runtime .NET o driver solo perché non li riconoscete: servono ad altri programmi."
      ],
      "howTo": {
        "name": "Disinstallare programmi con Disk Mop su Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Aprire la pagina Applicazioni",
            "text": "Scegliete Applicazioni nel menu laterale. I programmi installati sono elencati con la dimensione, i più grandi per primi, e nulla è selezionato."
          },
          {
            "name": "Selezionare ciò che non usate più",
            "text": "Controllate nome ed editore prima di selezionare un programma."
          },
          {
            "name": "Seguire ogni disinstallazione",
            "text": "Premete Disinstalla. Ogni programma apre il proprio disinstallatore; seguitene i passaggi e rispondete a Windows se chiede l'autorizzazione."
          },
          {
            "name": "Controllare i residui",
            "text": "Aprite AppData e residui per vedere le cartelle di programmi non più presenti e le cache da svuotare."
          }
        ]
      },
      "sections": [
        {
          "title": "Disinstallare con Windows",
          "content": [
            "In Windows 11 andate in Impostazioni > App > App installate; in Windows 10, Impostazioni > App > App e funzionalità. Ordinate per dimensione, aprite il menu accanto al programma e scegliete Disinstalla. I programmi più vecchi compaiono anche in Pannello di controllo > Programmi e funzionalità.",
            "Da terminale, winget list mostra i programmi installati e winget uninstall ne rimuove uno. I giochi installati con Steam, Epic o Riot vanno rimossi preferibilmente dal loro launcher."
          ]
        },
        {
          "title": "Cosa rimane",
          "content": [
            "Molti disinstallatori conservano impostazioni, dati e cache in AppData perché una reinstallazione li ritrovi. Premete Win+R e aprite %APPDATA% o %LOCALAPPDATA% per controllare.",
            "Cancellate lì una cartella solo se sapete con certezza a quale programma appartiene. Se pensate di reinstallare, tenetela."
          ]
        },
        {
          "title": "Tutto da un unico elenco con Disk Mop",
          "content": [
            "Disk Mop per Windows (versione 1.1.41 o successiva, scaricata da diskmop.com) ha la pagina Applicazioni, che elenca i programmi per dimensione e avvia i loro disinstallatori, anche più d'uno di seguito. Aggiornamenti, runtime condivisi e driver non sono elencati.",
            "La pagina AppData e residui segna come residuo la cartella di un programma non più installato in cui non si scrive da 90 giorni: un programma rimosso oggi potrebbe quindi non comparire subito. La rimozione dei programmi consuma la quota gratuita di 1 GB; oltre serve una licenza."
          ]
        }
      ],
      "faq": [
        {
          "question": "Posso cancellare solo la cartella del programma?",
          "answer": "No. Windows continua a elencarlo e restano servizi e voci di avvio. Usate il disinstallatore."
        },
        {
          "question": "E se il disinstallatore non funziona?",
          "answer": "Riavviate il PC e riprovate, oppure reinstallate il programma e disinstallatelo. Microsoft offre anche uno strumento di risoluzione dei problemi di installazione e disinstallazione."
        },
        {
          "question": "Perché lo spazio libero è cambiato poco?",
          "answer": "I dati del programma possono essere ancora in AppData o Documenti, e i giochi spesso tengono i download nella libreria del launcher. Controllate poi le cartelle più grandi."
        }
      ],
      "verdict": [
        "Prima disinstallate dall'elenco, poi guardate in AppData. Pochi grandi programmi dimenticati valgono di solito più di centinaia di piccoli file temporanei."
      ],
      "ctaText": "Scarica gratis Disk Mop per Windows"
    },
    "pt": {
      "title": "Como desinstalar programas no Windows e remover o que sobra",
      "metaDescription": "Desinstale do jeito certo no Windows 11 e 10: Configurações, Painel de Controle, winget e launchers de jogos; depois ache as pastas que ficam no AppData.",
      "subtitle": "Recupere o espaço de programas que não usa sem quebrar os que precisa",
      "intro": [
        "Resposta curta: abra Configurações > Aplicativos > Aplicativos instalados (Windows 10: Aplicativos e recursos), ordene por tamanho e escolha Desinstalar. Assim cada programa é removido pelo próprio desinstalador, que é o jeito seguro.",
        "Apagar à mão a pasta de um programa deixa serviços, itens de inicialização e a linha na lista. Mesmo uma desinstalação correta pode deixar configurações e caches no AppData."
      ],
      "keyTakeaways": [
        "Comece pelo desinstalador do programa; apague pastas à mão só para sobras.",
        "Os tamanhos mostrados pelo Windows vêm dos instaladores: alguns são aproximados e outros faltam.",
        "Não remova Visual C++, runtimes do .NET ou drivers só por não reconhecê-los: outros programas precisam deles."
      ],
      "howTo": {
        "name": "Desinstalar programas com o Disk Mop no Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Abrir a página Aplicativos",
            "text": "Escolha Aplicativos no menu lateral. Os programas instalados aparecem com o tamanho, os maiores primeiro, e nada vem marcado."
          },
          {
            "name": "Marcar o que não usa mais",
            "text": "Confira o nome e o fornecedor antes de marcar um programa."
          },
          {
            "name": "Seguir cada desinstalador",
            "text": "Pressione Desinstalar. Cada programa abre o próprio desinstalador; siga os passos e responda ao Windows se ele pedir permissão."
          },
          {
            "name": "Conferir as sobras",
            "text": "Abra AppData e restos para ver pastas de programas que já saíram e caches que podem ser limpos."
          }
        ]
      },
      "sections": [
        {
          "title": "Desinstalar pelo próprio Windows",
          "content": [
            "No Windows 11 vá em Configurações > Aplicativos > Aplicativos instalados; no Windows 10, Configurações > Aplicativos > Aplicativos e recursos. Ordene por tamanho, abra o menu ao lado do programa e escolha Desinstalar. Programas antigos também aparecem em Painel de Controle > Programas e Recursos.",
            "No terminal, winget list mostra os programas instalados e winget uninstall remove um. Jogos instalados pela Steam, Epic ou Riot devem ser removidos de preferência no próprio launcher."
          ]
        },
        {
          "title": "O que fica para trás",
          "content": [
            "Muitos desinstaladores mantêm configurações, dados e caches no AppData para uma reinstalação aproveitar. Pressione Win+R e abra %APPDATA% ou %LOCALAPPDATA% para ver.",
            "Apague uma pasta ali só se souber a que programa ela pertence. Se pretende reinstalar, mantenha."
          ]
        },
        {
          "title": "Fazer tudo em uma lista no Disk Mop",
          "content": [
            "O Disk Mop para Windows (versão 1.1.41 ou mais nova, baixada em diskmop.com) tem a página Aplicativos, que lista seus programas por tamanho e executa os desinstaladores deles, vários em sequência. Atualizações, runtimes compartilhados e drivers não são listados.",
            "A página AppData e restos marca a pasta de um programa como sobra quando ele não está mais instalado e nada foi gravado ali há 90 dias; um programa removido hoje pode não aparecer de imediato. Desinstalar programas conta na cota gratuita de 1 GB; acima disso é preciso uma licença."
          ]
        }
      ],
      "faq": [
        {
          "question": "Posso só apagar a pasta do programa?",
          "answer": "Não. O Windows continua listando o programa, e os serviços e itens de inicialização ficam. Use o desinstalador."
        },
        {
          "question": "E se o desinstalador não funcionar?",
          "answer": "Reinicie o PC e tente de novo, ou reinstale o programa e desinstale. A Microsoft também oferece um solucionador de problemas de instalação e desinstalação."
        },
        {
          "question": "Por que o espaço livre quase não mudou?",
          "answer": "Os dados do programa podem continuar no AppData ou em Documentos, e jogos costumam guardar downloads na biblioteca do launcher. Veja em seguida as maiores pastas."
        }
      ],
      "verdict": [
        "Primeiro desinstale pela lista, depois olhe o AppData. Alguns programas grandes esquecidos costumam liberar mais que centenas de pequenos arquivos temporários."
      ],
      "ctaText": "Baixe grátis o Disk Mop para Windows"
    },
    "ja": {
      "title": "Windowsでプログラムをアンインストールして残りを消す方法",
      "metaDescription": "Windows 11・10でプログラムを正しく削除する方法。設定、コントロールパネル、winget、ゲームランチャー、そしてAppDataに残るフォルダーの確認。",
      "subtitle": "必要なものを壊さず、使わないプログラムの容量を取り戻す",
      "intro": [
        "結論：［設定］>［アプリ］>［インストールされているアプリ］（Windows 10は［アプリと機能］）を開き、サイズ順に並べて［アンインストール］を選びます。各プログラムは自分のアンインストーラーで削除されます。これが安全な方法です。",
        "プログラムのフォルダーを手で消すと、サービス、スタートアップ項目、一覧の登録が残ります。正しくアンインストールしても、AppDataに設定やキャッシュが残ることがあります。"
      ],
      "keyTakeaways": [
        "まずプログラム自身のアンインストーラーを使い、フォルダーの手動削除は残りかすだけにします。",
        "Windowsが表示するサイズはインストーラーの申告値なので、大まかなものや空欄もあります。",
        "知らないという理由でVisual C++、.NETランタイム、ドライバーを削除しないでください。他のプログラムが使っています。"
      ],
      "howTo": {
        "name": "WindowsでDisk Mopを使ってアンインストールする",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "アプリのページを開く",
            "text": "サイドメニューで［アプリ］を選びます。インストール済みのプログラムが大きい順に表示され、何もチェックされていません。"
          },
          {
            "name": "使わないものにチェックする",
            "text": "チェックする前に名前と発行元を確認します。"
          },
          {
            "name": "各アンインストーラーに従う",
            "text": "［アンインストール］を押します。各プログラムのアンインストーラーが開くので手順に従い、Windowsが許可を求めたら応答します。"
          },
          {
            "name": "残りを確認する",
            "text": "［AppDataと残骸］を開くと、削除済みプログラムのフォルダーや消せるキャッシュが分かります。"
          }
        ]
      },
      "sections": [
        {
          "title": "Windows標準の方法で削除する",
          "content": [
            "Windows 11は［設定］>［アプリ］>［インストールされているアプリ］、Windows 10は［設定］>［アプリ］>［アプリと機能］を開きます。サイズで並べ替え、プログラム横のメニューから［アンインストール］を選びます。従来のデスクトップアプリはコントロールパネルの［プログラムと機能］にも表示されます。",
            "ターミナルでは winget list で一覧表示、winget uninstall で削除できます。Steam、Epic、Riotのゲームは各ランチャーから削除するのが確実です。"
          ]
        },
        {
          "title": "残るもの",
          "content": [
            "多くのアンインストーラーは、再インストールに備えて設定、データ、キャッシュをAppDataに残します。Win+Rで %APPDATA% や %LOCALAPPDATA% を開いて確認できます。",
            "どのプログラムのものか確かな場合だけ削除してください。再インストールする予定なら残しておきます。"
          ]
        },
        {
          "title": "Disk Mopの一覧からまとめて行う",
          "content": [
            "Windows版Disk Mop（diskmop.comからダウンロードしたバージョン1.1.41以降）の［アプリ］ページは、プログラムをサイズ順に表示し、それぞれのアンインストーラーを続けて実行します。更新プログラム、共有ランタイム、ドライバーは表示されません。",
            "［AppDataと残骸］ページは、プログラムがもうインストールされておらず、90日間書き込みがないフォルダーを残りかすと判定します。今日削除したプログラムはすぐには表示されないことがあります。アンインストールは1 GBの無料枠に数えられ、それを超える場合はライセンスが必要です。"
          ]
        }
      ],
      "faq": [
        {
          "question": "フォルダーを消すだけではだめですか？",
          "answer": "だめです。Windowsの一覧に残り、サービスやスタートアップ項目も残ります。アンインストーラーを使ってください。"
        },
        {
          "question": "アンインストーラーが動かない場合は？",
          "answer": "再起動してもう一度試すか、再インストールしてから削除します。Microsoftのインストールと削除のトラブルシューティングツールもあります。"
        },
        {
          "question": "削除しても空き容量があまり増えないのはなぜ？",
          "answer": "データがAppDataやドキュメントに残っていることがあり、ゲームはランチャーのライブラリにダウンロードを保持しがちです。次は大きなフォルダーを確認してください。"
        }
      ],
      "verdict": [
        "まず一覧からアンインストールし、次にAppDataを確認します。忘れていた大きなプログラム数本のほうが、大量の小さな一時ファイルより効果があります。"
      ],
      "ctaText": "Windows版Disk Mopを無料ダウンロード"
    },
    "ar": {
      "title": "كيفية إلغاء تثبيت البرامج في ويندوز وإزالة ما تتركه خلفها",
      "metaDescription": "ألغِ تثبيت البرامج في ويندوز 11 و10 بالطريقة الصحيحة: الإعدادات ولوحة التحكم وwinget ومشغّلات الألعاب، ثم اعثر على المجلدات المتبقية في AppData.",
      "subtitle": "استعد المساحة من البرامج التي لا تستخدمها دون إتلاف ما تحتاجه",
      "intro": [
        "باختصار: افتح الإعدادات > التطبيقات > التطبيقات المثبتة (في ويندوز 10: التطبيقات والميزات)، ورتّب حسب الحجم واختر إلغاء التثبيت. بذلك يُزال كل برنامج بأداة الإزالة الخاصة به، وهي الطريقة الآمنة.",
        "حذف مجلد البرنامج يدويًا يترك خدماته وعناصر بدء التشغيل وسطره في القائمة. وحتى إلغاء التثبيت الصحيح قد يترك إعدادات وملفات مؤقتة في AppData."
      ],
      "keyTakeaways": [
        "ابدأ بأداة الإزالة الخاصة بالبرنامج، ولا تحذف المجلدات يدويًا إلا للبقايا.",
        "الأحجام التي يعرضها ويندوز تأتي من برامج التثبيت، فبعضها تقريبي وبعضها مفقود.",
        "لا تزل Visual C++ أو مكوّنات .NET أو التعريفات لمجرد أنك لا تعرفها، فبرامج أخرى تحتاجها."
      ],
      "howTo": {
        "name": "إلغاء تثبيت البرامج باستخدام Disk Mop في ويندوز",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "افتح صفحة التطبيقات",
            "text": "اختر التطبيقات من القائمة الجانبية. تظهر البرامج المثبتة بأحجامها، الأكبر أولًا، ولا يكون أي منها محددًا."
          },
          {
            "name": "حدّد ما لم تعد تستخدمه",
            "text": "تحقق من الاسم والناشر قبل تحديد أي برنامج."
          },
          {
            "name": "أكمل كل أداة إزالة",
            "text": "اضغط إلغاء التثبيت. يفتح كل برنامج أداة الإزالة الخاصة به؛ اتبع خطواتها وأجب ويندوز إذا طلب الإذن."
          },
          {
            "name": "افحص البقايا",
            "text": "افتح AppData والبقايا لرؤية مجلدات البرامج التي أزيلت والملفات المؤقتة القابلة للمسح."
          }
        ]
      },
      "sections": [
        {
          "title": "الإزالة من ويندوز نفسه",
          "content": [
            "في ويندوز 11 انتقل إلى الإعدادات > التطبيقات > التطبيقات المثبتة، وفي ويندوز 10 إلى الإعدادات > التطبيقات > التطبيقات والميزات. رتّب حسب الحجم وافتح القائمة بجانب البرنامج واختر إلغاء التثبيت. تظهر البرامج القديمة أيضًا في لوحة التحكم > البرامج والميزات.",
            "من الطرفية يعرض winget list البرامج المثبتة ويزيل winget uninstall أحدها. والأفضل إزالة ألعاب Steam وEpic وRiot من داخل مشغّلاتها."
          ]
        },
        {
          "title": "ما الذي يبقى",
          "content": [
            "تحتفظ أدوات إزالة كثيرة بإعداداتك وبياناتك والملفات المؤقتة في AppData كي تستفيد منها عند إعادة التثبيت. اضغط Win+R وافتح ‎%APPDATA%‎ أو ‎%LOCALAPPDATA%‎ للاطلاع.",
            "لا تحذف مجلدًا هناك إلا إذا كنت متأكدًا من البرنامج الذي يتبعه. وإذا كنت ستعيد التثبيت فاحتفظ به."
          ]
        },
        {
          "title": "تنفيذ ذلك من قائمة واحدة في Disk Mop",
          "content": [
            "يحتوي Disk Mop لويندوز (الإصدار 1.1.41 أو أحدث، المنزّل من diskmop.com) على صفحة التطبيقات التي تعرض برامجك حسب الحجم وتشغّل أدوات إزالتها الخاصة، عدة برامج متتالية. ولا تظهر التحديثات والمكوّنات المشتركة والتعريفات.",
            "تعدّ صفحة AppData والبقايا مجلد البرنامج من البقايا إذا لم يعد البرنامج مثبتًا ولم يُكتب في المجلد شيء منذ 90 يومًا، لذا قد لا يظهر برنامج أزلته اليوم فورًا. وتُحتسب إزالة البرامج من الحصة المجانية البالغة 1 غيغابايت، وما زاد يحتاج إلى ترخيص."
          ]
        }
      ],
      "faq": [
        {
          "question": "هل يكفي حذف مجلد البرنامج؟",
          "answer": "لا. يظل ويندوز يعرض البرنامج وتبقى خدماته وعناصر بدء التشغيل. استخدم أداة الإزالة."
        },
        {
          "question": "ماذا لو لم تعمل أداة الإزالة؟",
          "answer": "أعد تشغيل الجهاز وحاول مجددًا، أو أعد تثبيت البرنامج ثم أزله. وتوفر مايكروسوفت أيضًا أداة استكشاف أخطاء التثبيت وإلغاء التثبيت."
        },
        {
          "question": "لماذا لم تتغير المساحة الحرة كثيرًا؟",
          "answer": "قد تبقى بيانات البرنامج في AppData أو المستندات، وغالبًا ما تحتفظ الألعاب بتنزيلاتها في مكتبة المشغّل. افحص بعد ذلك أكبر مجلداتك."
        }
      ],
      "verdict": [
        "ألغِ التثبيت من القائمة أولًا ثم افحص AppData. فبضعة برامج كبيرة منسية تحرر عادةً أكثر من مئات الملفات المؤقتة الصغيرة."
      ],
      "ctaText": "نزّل Disk Mop لويندوز مجانًا"
    },
    "he": {
      "title": "איך להסיר תוכניות ב-Windows ולמחוק את מה שנשאר אחריהן",
      "metaDescription": "הסרת תוכניות נכונה ב-Windows 11 ו-10: הגדרות, לוח הבקרה, winget ומפעילי משחקים, ואז איתור התיקיות שנשארו ב-AppData.",
      "subtitle": "לפנות מקום מתוכניות שאינכם משתמשים בהן בלי לשבור את הנחוצות",
      "intro": [
        "בקצרה: פתחו הגדרות > אפליקציות > אפליקציות מותקנות (ב-Windows 10: אפליקציות ותכונות), מיינו לפי גודל ובחרו הסרת התקנה. כך כל תוכנית מוסרת באמצעות המסיר שלה, וזו הדרך הבטוחה.",
        "מחיקה ידנית של תיקיית תוכנית משאירה שירותים, פריטי הפעלה ושורה ברשימה. גם הסרה תקינה עלולה להשאיר הגדרות ומטמון ב-AppData."
      ],
      "keyTakeaways": [
        "התחילו במסיר של התוכנית; מחקו תיקיות ידנית רק כשמדובר בשאריות.",
        "הגדלים ש-Windows מציג מגיעים מתוכניות ההתקנה, לכן חלקם משוערים וחלקם חסרים.",
        "אל תסירו Visual C++, רכיבי .NET או מנהלי התקנים רק כי אינכם מכירים אותם: תוכניות אחרות זקוקות להם."
      ],
      "howTo": {
        "name": "הסרת תוכניות עם Disk Mop ב-Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "פתיחת הדף יישומים",
            "text": "בחרו יישומים בתפריט הצד. התוכניות המותקנות מוצגות עם גודלן, הגדולות תחילה, ושום דבר אינו מסומן."
          },
          {
            "name": "סימון מה שאינו בשימוש",
            "text": "בדקו את השם והמפרסם לפני הסימון."
          },
          {
            "name": "השלמת כל מסיר",
            "text": "לחצו על הסרת התקנה. כל תוכנית פותחת את המסיר שלה; פעלו לפי השלבים והשיבו ל-Windows אם יבקש הרשאה."
          },
          {
            "name": "בדיקת שאריות",
            "text": "פתחו את AppData ושאריות כדי לראות תיקיות של תוכניות שהוסרו ומטמון שאפשר לנקות."
          }
        ]
      },
      "sections": [
        {
          "title": "הסרה באמצעות Windows",
          "content": [
            "ב-Windows 11 עברו אל הגדרות > אפליקציות > אפליקציות מותקנות; ב-Windows 10 אל הגדרות > אפליקציות > אפליקציות ותכונות. מיינו לפי גודל, פתחו את התפריט שליד התוכנית ובחרו הסרת התקנה. תוכניות ישנות מופיעות גם בלוח הבקרה > תוכניות ותכונות.",
            "בטרמינל, winget list מציג תוכניות מותקנות ו-winget uninstall מסיר אחת. משחקים מ-Steam, מ-Epic או מ-Riot עדיף להסיר מתוך המפעיל שלהם."
          ]
        },
        {
          "title": "מה נשאר",
          "content": [
            "מסירים רבים שומרים הגדרות, נתונים ומטמון ב-AppData כדי שהתקנה מחדש תשתמש בהם. לחצו Win+R ופתחו ‎%APPDATA%‎ או ‎%LOCALAPPDATA%‎ כדי לבדוק.",
            "מחקו שם תיקייה רק אם אתם בטוחים לאיזו תוכנית היא שייכת. אם תתקינו שוב, השאירו אותה."
          ]
        },
        {
          "title": "הכול מרשימה אחת ב-Disk Mop",
          "content": [
            "ב-Disk Mop ל-Windows (גרסה 1.1.41 ומעלה, שהורדה מ-diskmop.com) יש דף יישומים שמציג את התוכניות לפי גודל ומפעיל את המסירים שלהן, כמה ברצף. עדכונים, רכיבים משותפים ומנהלי התקנים אינם מוצגים.",
            "הדף AppData ושאריות מסמן תיקיית תוכנית כשארית כשהתוכנית כבר אינה מותקנת ולא נכתב בתיקייה דבר 90 יום, ולכן תוכנית שהסרתם היום אולי לא תופיע מיד. הסרת תוכניות נספרת במכסה החינמית של 1 GB; מעבר לכך נדרש רישיון."
          ]
        }
      ],
      "faq": [
        {
          "question": "אפשר פשוט למחוק את תיקיית התוכנית?",
          "answer": "לא. Windows ימשיך להציג את התוכנית, והשירותים ופריטי ההפעלה יישארו. השתמשו במסיר."
        },
        {
          "question": "מה אם המסיר לא עובד?",
          "answer": "הפעילו מחדש ונסו שוב, או התקינו מחדש ואז הסירו. ל-Microsoft יש גם כלי לפתרון בעיות בהתקנה ובהסרה."
        },
        {
          "question": "למה המקום הפנוי כמעט לא השתנה?",
          "answer": "ייתכן שנתוני התוכנית עדיין ב-AppData או במסמכים, ומשחקים שומרים לעתים קרובות הורדות בספריית המפעיל. בדקו אחר כך את התיקיות הגדולות."
        }
      ],
      "verdict": [
        "הסירו קודם מהרשימה ואז בדקו את AppData. כמה תוכניות גדולות שנשכחו מפנות בדרך כלל יותר ממאות קבצים זמניים קטנים."
      ],
      "ctaText": "הורידו את Disk Mop ל-Windows בחינם"
    },
    "id": {
      "title": "Cara Mencopot Program di Windows dan Menghapus Sisa-sisanya",
      "metaDescription": "Copot program di Windows 11 dan 10 dengan benar: Pengaturan, Panel Kontrol, winget, dan peluncur game, lalu temukan folder yang tertinggal di AppData.",
      "subtitle": "Rebut kembali ruang dari program yang tidak dipakai tanpa merusak yang dibutuhkan",
      "intro": [
        "Jawaban singkat: buka Pengaturan > Aplikasi > Aplikasi terinstal (Windows 10: Aplikasi & fitur), urutkan menurut ukuran, lalu pilih Copot pemasangan. Setiap program dihapus oleh pencopotnya sendiri, dan itulah cara yang aman.",
        "Menghapus folder program secara manual meninggalkan layanan, entri startup, dan barisnya di daftar. Pencopotan yang benar pun bisa meninggalkan pengaturan dan cache di AppData."
      ],
      "keyTakeaways": [
        "Mulailah dengan pencopot bawaan program; hapus folder secara manual hanya untuk sisa-sisanya.",
        "Ukuran yang ditampilkan Windows berasal dari penginstal, jadi sebagian kasar dan sebagian kosong.",
        "Jangan menghapus Visual C++, runtime .NET, atau driver hanya karena tidak Anda kenali: program lain membutuhkannya."
      ],
      "howTo": {
        "name": "Mencopot program dengan Disk Mop di Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Buka halaman Aplikasi",
            "text": "Pilih Aplikasi di menu samping. Program terpasang ditampilkan beserta ukurannya, terbesar lebih dulu, dan tidak ada yang dicentang."
          },
          {
            "name": "Centang yang tidak dipakai",
            "text": "Periksa nama dan penerbit sebelum mencentang."
          },
          {
            "name": "Ikuti setiap pencopot",
            "text": "Tekan Copot. Setiap program membuka pencopotnya sendiri; ikuti langkahnya dan jawab Windows jika meminta izin."
          },
          {
            "name": "Periksa sisanya",
            "text": "Buka AppData & sisa file untuk melihat folder program yang sudah hilang dan cache yang bisa dibersihkan."
          }
        ]
      },
      "sections": [
        {
          "title": "Mencopot lewat Windows",
          "content": [
            "Di Windows 11 buka Pengaturan > Aplikasi > Aplikasi terinstal; di Windows 10, Pengaturan > Aplikasi > Aplikasi & fitur. Urutkan menurut ukuran, buka menu di samping program, dan pilih Copot pemasangan. Program lama juga ada di Panel Kontrol > Program dan Fitur.",
            "Dari terminal, winget list menampilkan program terpasang dan winget uninstall menghapusnya. Game dari Steam, Epic, atau Riot sebaiknya dihapus lewat peluncurnya."
          ]
        },
        {
          "title": "Apa yang tertinggal",
          "content": [
            "Banyak pencopot menyimpan pengaturan, data, dan cache di AppData agar terpakai saat dipasang ulang. Tekan Win+R lalu buka %APPDATA% atau %LOCALAPPDATA% untuk melihatnya.",
            "Hapus folder di sana hanya jika Anda yakin milik program yang mana. Jika akan memasang lagi, simpan saja."
          ]
        },
        {
          "title": "Dari satu daftar di Disk Mop",
          "content": [
            "Disk Mop untuk Windows (versi 1.1.41 atau lebih baru, diunduh dari diskmop.com) memiliki halaman Aplikasi yang mengurutkan program menurut ukuran dan menjalankan pencopotnya sendiri, beberapa sekaligus secara berurutan. Pembaruan, runtime bersama, dan driver tidak ditampilkan.",
            "Halaman AppData & sisa file menandai folder program sebagai sisa bila programnya sudah tidak terpasang dan tidak ada yang ditulis di sana selama 90 hari, jadi program yang baru dicopot hari ini mungkin belum muncul. Mencopot program mengurangi kuota gratis 1 GB; lebih dari itu perlu lisensi."
          ]
        }
      ],
      "faq": [
        {
          "question": "Bolehkah foldernya saja yang dihapus?",
          "answer": "Tidak. Windows masih mencantumkan program itu, dan layanan serta entri startup tetap ada. Gunakan pencopotnya."
        },
        {
          "question": "Bagaimana jika pencopot tidak berfungsi?",
          "answer": "Mulai ulang PC lalu coba lagi, atau pasang ulang programnya lalu copot. Microsoft juga menyediakan pemecah masalah pemasangan dan pencopotan program."
        },
        {
          "question": "Mengapa ruang kosong hampir tidak bertambah?",
          "answer": "Data program mungkin masih ada di AppData atau Dokumen, dan game sering menyimpan unduhan di pustaka peluncurnya. Periksa folder terbesar berikutnya."
        }
      ],
      "verdict": [
        "Copot dari daftar dulu, lalu lihat AppData. Beberapa program besar yang terlupakan biasanya membebaskan lebih banyak daripada ratusan file sementara kecil."
      ],
      "ctaText": "Unduh Disk Mop untuk Windows gratis"
    },
    "ko": {
      "title": "Windows에서 프로그램 제거하고 남은 파일까지 정리하는 방법",
      "metaDescription": "Windows 11·10에서 프로그램을 올바르게 제거하는 방법: 설정, 제어판, winget, 게임 런처, 그리고 AppData에 남는 폴더 찾기.",
      "subtitle": "필요한 프로그램은 그대로 두고 안 쓰는 프로그램의 공간을 되찾기",
      "intro": [
        "요약: 설정 > 앱 > 설치된 앱(Windows 10은 앱 및 기능)을 열고 크기순으로 정렬한 뒤 제거를 선택하세요. 각 프로그램이 자체 제거 프로그램으로 삭제되므로 안전합니다.",
        "프로그램 폴더를 직접 지우면 서비스, 시작 항목, 설치 목록의 항목이 남습니다. 제대로 제거해도 AppData에 설정과 캐시가 남을 수 있습니다."
      ],
      "keyTakeaways": [
        "먼저 프로그램의 제거 기능을 사용하고, 폴더 직접 삭제는 잔여 파일에만 하세요.",
        "Windows가 보여 주는 크기는 설치 프로그램이 알려 준 값이라 대략적이거나 비어 있을 수 있습니다.",
        "모른다는 이유로 Visual C++, .NET 런타임, 드라이버를 제거하지 마세요. 다른 프로그램에 필요합니다."
      ],
      "howTo": {
        "name": "Windows에서 Disk Mop으로 프로그램 제거하기",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "앱 페이지 열기",
            "text": "옆 메뉴에서 앱을 선택합니다. 설치된 프로그램이 크기와 함께 큰 순서로 표시되며 아무것도 선택되어 있지 않습니다."
          },
          {
            "name": "안 쓰는 항목 선택",
            "text": "선택하기 전에 이름과 게시자를 확인하세요."
          },
          {
            "name": "각 제거 프로그램 따라 하기",
            "text": "제거를 누릅니다. 프로그램마다 자체 제거 창이 열리면 단계를 따르고, Windows가 권한을 요청하면 응답하세요."
          },
          {
            "name": "잔여 파일 확인",
            "text": "AppData 및 잔여 파일을 열어 사라진 프로그램의 폴더와 지울 수 있는 캐시를 확인합니다."
          }
        ]
      },
      "sections": [
        {
          "title": "Windows 기본 기능으로 제거하기",
          "content": [
            "Windows 11은 설정 > 앱 > 설치된 앱, Windows 10은 설정 > 앱 > 앱 및 기능으로 이동합니다. 크기순으로 정렬하고 프로그램 옆 메뉴에서 제거를 선택하세요. 오래된 데스크톱 프로그램은 제어판 > 프로그램 및 기능에도 나옵니다.",
            "터미널에서는 winget list로 설치 목록을 보고 winget uninstall로 제거합니다. Steam, Epic, Riot 게임은 해당 런처에서 제거하는 것이 좋습니다."
          ]
        },
        {
          "title": "남는 것",
          "content": [
            "많은 제거 프로그램은 재설치에 대비해 설정, 데이터, 캐시를 AppData에 남깁니다. Win+R을 누르고 %APPDATA% 또는 %LOCALAPPDATA%를 열어 확인하세요.",
            "어느 프로그램의 것인지 확실할 때만 폴더를 삭제하세요. 다시 설치할 예정이면 남겨 두세요."
          ]
        },
        {
          "title": "Disk Mop의 한 목록에서 처리하기",
          "content": [
            "Windows용 Disk Mop(diskmop.com에서 받은 1.1.41 이상)의 앱 페이지는 프로그램을 크기순으로 보여 주고 각자의 제거 프로그램을 여러 개 이어서 실행합니다. 업데이트, 공유 런타임, 드라이버는 표시되지 않습니다.",
            "AppData 및 잔여 파일 페이지는 프로그램이 더 이상 설치되어 있지 않고 90일 동안 기록이 없는 폴더를 잔여 파일로 표시합니다. 따라서 오늘 제거한 프로그램은 바로 보이지 않을 수 있습니다. 프로그램 제거는 1GB 무료 한도에 포함되며, 그 이상은 라이선스가 필요합니다."
          ]
        }
      ],
      "faq": [
        {
          "question": "프로그램 폴더만 지우면 안 되나요?",
          "answer": "안 됩니다. Windows 목록에 계속 남고 서비스와 시작 항목도 남습니다. 제거 프로그램을 사용하세요."
        },
        {
          "question": "제거 프로그램이 작동하지 않으면?",
          "answer": "PC를 다시 시작해 재시도하거나, 재설치한 뒤 제거하세요. Microsoft의 프로그램 설치 및 제거 문제 해결사도 있습니다."
        },
        {
          "question": "제거했는데 여유 공간이 거의 안 늘어난 이유는?",
          "answer": "데이터가 AppData나 문서에 남아 있을 수 있고, 게임은 런처 라이브러리에 다운로드를 보관하는 경우가 많습니다. 다음으로 큰 폴더를 확인하세요."
        }
      ],
      "verdict": [
        "먼저 목록에서 제거하고 그다음 AppData를 살펴보세요. 잊고 있던 큰 프로그램 몇 개가 작은 임시 파일 수백 개보다 효과가 큽니다."
      ],
      "ctaText": "Windows용 Disk Mop 무료 다운로드"
    },
    "pl": {
      "title": "Jak odinstalować programy w Windows i usunąć to, co po nich zostaje",
      "metaDescription": "Prawidłowe odinstalowywanie w Windows 11 i 10: Ustawienia, Panel sterowania, winget i launchery gier, a potem foldery pozostałe w AppData.",
      "subtitle": "Odzyskaj miejsce po nieużywanych programach, nie psując potrzebnych",
      "intro": [
        "W skrócie: otwórz Ustawienia > Aplikacje > Zainstalowane aplikacje (Windows 10: Aplikacje i funkcje), posortuj według rozmiaru i wybierz Odinstaluj. Każdy program usuwa wtedy własny deinstalator i to jest bezpieczna droga.",
        "Ręczne skasowanie folderu programu zostawia usługi, wpisy autostartu i pozycję na liście. Nawet poprawna deinstalacja może zostawić ustawienia i pamięć podręczną w AppData."
      ],
      "keyTakeaways": [
        "Zacznij od deinstalatora programu; foldery kasuj ręcznie tylko w przypadku pozostałości.",
        "Rozmiary pokazywane przez Windows pochodzą z instalatorów, więc część jest przybliżona, a części brakuje.",
        "Nie usuwaj Visual C++, środowisk .NET ani sterowników tylko dlatego, że ich nie znasz: potrzebują ich inne programy."
      ],
      "howTo": {
        "name": "Odinstalowywanie programów z Disk Mop w Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Otwórz stronę Aplikacje",
            "text": "Wybierz Aplikacje w menu bocznym. Zainstalowane programy są wymienione z rozmiarem, od największych, i nic nie jest zaznaczone."
          },
          {
            "name": "Zaznacz nieużywane",
            "text": "Przed zaznaczeniem sprawdź nazwę i wydawcę."
          },
          {
            "name": "Przejdź przez każdy deinstalator",
            "text": "Naciśnij Odinstaluj. Każdy program otwiera własny deinstalator; wykonaj jego kroki i odpowiedz Windows, jeśli poprosi o zgodę."
          },
          {
            "name": "Sprawdź pozostałości",
            "text": "Otwórz AppData i pozostałości, aby zobaczyć foldery usuniętych programów i pamięć podręczną do wyczyszczenia."
          }
        ]
      },
      "sections": [
        {
          "title": "Odinstalowywanie narzędziami Windows",
          "content": [
            "W Windows 11 przejdź do Ustawienia > Aplikacje > Zainstalowane aplikacje, w Windows 10 do Ustawienia > Aplikacje > Aplikacje i funkcje. Posortuj według rozmiaru, otwórz menu obok programu i wybierz Odinstaluj. Starsze programy są też w Panelu sterowania > Programy i funkcje.",
            "W terminalu winget list pokazuje zainstalowane programy, a winget uninstall usuwa wybrany. Gry ze Steam, Epic lub Riot najlepiej usuwać w ich launcherach."
          ]
        },
        {
          "title": "Co zostaje",
          "content": [
            "Wiele deinstalatorów zostawia ustawienia, dane i pamięć podręczną w AppData, aby przydały się po ponownej instalacji. Naciśnij Win+R i otwórz %APPDATA% lub %LOCALAPPDATA%, aby zajrzeć.",
            "Kasuj tam folder tylko wtedy, gdy wiesz, do jakiego programu należy. Jeśli planujesz reinstalację, zachowaj go."
          ]
        },
        {
          "title": "Wszystko z jednej listy w Disk Mop",
          "content": [
            "Disk Mop dla Windows (wersja 1.1.41 lub nowsza, pobrana z diskmop.com) ma stronę Aplikacje, która wymienia programy według rozmiaru i uruchamia ich własne deinstalatory, także kilka po kolei. Aktualizacje, wspólne środowiska i sterowniki nie są wymieniane.",
            "Strona AppData i pozostałości oznacza folder programu jako pozostałość, gdy program nie jest już zainstalowany i od 90 dni nic tam nie zapisano, więc program usunięty dzisiaj może nie pojawić się od razu. Usuwanie programów liczy się do darmowego limitu 1 GB; powyżej potrzebna jest licencja."
          ]
        }
      ],
      "faq": [
        {
          "question": "Czy mogę po prostu skasować folder programu?",
          "answer": "Nie. Windows nadal będzie go wymieniać, a usługi i wpisy autostartu zostaną. Użyj deinstalatora."
        },
        {
          "question": "Co jeśli deinstalator nie działa?",
          "answer": "Uruchom komputer ponownie i spróbuj jeszcze raz albo zainstaluj program ponownie i go odinstaluj. Microsoft udostępnia też narzędzie do rozwiązywania problemów z instalacją i odinstalowywaniem."
        },
        {
          "question": "Dlaczego wolnego miejsca prawie nie przybyło?",
          "answer": "Dane programu mogą nadal być w AppData lub Dokumentach, a gry często trzymają pobrane pliki w bibliotece launchera. Sprawdź następnie największe foldery."
        }
      ],
      "verdict": [
        "Najpierw odinstaluj z listy, potem zajrzyj do AppData. Kilka zapomnianych dużych programów zwalnia zwykle więcej niż setki małych plików tymczasowych."
      ],
      "ctaText": "Pobierz Disk Mop dla Windows za darmo"
    },
    "ro": {
      "title": "Cum dezinstalezi programe în Windows și ștergi ce rămâne în urmă",
      "metaDescription": "Dezinstalează corect în Windows 11 și 10: Setări, Panou de control, winget și lansatoarele de jocuri, apoi găsește folderele rămase în AppData.",
      "subtitle": "Recuperează spațiul de la programele nefolosite fără să le strici pe cele necesare",
      "intro": [
        "Pe scurt: deschide Setări > Aplicații > Aplicații instalate (Windows 10: Aplicații și caracteristici), sortează după dimensiune și alege Dezinstalare. Fiecare program este eliminat de propriul dezinstalator, iar aceasta este calea sigură.",
        "Ștergerea manuală a folderului unui program lasă în urmă serviciile, intrările de pornire și rândul din listă. Chiar și o dezinstalare corectă poate lăsa setări și cache în AppData."
      ],
      "keyTakeaways": [
        "Începe cu dezinstalatorul programului; șterge foldere manual doar pentru resturi.",
        "Dimensiunile afișate de Windows vin de la programele de instalare: unele sunt aproximative, altele lipsesc.",
        "Nu elimina Visual C++, componentele .NET sau driverele doar pentru că nu le recunoști: alte programe au nevoie de ele."
      ],
      "howTo": {
        "name": "Dezinstalarea programelor cu Disk Mop în Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Deschide pagina Aplicații",
            "text": "Alege Aplicații din meniul lateral. Programele instalate apar cu dimensiunea, cele mai mari primele, și nimic nu este bifat."
          },
          {
            "name": "Bifează ce nu mai folosești",
            "text": "Verifică numele și editorul înainte de a bifa."
          },
          {
            "name": "Parcurge fiecare dezinstalator",
            "text": "Apasă Dezinstalează. Fiecare program își deschide dezinstalatorul; urmează pașii și răspunde Windows dacă cere permisiune."
          },
          {
            "name": "Verifică resturile",
            "text": "Deschide AppData și resturi ca să vezi folderele programelor dispărute și cache-urile care pot fi golite."
          }
        ]
      },
      "sections": [
        {
          "title": "Dezinstalare din Windows",
          "content": [
            "În Windows 11 mergi la Setări > Aplicații > Aplicații instalate; în Windows 10, la Setări > Aplicații > Aplicații și caracteristici. Sortează după dimensiune, deschide meniul de lângă program și alege Dezinstalare. Programele mai vechi apar și în Panou de control > Programe și caracteristici.",
            "Din terminal, winget list arată programele instalate, iar winget uninstall elimină unul. Jocurile din Steam, Epic sau Riot se elimină cel mai bine din lansatorul lor."
          ]
        },
        {
          "title": "Ce rămâne în urmă",
          "content": [
            "Multe dezinstalatoare păstrează setările, datele și cache-ul în AppData pentru o eventuală reinstalare. Apasă Win+R și deschide %APPDATA% sau %LOCALAPPDATA% ca să verifici.",
            "Șterge un folder de acolo doar dacă știi sigur cărui program îi aparține. Dacă vei reinstala, păstrează-l."
          ]
        },
        {
          "title": "Totul dintr-o singură listă în Disk Mop",
          "content": [
            "Disk Mop pentru Windows (versiunea 1.1.41 sau mai nouă, descărcată de pe diskmop.com) are pagina Aplicații, care listează programele după dimensiune și le pornește propriile dezinstalatoare, mai multe pe rând. Actualizările, componentele partajate și driverele nu sunt listate.",
            "Pagina AppData și resturi marchează folderul unui program ca rest când programul nu mai este instalat și nu s-a scris nimic acolo de 90 de zile, așa că un program eliminat azi poate să nu apară imediat. Dezinstalarea programelor se scade din cota gratuită de 1 GB; peste ea este nevoie de licență."
          ]
        }
      ],
      "faq": [
        {
          "question": "Pot șterge doar folderul programului?",
          "answer": "Nu. Windows îl afișează în continuare, iar serviciile și intrările de pornire rămân. Folosește dezinstalatorul."
        },
        {
          "question": "Ce fac dacă dezinstalatorul nu merge?",
          "answer": "Repornește calculatorul și încearcă din nou sau reinstalează programul și apoi dezinstalează-l. Microsoft oferă și un instrument de depanare pentru instalare și dezinstalare."
        },
        {
          "question": "De ce spațiul liber abia s-a schimbat?",
          "answer": "Datele programului pot fi încă în AppData sau Documente, iar jocurile păstrează adesea descărcările în biblioteca lansatorului. Verifică apoi folderele cele mai mari."
        }
      ],
      "verdict": [
        "Dezinstalează mai întâi din listă, apoi uită-te în AppData. Câteva programe mari uitate eliberează de obicei mai mult decât sute de fișiere temporare mici."
      ],
      "ctaText": "Descarcă gratuit Disk Mop pentru Windows"
    },
    "ru": {
      "title": "Как удалить программы в Windows и убрать то, что после них остаётся",
      "metaDescription": "Правильное удаление программ в Windows 11 и 10: Параметры, Панель управления, winget и игровые лаунчеры, а затем поиск остатков в AppData.",
      "subtitle": "Освободите место от ненужных программ, не ломая нужные",
      "intro": [
        "Коротко: откройте «Параметры» > «Приложения» > «Установленные приложения» (в Windows 10 — «Приложения и возможности»), отсортируйте по размеру и выберите «Удалить». Каждая программа удаляется своим деинсталлятором — это безопасный путь.",
        "Если удалить папку программы вручную, останутся службы, записи автозагрузки и строка в списке. Даже после правильного удаления в AppData могут остаться настройки и кэш."
      ],
      "keyTakeaways": [
        "Начинайте с деинсталлятора программы; папки вручную удаляйте только для остатков.",
        "Размеры, которые показывает Windows, берутся из установщиков: часть приблизительна, часть отсутствует.",
        "Не удаляйте Visual C++, среды .NET и драйверы только потому, что они вам незнакомы: они нужны другим программам."
      ],
      "howTo": {
        "name": "Удаление программ с помощью Disk Mop в Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Откройте страницу «Программы»",
            "text": "Выберите «Программы» в боковом меню. Установленные программы показаны с размером, сначала самые большие, и ничего не отмечено."
          },
          {
            "name": "Отметьте ненужное",
            "text": "Перед отметкой проверьте название и издателя."
          },
          {
            "name": "Пройдите каждый деинсталлятор",
            "text": "Нажмите «Удалить». Каждая программа открывает свой деинсталлятор; следуйте его шагам и ответьте Windows, если она запросит разрешение."
          },
          {
            "name": "Проверьте остатки",
            "text": "Откройте «AppData и остатки», чтобы увидеть папки удалённых программ и кэш, который можно очистить."
          }
        ]
      },
      "sections": [
        {
          "title": "Удаление средствами Windows",
          "content": [
            "В Windows 11 откройте «Параметры» > «Приложения» > «Установленные приложения», в Windows 10 — «Параметры» > «Приложения» > «Приложения и возможности». Отсортируйте по размеру, откройте меню рядом с программой и выберите «Удалить». Старые программы есть также в «Панели управления» > «Программы и компоненты».",
            "В терминале winget list показывает установленные программы, а winget uninstall удаляет выбранную. Игры из Steam, Epic и Riot лучше удалять в их лаунчерах."
          ]
        },
        {
          "title": "Что остаётся",
          "content": [
            "Многие деинсталляторы оставляют настройки, данные и кэш в AppData, чтобы они пригодились при повторной установке. Нажмите Win+R и откройте %APPDATA% или %LOCALAPPDATA%, чтобы посмотреть.",
            "Удаляйте там папку, только если точно знаете, какой программе она принадлежит. Если собираетесь переустановить, оставьте её."
          ]
        },
        {
          "title": "Всё из одного списка в Disk Mop",
          "content": [
            "В Disk Mop для Windows (версия 1.1.41 и новее, скачанная с diskmop.com) есть страница «Программы»: она показывает программы по размеру и запускает их деинсталляторы, в том числе несколько подряд. Обновления, общие компоненты и драйверы не показываются.",
            "Страница «AppData и остатки» считает папку программы остатком, если программа больше не установлена и в папку 90 дней ничего не записывали, поэтому удалённая сегодня программа может появиться не сразу. Удаление программ расходует бесплатный лимит 1 ГБ; сверх него нужна лицензия."
          ]
        }
      ],
      "faq": [
        {
          "question": "Можно просто удалить папку программы?",
          "answer": "Нет. Windows продолжит показывать программу, а службы и записи автозагрузки останутся. Используйте деинсталлятор."
        },
        {
          "question": "Что делать, если деинсталлятор не работает?",
          "answer": "Перезагрузите компьютер и повторите или переустановите программу и удалите её. У Microsoft есть и средство устранения неполадок установки и удаления программ."
        },
        {
          "question": "Почему свободного места почти не прибавилось?",
          "answer": "Данные программы могут оставаться в AppData или «Документах», а игры часто хранят загрузки в библиотеке лаунчера. Проверьте затем самые большие папки."
        }
      ],
      "verdict": [
        "Сначала удалите программы из списка, затем загляните в AppData. Несколько забытых крупных программ обычно дают больше, чем сотни мелких временных файлов."
      ],
      "ctaText": "Скачать Disk Mop для Windows бесплатно"
    },
    "th": {
      "title": "วิธีถอนการติดตั้งโปรแกรมบน Windows และลบสิ่งที่ตกค้าง",
      "metaDescription": "ถอนการติดตั้งบน Windows 11 และ 10 อย่างถูกวิธี: การตั้งค่า แผงควบคุม winget และตัวเปิดเกม แล้วค้นหาโฟลเดอร์ที่ค้างใน AppData",
      "subtitle": "คืนพื้นที่จากโปรแกรมที่ไม่ได้ใช้โดยไม่ทำให้โปรแกรมที่จำเป็นเสียหาย",
      "intro": [
        "สรุป: เปิด การตั้งค่า > แอป > แอปที่ติดตั้ง (Windows 10: แอปและคุณลักษณะ) เรียงตามขนาดแล้วเลือกถอนการติดตั้ง โปรแกรมแต่ละตัวจะถูกลบด้วยตัวถอนการติดตั้งของตัวเอง ซึ่งเป็นวิธีที่ปลอดภัย",
        "การลบโฟลเดอร์โปรแกรมด้วยมือจะทิ้งบริการ รายการเริ่มต้นระบบ และชื่อในรายการไว้ แม้ถอนการติดตั้งถูกวิธีก็อาจเหลือการตั้งค่าและแคชใน AppData"
      ],
      "keyTakeaways": [
        "เริ่มจากตัวถอนการติดตั้งของโปรแกรมก่อน ลบโฟลเดอร์ด้วยมือเฉพาะไฟล์ตกค้าง",
        "ขนาดที่ Windows แสดงมาจากตัวติดตั้ง บางรายการจึงเป็นค่าประมาณและบางรายการไม่มี",
        "อย่าลบ Visual C++ รันไทม์ .NET หรือไดรเวอร์เพียงเพราะไม่รู้จัก เพราะโปรแกรมอื่นต้องใช้"
      ],
      "howTo": {
        "name": "ถอนการติดตั้งโปรแกรมด้วย Disk Mop บน Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "เปิดหน้าแอปพลิเคชัน",
            "text": "เลือกแอปพลิเคชันในเมนูด้านข้าง โปรแกรมที่ติดตั้งจะแสดงพร้อมขนาด เรียงจากใหญ่สุด และยังไม่มีรายการใดถูกเลือก"
          },
          {
            "name": "เลือกสิ่งที่ไม่ใช้แล้ว",
            "text": "ตรวจชื่อและผู้เผยแพร่ก่อนเลือก"
          },
          {
            "name": "ทำตามตัวถอนการติดตั้งแต่ละตัว",
            "text": "กดถอนการติดตั้ง โปรแกรมแต่ละตัวจะเปิดตัวถอนการติดตั้งของตัวเอง ทำตามขั้นตอนและตอบ Windows หากขออนุญาต"
          },
          {
            "name": "ตรวจไฟล์ตกค้าง",
            "text": "เปิด AppData และไฟล์ตกค้าง เพื่อดูโฟลเดอร์ของโปรแกรมที่ถูกลบไปแล้วและแคชที่ล้างได้"
          }
        ]
      },
      "sections": [
        {
          "title": "ถอนการติดตั้งด้วย Windows",
          "content": [
            "ใน Windows 11 ไปที่ การตั้งค่า > แอป > แอปที่ติดตั้ง ส่วน Windows 10 ไปที่ การตั้งค่า > แอป > แอปและคุณลักษณะ เรียงตามขนาด เปิดเมนูข้างโปรแกรมแล้วเลือกถอนการติดตั้ง โปรแกรมรุ่นเก่ายังอยู่ใน แผงควบคุม > โปรแกรมและคุณลักษณะ",
            "ในเทอร์มินัล winget list แสดงโปรแกรมที่ติดตั้ง และ winget uninstall ใช้ลบ เกมจาก Steam, Epic หรือ Riot ควรลบจากตัวเปิดเกมนั้น"
          ]
        },
        {
          "title": "สิ่งที่ตกค้าง",
          "content": [
            "ตัวถอนการติดตั้งจำนวนมากเก็บการตั้งค่า ข้อมูล และแคชไว้ใน AppData เผื่อติดตั้งใหม่ กด Win+R แล้วเปิด %APPDATA% หรือ %LOCALAPPDATA% เพื่อดู",
            "ลบโฟลเดอร์ในนั้นเฉพาะเมื่อแน่ใจว่าเป็นของโปรแกรมใด หากจะติดตั้งใหม่ให้เก็บไว้"
          ]
        },
        {
          "title": "ทำจากรายการเดียวใน Disk Mop",
          "content": [
            "Disk Mop สำหรับ Windows (เวอร์ชัน 1.1.41 ขึ้นไป ดาวน์โหลดจาก diskmop.com) มีหน้าแอปพลิเคชันที่เรียงโปรแกรมตามขนาดและเรียกตัวถอนการติดตั้งของแต่ละโปรแกรม ทำต่อเนื่องได้หลายตัว ไม่แสดงอัปเดต รันไทม์ที่ใช้ร่วมกัน และไดรเวอร์",
            "หน้า AppData และไฟล์ตกค้างจะถือว่าโฟลเดอร์เป็นไฟล์ตกค้างเมื่อโปรแกรมไม่ได้ติดตั้งแล้วและไม่มีการเขียนข้อมูลมา 90 วัน โปรแกรมที่เพิ่งลบวันนี้จึงอาจยังไม่แสดง การถอนการติดตั้งจะหักจากโควตาฟรี 1 GB หากเกินต้องมีใบอนุญาต"
          ]
        }
      ],
      "faq": [
        {
          "question": "ลบแค่โฟลเดอร์โปรแกรมได้ไหม",
          "answer": "ไม่ได้ Windows ยังแสดงโปรแกรมนั้น บริการและรายการเริ่มต้นระบบก็ยังอยู่ ให้ใช้ตัวถอนการติดตั้ง"
        },
        {
          "question": "ถ้าตัวถอนการติดตั้งไม่ทำงานล่ะ",
          "answer": "รีสตาร์ตเครื่องแล้วลองใหม่ หรือติดตั้งซ้ำแล้วค่อยถอน Microsoft ยังมีเครื่องมือแก้ปัญหาการติดตั้งและถอนการติดตั้งโปรแกรม"
        },
        {
          "question": "ทำไมพื้นที่ว่างแทบไม่เพิ่ม",
          "answer": "ข้อมูลของโปรแกรมอาจยังอยู่ใน AppData หรือเอกสาร และเกมมักเก็บไฟล์ดาวน์โหลดไว้ในคลังของตัวเปิดเกม ให้ตรวจโฟลเดอร์ที่ใหญ่ที่สุดต่อ"
        }
      ],
      "verdict": [
        "ถอนการติดตั้งจากรายการก่อน แล้วค่อยดู AppData โปรแกรมใหญ่ที่ลืมไปเพียงไม่กี่ตัวมักคืนพื้นที่ได้มากกว่าไฟล์ชั่วคราวเล็ก ๆ นับร้อย"
      ],
      "ctaText": "ดาวน์โหลด Disk Mop สำหรับ Windows ฟรี"
    },
    "vi": {
      "title": "Cách gỡ cài đặt chương trình trên Windows và xóa những gì còn sót",
      "metaDescription": "Gỡ chương trình đúng cách trên Windows 11 và 10: Cài đặt, Control Panel, winget, trình khởi chạy game, rồi tìm thư mục còn sót trong AppData.",
      "subtitle": "Lấy lại dung lượng từ chương trình không dùng mà không làm hỏng thứ cần thiết",
      "intro": [
        "Ngắn gọn: mở Cài đặt > Ứng dụng > Ứng dụng đã cài đặt (Windows 10: Ứng dụng & tính năng), sắp xếp theo kích thước và chọn Gỡ cài đặt. Mỗi chương trình được gỡ bằng trình gỡ riêng của nó, đó là cách an toàn.",
        "Xóa tay thư mục chương trình sẽ để lại dịch vụ, mục khởi động và dòng trong danh sách. Ngay cả khi gỡ đúng cách, AppData vẫn có thể còn cài đặt và bộ nhớ đệm."
      ],
      "keyTakeaways": [
        "Hãy bắt đầu bằng trình gỡ của chương trình; chỉ xóa thư mục bằng tay với phần còn sót.",
        "Kích thước Windows hiển thị lấy từ trình cài đặt nên có mục chỉ gần đúng, có mục để trống.",
        "Đừng gỡ Visual C++, .NET runtime hay trình điều khiển chỉ vì bạn không biết chúng: chương trình khác cần chúng."
      ],
      "howTo": {
        "name": "Gỡ chương trình bằng Disk Mop trên Windows",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Mở trang Ứng dụng",
            "text": "Chọn Ứng dụng ở menu bên. Các chương trình đã cài được liệt kê kèm kích thước, lớn nhất trước, và chưa mục nào được đánh dấu."
          },
          {
            "name": "Đánh dấu thứ không còn dùng",
            "text": "Kiểm tra tên và nhà phát hành trước khi đánh dấu."
          },
          {
            "name": "Làm theo từng trình gỡ",
            "text": "Nhấn Gỡ cài đặt. Mỗi chương trình mở trình gỡ riêng; làm theo các bước và trả lời Windows nếu được hỏi quyền."
          },
          {
            "name": "Kiểm tra phần còn sót",
            "text": "Mở AppData & tệp còn sót để xem thư mục của chương trình đã gỡ và bộ nhớ đệm có thể dọn."
          }
        ]
      },
      "sections": [
        {
          "title": "Gỡ bằng chính Windows",
          "content": [
            "Trên Windows 11 vào Cài đặt > Ứng dụng > Ứng dụng đã cài đặt; trên Windows 10 vào Cài đặt > Ứng dụng > Ứng dụng & tính năng. Sắp xếp theo kích thước, mở menu cạnh chương trình và chọn Gỡ cài đặt. Chương trình cũ còn có trong Control Panel > Programs and Features.",
            "Trong terminal, winget list hiển thị chương trình đã cài và winget uninstall gỡ một chương trình. Game cài qua Steam, Epic hay Riot nên gỡ ngay trong trình khởi chạy."
          ]
        },
        {
          "title": "Những gì còn lại",
          "content": [
            "Nhiều trình gỡ giữ cài đặt, dữ liệu và bộ nhớ đệm trong AppData để dùng lại khi cài lại. Nhấn Win+R rồi mở %APPDATA% hoặc %LOCALAPPDATA% để xem.",
            "Chỉ xóa thư mục ở đó khi chắc chắn nó thuộc chương trình nào. Nếu định cài lại, hãy giữ lại."
          ]
        },
        {
          "title": "Làm từ một danh sách trong Disk Mop",
          "content": [
            "Disk Mop cho Windows (phiên bản 1.1.41 trở lên, tải từ diskmop.com) có trang Ứng dụng liệt kê chương trình theo kích thước và chạy trình gỡ riêng của chúng, có thể gỡ nhiều cái liên tiếp. Bản cập nhật, runtime dùng chung và trình điều khiển không được liệt kê.",
            "Trang AppData & tệp còn sót đánh dấu thư mục của một chương trình là còn sót khi chương trình không còn được cài và 90 ngày không có gì được ghi vào đó, nên chương trình vừa gỡ hôm nay có thể chưa hiện ngay. Việc gỡ chương trình được tính vào hạn mức miễn phí 1 GB; vượt quá thì cần giấy phép."
          ]
        }
      ],
      "faq": [
        {
          "question": "Chỉ xóa thư mục chương trình được không?",
          "answer": "Không. Windows vẫn liệt kê chương trình, dịch vụ và mục khởi động vẫn còn. Hãy dùng trình gỡ."
        },
        {
          "question": "Nếu trình gỡ không chạy thì sao?",
          "answer": "Khởi động lại máy rồi thử lại, hoặc cài lại chương trình rồi gỡ. Microsoft cũng có công cụ khắc phục sự cố cài đặt và gỡ chương trình."
        },
        {
          "question": "Vì sao dung lượng trống hầu như không đổi?",
          "answer": "Dữ liệu của chương trình có thể vẫn ở AppData hoặc Tài liệu, còn game thường giữ tệp tải về trong thư viện của trình khởi chạy. Hãy kiểm tra các thư mục lớn nhất."
        }
      ],
      "verdict": [
        "Gỡ từ danh sách trước, rồi xem AppData. Vài chương trình lớn bị bỏ quên thường giải phóng nhiều hơn hàng trăm tệp tạm nhỏ."
      ],
      "ctaText": "Tải Disk Mop cho Windows miễn phí"
    },
    "zh-Hans": {
      "title": "如何在 Windows 上卸载程序并清除残留",
      "metaDescription": "在 Windows 11 和 10 上正确卸载程序：设置、控制面板、winget 和游戏启动器，然后找出 AppData 中遗留的文件夹。",
      "subtitle": "腾出闲置程序占用的空间，同时不破坏需要的程序",
      "intro": [
        "简单来说：打开“设置 > 应用 > 已安装的应用”（Windows 10 为“应用和功能”），按大小排序后选择卸载。这样每个程序都由自带的卸载程序删除，这是安全的做法。",
        "手动删除程序文件夹会留下服务、启动项和列表中的条目。即使正确卸载，AppData 里也可能留下设置和缓存。"
      ],
      "keyTakeaways": [
        "先用程序自带的卸载程序；只有残留文件才手动删除文件夹。",
        "Windows 显示的大小来自安装程序，有的只是大概值，有的缺失。",
        "不要因为不认识就删除 Visual C++、.NET 运行库或驱动：其他程序需要它们。"
      ],
      "howTo": {
        "name": "在 Windows 上用 Disk Mop 卸载程序",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "打开“应用程序”页面",
            "text": "在侧边菜单选择“应用程序”。已安装的程序按大小从大到小列出，默认不勾选任何项。"
          },
          {
            "name": "勾选不再使用的程序",
            "text": "勾选前先核对名称和发布者。"
          },
          {
            "name": "按照每个卸载程序操作",
            "text": "点击“卸载”。每个程序会打开自己的卸载程序；按步骤操作，Windows 请求权限时予以回应。"
          },
          {
            "name": "检查残留",
            "text": "打开“AppData 与残留文件”，查看已删除程序的文件夹和可清理的缓存。"
          }
        ]
      },
      "sections": [
        {
          "title": "用 Windows 自带功能卸载",
          "content": [
            "Windows 11 进入“设置 > 应用 > 已安装的应用”；Windows 10 进入“设置 > 应用 > 应用和功能”。按大小排序，打开程序旁的菜单并选择卸载。较早的桌面程序也列在“控制面板 > 程序和功能”中。",
            "在终端中，winget list 显示已安装程序，winget uninstall 卸载其中一个。通过 Steam、Epic 或 Riot 安装的游戏最好在其启动器中删除。"
          ]
        },
        {
          "title": "会留下什么",
          "content": [
            "许多卸载程序会把设置、数据和缓存保留在 AppData 中，以便重装后继续使用。按 Win+R 打开 %APPDATA% 或 %LOCALAPPDATA% 即可查看。",
            "只有确定文件夹属于哪个程序时才删除。如果打算重装，请保留。"
          ]
        },
        {
          "title": "在 Disk Mop 的一个列表中完成",
          "content": [
            "Windows 版 Disk Mop（从 diskmop.com 下载的 1.1.41 或更高版本）的“应用程序”页面按大小列出程序，并运行各自的卸载程序，可连续卸载多个。更新、共享运行库和驱动不会列出。",
            "当程序已不再安装且文件夹 90 天内没有写入时，“AppData 与残留文件”页面才会把它标记为残留，因此今天卸载的程序可能不会立即出现。卸载程序计入 1 GB 的免费额度；超出部分需要许可证。"
          ]
        }
      ],
      "faq": [
        {
          "question": "直接删除程序文件夹可以吗？",
          "answer": "不可以。Windows 仍会列出该程序，服务和启动项也会保留。请使用卸载程序。"
        },
        {
          "question": "卸载程序无法运行怎么办？",
          "answer": "重启电脑后再试，或重新安装后再卸载。Microsoft 还提供程序安装和卸载疑难解答工具。"
        },
        {
          "question": "为什么卸载后可用空间几乎没变？",
          "answer": "程序数据可能还在 AppData 或“文档”中，游戏也常把下载内容保留在启动器的库里。接下来请检查最大的文件夹。"
        }
      ],
      "verdict": [
        "先从列表中卸载，再查看 AppData。几个被遗忘的大程序通常比数百个小临时文件更能腾出空间。"
      ],
      "ctaText": "免费下载 Windows 版 Disk Mop"
    }
  }
};

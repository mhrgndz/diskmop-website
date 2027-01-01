import type { Article } from "../types";

export const deleteLocalAiModels: Article = {
  "slug": "delete-local-ai-models",
  "type": "guide",
  "category": "Mac Tips",
  "date": "2027-01-01",
  "updated": "2027-01-01",
  "readingTime": 5,
  "content": {
    "en": {
      "title": "Where Ollama and LM Studio Store Models, and How to Delete Them",
      "metaDescription": "Local AI models can take tens of gigabytes. Find where Ollama, LM Studio and Hugging Face keep them on Mac and Windows, delete them safely and clear node_modules.",
      "subtitle": "Reclaim the space taken by downloaded AI models and old project dependencies",
      "intro": [
        "Short answer: Ollama stores models in the .ollama/models folder in your home directory, LM Studio in .lmstudio/models and Hugging Face in .cache/huggingface/hub. One model can take anything from a few gigabytes to tens of gigabytes.",
        "These folders are hidden, so models you tried once are easy to forget. The same goes for the node_modules folders of projects you no longer work on."
      ],
      "keyTakeaways": [
        "Use each tool’s own command to delete a model where you can: ollama rm, the My Models screen in LM Studio, or the hf cache commands.",
        "Do not delete files inside Ollama’s blobs folder by hand: several models can share one file.",
        "node_modules can be recreated with npm install as long as package.json and the lock file remain."
      ],
      "dataTable": {
        "caption": "Default locations of local AI models and project dependencies",
        "columns": [
          "Tool",
          "On Mac",
          "On Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (older versions)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "Inside each project folder",
            "Inside each project folder"
          ]
        ]
      },
      "howTo": {
        "name": "Remove unused AI models and node_modules with Disk Mop on Mac",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Open the tab",
            "text": "Choose Large & duplicate files, then the AI & developer tab."
          },
          {
            "name": "Start the search",
            "text": "Disk Mop lists models and node_modules folders with their size and when they last changed. Nothing is ticked."
          },
          {
            "name": "Tick what you no longer use",
            "text": "Check the name of each model and project before ticking it."
          },
          {
            "name": "Move to Trash",
            "text": "Move the ticked items to the Trash, then empty the Trash to free the space."
          }
        ]
      },
      "sections": [
        {
          "title": "Why Local AI Takes So Much Space",
          "content": [
            "A language model is a very large file of weights. Each new size or quantization you try is another full download.",
            "Because the folders start with a dot or sit under a cache folder, Finder and File Explorer hide them by default, and the space shows up only as unexplained storage."
          ]
        },
        {
          "title": "Deleting Models With Their Own Tools",
          "content": [
            "For Ollama run ollama list to see your models and ollama rm followed by the name to remove one. In LM Studio open My Models and delete from there. For Hugging Face, recent versions of the command line tool offer hf cache ls and hf cache rm; check hf cache --help for your version.",
            "If you moved the storage with OLLAMA_MODELS, HF_HOME or a setting in LM Studio, look in that folder instead."
          ]
        },
        {
          "title": "Clearing Old node_modules",
          "content": [
            "Every JavaScript project keeps its own copy of its dependencies, often hundreds of megabytes. The command npx npkill lists them on Mac and Windows and lets you delete them one by one.",
            "Delete them only in projects you are not running now. Run npm install, or your package manager’s equivalent, when you return."
          ]
        },
        {
          "title": "Seeing Everything in One List on Mac",
          "content": [
            "Disk Mop for Mac (version 1.1.22 or later, downloaded from diskmop.com) gathers LM Studio, Hugging Face and Ollama models and project node_modules folders in the AI & developer tab.",
            "It looks in the default model folders only, keeps Ollama files that another model still uses, and does not search other disks or network shares."
          ]
        }
      ],
      "faq": [
        {
          "question": "Is it safe to delete downloaded AI models?",
          "answer": "Yes, if you can download them again. Keep copies of models you trained or converted yourself and of any that are no longer published."
        },
        {
          "question": "Why did removing a small Ollama model free little space?",
          "answer": "Models built on the same base share files. The shared file stays until the last model using it is removed."
        },
        {
          "question": "Will deleting node_modules break my project?",
          "answer": "Your code is untouched. The project will not run until you install the dependencies again."
        },
        {
          "question": "Why is the disk still full after moving models to the Trash?",
          "answer": "Files in the Trash still use space. Empty the Trash to get it back."
        }
      ],
      "verdict": [
        "Check the three model folders first, then your old projects. Removing what you can download again is usually the quickest way to win back tens of gigabytes on a developer machine."
      ],
      "ctaText": "Download Disk Mop for Mac free"
    },
    "tr": {
      "title": "Ollama ve LM Studio Modelleri Nerede Saklanır, Nasıl Silinir?",
      "metaDescription": "Yerel yapay zekâ modelleri onlarca GB yer kaplayabilir. Ollama, LM Studio ve Hugging Face klasörlerini Mac ve Windows'ta bulun, güvenle silin, node_modules temizleyin.",
      "subtitle": "İndirilmiş yapay zekâ modellerinin ve eski proje bağımlılıklarının kapladığı yeri geri alın",
      "intro": [
        "Kısa cevap: Ollama modelleri ev klasörünüzdeki .ollama/models içinde, LM Studio .lmstudio/models içinde, Hugging Face ise .cache/huggingface/hub içinde saklar. Tek bir model birkaç gigabayttan onlarca gigabayta kadar yer tutabilir.",
        "Bu klasörler gizlidir, bu yüzden bir kez denediğiniz modeller kolayca unutulur. Artık çalışmadığınız projelerin node_modules klasörleri de öyle."
      ],
      "keyTakeaways": [
        "Mümkünse modeli aracın kendi komutuyla silin: ollama rm, LM Studio'daki My Models ekranı ya da hf cache komutları.",
        "Ollama'nın blobs klasöründeki dosyaları elle silmeyin: birkaç model aynı dosyayı paylaşabilir.",
        "package.json ve kilit dosyası durduğu sürece node_modules, npm install ile yeniden oluşturulur."
      ],
      "dataTable": {
        "caption": "Yerel yapay zekâ modellerinin ve proje bağımlılıklarının varsayılan konumları",
        "columns": [
          "Araç",
          "Mac'te",
          "Windows'ta"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (eski sürümler)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "Her proje klasörünün içinde",
            "Her proje klasörünün içinde"
          ]
        ]
      },
      "howTo": {
        "name": "Mac'te Disk Mop ile kullanılmayan modelleri ve node_modules klasörlerini kaldırma",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Sekmeyi açın",
            "text": "Büyük ve kopya dosyalar'ı, ardından Yapay zekâ ve geliştirici sekmesini seçin."
          },
          {
            "name": "Aramayı başlatın",
            "text": "Disk Mop modelleri ve node_modules klasörlerini boyutu ve son değişme zamanıyla listeler. Hiçbiri işaretli gelmez."
          },
          {
            "name": "Kullanmadıklarınızı işaretleyin",
            "text": "İşaretlemeden önce her modelin ve projenin adına bakın."
          },
          {
            "name": "Çöp Kutusu'na taşıyın",
            "text": "İşaretlileri Çöp Kutusu'na taşıyın, yeri açmak için Çöp Kutusu'nu boşaltın."
          }
        ]
      },
      "sections": [
        {
          "title": "Yerel Yapay Zekâ Neden Bu Kadar Yer Kaplar",
          "content": [
            "Dil modeli çok büyük bir ağırlık dosyasıdır. Denediğiniz her yeni boyut ya da nicemleme ayrı bir tam indirmedir.",
            "Klasörler nokta ile başladığı ya da önbellek klasöründe durduğu için Finder ve Dosya Gezgini onları varsayılan olarak gizler; yer yalnızca açıklanamayan depolama gibi görünür."
          ]
        },
        {
          "title": "Modelleri Kendi Araçlarıyla Silmek",
          "content": [
            "Ollama için ollama list ile modellerinizi görün, ollama rm ve model adıyla silin. LM Studio'da My Models ekranından silin. Hugging Face komut satırı aracının güncel sürümlerinde hf cache ls ve hf cache rm vardır; sürümünüz için hf cache --help çıktısına bakın.",
            "Depolamayı OLLAMA_MODELS, HF_HOME ya da LM Studio ayarıyla taşıdıysanız o klasöre bakın."
          ]
        },
        {
          "title": "Eski node_modules Klasörlerini Temizlemek",
          "content": [
            "Her JavaScript projesi bağımlılıklarının kendi kopyasını tutar; çoğu zaman yüzlerce megabayt. npx npkill komutu bunları Mac ve Windows'ta listeler ve tek tek silmenizi sağlar.",
            "Yalnız şu anda çalıştırmadığınız projelerde silin. Döndüğünüzde npm install ya da paket yöneticinizin karşılığını çalıştırın."
          ]
        },
        {
          "title": "Mac'te Hepsini Tek Listede Görmek",
          "content": [
            "Mac için Disk Mop (diskmop.com'dan indirilen 1.1.22 ve sonrası), LM Studio, Hugging Face ve Ollama modellerini ve projelerin node_modules klasörlerini Yapay zekâ ve geliştirici sekmesinde toplar.",
            "Yalnız varsayılan model klasörlerine bakar, başka bir modelin kullandığı Ollama dosyalarını tutar ve başka diskleri ya da ağ paylaşımlarını aramaz."
          ]
        }
      ],
      "faq": [
        {
          "question": "İndirilmiş yapay zekâ modellerini silmek güvenli mi?",
          "answer": "Yeniden indirebiliyorsanız evet. Kendi eğittiğiniz ya da dönüştürdüğünüz ve artık yayında olmayan modellerin kopyasını saklayın."
        },
        {
          "question": "Küçük bir Ollama modelini silince neden az yer açıldı?",
          "answer": "Aynı temelden yapılan modeller dosya paylaşır. Paylaşılan dosya, onu kullanan son model silinene kadar kalır."
        },
        {
          "question": "node_modules silmek projemi bozar mı?",
          "answer": "Kodunuza dokunulmaz. Bağımlılıkları yeniden kurana kadar proje çalışmaz."
        },
        {
          "question": "Modelleri Çöp Kutusu'na taşıdım, disk neden hâlâ dolu?",
          "answer": "Çöp Kutusu'ndaki dosyalar yer tutmaya devam eder. Yeri geri almak için Çöp Kutusu'nu boşaltın."
        }
      ],
      "verdict": [
        "Önce üç model klasörüne, sonra eski projelerinize bakın. Yeniden indirebileceklerinizi kaldırmak, geliştirici bilgisayarında onlarca gigabayt kazanmanın genellikle en hızlı yoludur."
      ],
      "ctaText": "Mac için Disk Mop'u ücretsiz indirin"
    },
    "de": {
      "title": "Wo Ollama und LM Studio Modelle speichern und wie man sie löscht",
      "metaDescription": "Lokale KI-Modelle belegen oft zig Gigabyte. Finden Sie die Ordner von Ollama, LM Studio und Hugging Face auf Mac und Windows und räumen Sie node_modules auf.",
      "subtitle": "Speicher zurückholen, den geladene KI-Modelle und alte Projektabhängigkeiten belegen",
      "intro": [
        "Kurz gesagt: Ollama speichert Modelle in .ollama/models in Ihrem Benutzerordner, LM Studio in .lmstudio/models und Hugging Face in .cache/huggingface/hub. Ein Modell kann von einigen bis zu Dutzenden Gigabyte groß sein.",
        "Diese Ordner sind versteckt, deshalb geraten einmal ausprobierte Modelle leicht in Vergessenheit. Dasselbe gilt für node_modules alter Projekte."
      ],
      "keyTakeaways": [
        "Löschen Sie Modelle möglichst mit dem Werkzeug selbst: ollama rm, My Models in LM Studio oder die Befehle hf cache.",
        "Löschen Sie nichts von Hand im blobs-Ordner von Ollama: Mehrere Modelle können dieselbe Datei nutzen.",
        "Solange package.json und Lock-Datei bleiben, stellt npm install den Ordner node_modules wieder her."
      ],
      "dataTable": {
        "caption": "Standardorte lokaler KI-Modelle und Projektabhängigkeiten",
        "columns": [
          "Werkzeug",
          "Mac",
          "Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (ältere Versionen)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "In jedem Projektordner",
            "In jedem Projektordner"
          ]
        ]
      },
      "howTo": {
        "name": "Ungenutzte Modelle und node_modules auf dem Mac mit Disk Mop entfernen",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Tab öffnen",
            "text": "Wählen Sie Große & doppelte Dateien und dann den Tab KI & Entwicklung."
          },
          {
            "name": "Suche starten",
            "text": "Disk Mop listet Modelle und node_modules mit Größe und letzter Änderung. Nichts ist vorausgewählt."
          },
          {
            "name": "Unbenutztes ankreuzen",
            "text": "Prüfen Sie vorher den Namen jedes Modells und Projekts."
          },
          {
            "name": "In den Papierkorb legen",
            "text": "Verschieben Sie die Auswahl und leeren Sie den Papierkorb, um den Platz freizugeben."
          }
        ]
      },
      "sections": [
        {
          "title": "Warum lokale KI so viel Platz braucht",
          "content": [
            "Ein Sprachmodell ist eine sehr große Datei mit Gewichten. Jede neue Größe oder Quantisierung ist ein weiterer vollständiger Download.",
            "Weil die Ordner mit einem Punkt beginnen oder in einem Cache liegen, blenden Finder und Explorer sie standardmäßig aus."
          ]
        },
        {
          "title": "Modelle mit den eigenen Werkzeugen löschen",
          "content": [
            "Bei Ollama zeigt ollama list Ihre Modelle, ollama rm mit dem Namen löscht eines. In LM Studio löschen Sie unter My Models. Neuere Versionen des Hugging-Face-Werkzeugs bieten hf cache ls und hf cache rm; siehe hf cache --help.",
            "Haben Sie den Speicherort über OLLAMA_MODELS, HF_HOME oder in LM Studio verlegt, schauen Sie dort nach."
          ]
        },
        {
          "title": "Alte node_modules aufräumen",
          "content": [
            "Jedes JavaScript-Projekt hält eine eigene Kopie seiner Abhängigkeiten, oft Hunderte Megabyte. npx npkill listet sie auf Mac und Windows und löscht sie einzeln.",
            "Löschen Sie nur in Projekten, die gerade nicht laufen, und führen Sie bei Rückkehr npm install aus."
          ]
        },
        {
          "title": "Alles in einer Liste auf dem Mac",
          "content": [
            "Disk Mop für Mac (ab Version 1.1.22 von diskmop.com) sammelt Modelle von LM Studio, Hugging Face und Ollama sowie node_modules im Tab KI & Entwicklung.",
            "Durchsucht werden nur die Standardordner der Modelle; von anderen Modellen genutzte Ollama-Dateien bleiben, andere Laufwerke und Netzfreigaben werden nicht durchsucht."
          ]
        }
      ],
      "faq": [
        {
          "question": "Ist das Löschen geladener Modelle sicher?",
          "answer": "Ja, wenn Sie sie erneut laden können. Sichern Sie selbst trainierte oder nicht mehr veröffentlichte Modelle."
        },
        {
          "question": "Warum bringt das Löschen eines Ollama-Modells wenig?",
          "answer": "Modelle mit gleicher Basis teilen sich Dateien. Diese bleiben, bis das letzte Modell gelöscht ist."
        },
        {
          "question": "Beschädigt das Löschen von node_modules mein Projekt?",
          "answer": "Ihr Code bleibt unberührt. Es läuft erst wieder, wenn die Abhängigkeiten installiert sind."
        },
        {
          "question": "Warum ist die Platte trotz Papierkorb noch voll?",
          "answer": "Dateien im Papierkorb belegen weiter Platz. Leeren Sie ihn."
        }
      ],
      "verdict": [
        "Prüfen Sie zuerst die drei Modellordner, dann alte Projekte. Was sich erneut laden lässt, zu entfernen, bringt auf Entwicklerrechnern meist am schnellsten viele Gigabyte."
      ],
      "ctaText": "Disk Mop für Mac kostenlos laden"
    },
    "fr": {
      "title": "Où Ollama et LM Studio stockent les modèles, et comment les supprimer",
      "metaDescription": "Les modèles d’IA locaux pèsent des dizaines de Go. Trouvez les dossiers d’Ollama, LM Studio et Hugging Face sur Mac et Windows et videz les node_modules.",
      "subtitle": "Récupérez l’espace pris par les modèles téléchargés et les anciennes dépendances",
      "intro": [
        "En bref : Ollama range ses modèles dans .ollama/models de votre dossier personnel, LM Studio dans .lmstudio/models et Hugging Face dans .cache/huggingface/hub. Un modèle peut peser de quelques à plusieurs dizaines de gigaoctets.",
        "Ces dossiers sont masqués : un modèle essayé une fois s’oublie vite, tout comme les node_modules de projets abandonnés."
      ],
      "keyTakeaways": [
        "Supprimez de préférence avec l’outil : ollama rm, My Models dans LM Studio ou les commandes hf cache.",
        "Ne supprimez pas à la main les fichiers du dossier blobs d’Ollama : plusieurs modèles peuvent les partager.",
        "node_modules se recrée avec npm install tant que package.json et le fichier de verrouillage restent."
      ],
      "dataTable": {
        "caption": "Emplacements par défaut des modèles et des dépendances",
        "columns": [
          "Outil",
          "Sur Mac",
          "Sur Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (anciennes versions)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "Dans chaque projet",
            "Dans chaque projet"
          ]
        ]
      },
      "howTo": {
        "name": "Supprimer modèles inutilisés et node_modules sur Mac avec Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Ouvrir l’onglet",
            "text": "Choisissez Gros fichiers et doublons, puis l’onglet IA et développement."
          },
          {
            "name": "Lancer la recherche",
            "text": "Disk Mop liste modèles et node_modules avec taille et dernière modification. Rien n’est coché."
          },
          {
            "name": "Cocher l’inutile",
            "text": "Vérifiez le nom de chaque modèle et projet."
          },
          {
            "name": "Mettre à la Corbeille",
            "text": "Déplacez la sélection puis videz la Corbeille pour libérer l’espace."
          }
        ]
      },
      "sections": [
        {
          "title": "Pourquoi l’IA locale prend tant de place",
          "content": [
            "Un modèle de langage est un très gros fichier de poids. Chaque taille ou quantification essayée est un nouveau téléchargement complet.",
            "Les dossiers commencent par un point ou se trouvent dans un cache : le Finder et l’Explorateur les masquent par défaut."
          ]
        },
        {
          "title": "Supprimer avec les outils d’origine",
          "content": [
            "Avec Ollama, ollama list affiche les modèles et ollama rm suivi du nom en supprime un. Dans LM Studio, passez par My Models. Les versions récentes de l’outil Hugging Face offrent hf cache ls et hf cache rm ; voyez hf cache --help.",
            "Si vous avez déplacé le stockage via OLLAMA_MODELS, HF_HOME ou un réglage de LM Studio, regardez à cet endroit."
          ]
        },
        {
          "title": "Vider les anciens node_modules",
          "content": [
            "Chaque projet JavaScript garde sa copie des dépendances, souvent des centaines de mégaoctets. La commande npx npkill les liste sur Mac et Windows et les supprime une à une.",
            "Faites-le seulement sur des projets à l’arrêt, puis relancez npm install à votre retour."
          ]
        },
        {
          "title": "Tout voir en une liste sur Mac",
          "content": [
            "Disk Mop pour Mac (version 1.1.22 ou ultérieure de diskmop.com) réunit les modèles LM Studio, Hugging Face et Ollama et les node_modules dans l’onglet IA et développement.",
            "Seuls les dossiers par défaut des modèles sont examinés, les fichiers Ollama encore utilisés sont conservés, et les autres disques ou partages réseau ne sont pas parcourus."
          ]
        }
      ],
      "faq": [
        {
          "question": "Est-il sûr de supprimer des modèles téléchargés ?",
          "answer": "Oui si vous pouvez les retélécharger. Conservez ceux que vous avez entraînés ou qui ne sont plus publiés."
        },
        {
          "question": "Pourquoi un modèle Ollama supprimé libère-t-il peu ?",
          "answer": "Les modèles de même base partagent des fichiers, conservés jusqu’au dernier qui les utilise."
        },
        {
          "question": "Supprimer node_modules casse-t-il le projet ?",
          "answer": "Le code reste intact. Il faudra réinstaller les dépendances avant de l’exécuter."
        },
        {
          "question": "Pourquoi le disque reste-t-il plein ?",
          "answer": "Les fichiers dans la Corbeille occupent toujours de la place. Videz-la."
        }
      ],
      "verdict": [
        "Regardez d’abord les trois dossiers de modèles, puis vos anciens projets. Retirer ce qui se retélécharge est souvent le moyen le plus rapide de gagner des dizaines de gigaoctets."
      ],
      "ctaText": "Télécharger Disk Mop pour Mac gratuitement"
    },
    "es": {
      "title": "Dónde guardan los modelos Ollama y LM Studio y cómo borrarlos",
      "metaDescription": "Los modelos de IA locales ocupan decenas de GB. Encuentra las carpetas de Ollama, LM Studio y Hugging Face en Mac y Windows y limpia node_modules.",
      "subtitle": "Recupera el espacio de los modelos descargados y de las dependencias antiguas",
      "intro": [
        "En resumen: Ollama guarda los modelos en .ollama/models dentro de tu carpeta personal, LM Studio en .lmstudio/models y Hugging Face en .cache/huggingface/hub. Un modelo puede ocupar desde unos pocos hasta decenas de gigabytes.",
        "Son carpetas ocultas, así que un modelo probado una vez se olvida fácilmente, igual que los node_modules de proyectos parados."
      ],
      "keyTakeaways": [
        "Borra con la propia herramienta cuando puedas: ollama rm, My Models en LM Studio o los comandos hf cache.",
        "No borres a mano archivos de la carpeta blobs de Ollama: varios modelos pueden compartirlos.",
        "node_modules se regenera con npm install mientras queden package.json y el archivo de bloqueo."
      ],
      "dataTable": {
        "caption": "Ubicaciones predeterminadas de modelos y dependencias",
        "columns": [
          "Herramienta",
          "En Mac",
          "En Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (versiones antiguas)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "Dentro de cada proyecto",
            "Dentro de cada proyecto"
          ]
        ]
      },
      "howTo": {
        "name": "Quitar modelos sin uso y node_modules en Mac con Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Abre la pestaña",
            "text": "Elige Grandes y duplicados y la pestaña IA y desarrollo."
          },
          {
            "name": "Inicia la búsqueda",
            "text": "Disk Mop lista modelos y node_modules con tamaño y último cambio. Nada viene marcado."
          },
          {
            "name": "Marca lo que no uses",
            "text": "Comprueba el nombre de cada modelo y proyecto."
          },
          {
            "name": "Mover a la Papelera",
            "text": "Mueve lo marcado y vacía la Papelera para liberar el espacio."
          }
        ]
      },
      "sections": [
        {
          "title": "Por qué la IA local ocupa tanto",
          "content": [
            "Un modelo de lenguaje es un archivo de pesos enorme. Cada tamaño o cuantización que pruebas es otra descarga completa.",
            "Las carpetas empiezan por punto o están en una caché, así que Finder y el Explorador las ocultan por defecto."
          ]
        },
        {
          "title": "Borrar con sus herramientas",
          "content": [
            "En Ollama, ollama list muestra los modelos y ollama rm con el nombre borra uno. En LM Studio entra en My Models. Las versiones recientes de la herramienta de Hugging Face ofrecen hf cache ls y hf cache rm; consulta hf cache --help.",
            "Si moviste el almacenamiento con OLLAMA_MODELS, HF_HOME o un ajuste de LM Studio, busca allí."
          ]
        },
        {
          "title": "Limpiar node_modules antiguos",
          "content": [
            "Cada proyecto JavaScript guarda su copia de dependencias, a menudo cientos de megabytes. npx npkill los lista en Mac y Windows y permite borrarlos uno a uno.",
            "Hazlo solo en proyectos que no estés ejecutando y vuelve a lanzar npm install al retomarlos."
          ]
        },
        {
          "title": "Todo en una lista en Mac",
          "content": [
            "Disk Mop para Mac (versión 1.1.22 o posterior de diskmop.com) reúne los modelos de LM Studio, Hugging Face y Ollama y los node_modules en la pestaña IA y desarrollo.",
            "Solo mira las carpetas predeterminadas de modelos, conserva los archivos de Ollama que otro modelo usa y no busca en otros discos ni recursos de red."
          ]
        }
      ],
      "faq": [
        {
          "question": "¿Es seguro borrar modelos descargados?",
          "answer": "Sí, si puedes volver a descargarlos. Guarda los que entrenaste o ya no estén publicados."
        },
        {
          "question": "¿Por qué borrar un modelo de Ollama libera poco?",
          "answer": "Los modelos con la misma base comparten archivos, que quedan hasta borrar el último."
        },
        {
          "question": "¿Borrar node_modules rompe el proyecto?",
          "answer": "Tu código no se toca. No funcionará hasta reinstalar las dependencias."
        },
        {
          "question": "¿Por qué el disco sigue lleno?",
          "answer": "Lo que está en la Papelera sigue ocupando espacio. Vacíala."
        }
      ],
      "verdict": [
        "Mira primero las tres carpetas de modelos y luego tus proyectos antiguos. Quitar lo que puedes volver a descargar suele ser la forma más rápida de ganar decenas de gigabytes."
      ],
      "ctaText": "Descarga Disk Mop para Mac gratis"
    },
    "it": {
      "title": "Dove Ollama e LM Studio salvano i modelli e come eliminarli",
      "metaDescription": "I modelli di IA locali occupano decine di GB. Trova le cartelle di Ollama, LM Studio e Hugging Face su Mac e Windows e ripulisci node_modules.",
      "subtitle": "Recupera lo spazio di modelli scaricati e vecchie dipendenze di progetto",
      "intro": [
        "In breve: Ollama salva i modelli in .ollama/models nella tua cartella home, LM Studio in .lmstudio/models e Hugging Face in .cache/huggingface/hub. Un modello può occupare da pochi a decine di gigabyte.",
        "Sono cartelle nascoste, quindi un modello provato una volta si dimentica facilmente, come i node_modules di progetti fermi."
      ],
      "keyTakeaways": [
        "Quando puoi, elimina con lo strumento stesso: ollama rm, My Models in LM Studio o i comandi hf cache.",
        "Non eliminare a mano i file nella cartella blobs di Ollama: più modelli possono condividerli.",
        "node_modules si ricrea con npm install finché restano package.json e il file di lock."
      ],
      "dataTable": {
        "caption": "Posizioni predefinite di modelli e dipendenze",
        "columns": [
          "Strumento",
          "Su Mac",
          "Su Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (versioni precedenti)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "In ogni progetto",
            "In ogni progetto"
          ]
        ]
      },
      "howTo": {
        "name": "Rimuovere modelli inutilizzati e node_modules su Mac con Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Apri la scheda",
            "text": "Scegli File grandi e duplicati, poi la scheda IA e sviluppo."
          },
          {
            "name": "Avvia la ricerca",
            "text": "Disk Mop elenca modelli e node_modules con dimensione e ultima modifica. Nulla è selezionato."
          },
          {
            "name": "Seleziona l’inutile",
            "text": "Controlla il nome di ogni modello e progetto."
          },
          {
            "name": "Sposta nel Cestino",
            "text": "Sposta la selezione e svuota il Cestino per liberare spazio."
          }
        ]
      },
      "sections": [
        {
          "title": "Perché l’IA locale occupa tanto",
          "content": [
            "Un modello linguistico è un file di pesi molto grande. Ogni dimensione o quantizzazione provata è un altro download completo.",
            "Le cartelle iniziano con un punto o stanno in una cache, quindi Finder ed Esplora file le nascondono."
          ]
        },
        {
          "title": "Eliminare con gli strumenti propri",
          "content": [
            "Con Ollama, ollama list mostra i modelli e ollama rm seguito dal nome ne elimina uno. In LM Studio usa My Models. Le versioni recenti dello strumento Hugging Face offrono hf cache ls e hf cache rm; vedi hf cache --help.",
            "Se hai spostato l’archivio con OLLAMA_MODELS, HF_HOME o un’impostazione di LM Studio, guarda lì."
          ]
        },
        {
          "title": "Pulire i vecchi node_modules",
          "content": [
            "Ogni progetto JavaScript tiene la sua copia delle dipendenze, spesso centinaia di megabyte. npx npkill le elenca su Mac e Windows e le elimina una a una.",
            "Fallo solo sui progetti fermi e rilancia npm install quando li riprendi."
          ]
        },
        {
          "title": "Tutto in un elenco su Mac",
          "content": [
            "Disk Mop per Mac (versione 1.1.22 o successiva da diskmop.com) raccoglie i modelli di LM Studio, Hugging Face e Ollama e i node_modules nella scheda IA e sviluppo.",
            "Guarda solo le cartelle predefinite dei modelli, conserva i file Ollama usati da altri modelli e non cerca su altri dischi o condivisioni di rete."
          ]
        }
      ],
      "faq": [
        {
          "question": "È sicuro eliminare modelli scaricati?",
          "answer": "Sì, se puoi riscaricarli. Conserva quelli addestrati da te o non più pubblicati."
        },
        {
          "question": "Perché eliminare un modello Ollama libera poco?",
          "answer": "I modelli con la stessa base condividono file, che restano fino all’ultimo."
        },
        {
          "question": "Eliminare node_modules rompe il progetto?",
          "answer": "Il codice non viene toccato. Non funzionerà finché non reinstalli le dipendenze."
        },
        {
          "question": "Perché il disco è ancora pieno?",
          "answer": "I file nel Cestino occupano ancora spazio. Svuotalo."
        }
      ],
      "verdict": [
        "Controlla prima le tre cartelle dei modelli, poi i vecchi progetti. Togliere ciò che puoi riscaricare è di solito il modo più rapido per recuperare decine di gigabyte."
      ],
      "ctaText": "Scarica gratis Disk Mop per Mac"
    },
    "pt": {
      "title": "Onde Ollama e LM Studio guardam modelos e como apagá-los",
      "metaDescription": "Modelos de IA locais ocupam dezenas de GB. Encontre as pastas do Ollama, LM Studio e Hugging Face no Mac e Windows e limpe os node_modules.",
      "subtitle": "Recupere o espaço de modelos baixados e dependências antigas",
      "intro": [
        "Resumindo: o Ollama guarda os modelos em .ollama/models na sua pasta pessoal, o LM Studio em .lmstudio/models e o Hugging Face em .cache/huggingface/hub. Um modelo pode ocupar de alguns a dezenas de gigabytes.",
        "São pastas ocultas, então um modelo testado uma vez é fácil de esquecer, assim como os node_modules de projetos parados."
      ],
      "keyTakeaways": [
        "Quando puder, apague pela própria ferramenta: ollama rm, My Models no LM Studio ou os comandos hf cache.",
        "Não apague à mão arquivos da pasta blobs do Ollama: vários modelos podem compartilhá-los.",
        "node_modules é recriado com npm install enquanto package.json e o arquivo de lock existirem."
      ],
      "dataTable": {
        "caption": "Locais padrão de modelos e dependências",
        "columns": [
          "Ferramenta",
          "No Mac",
          "No Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (versões antigas)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "Dentro de cada projeto",
            "Dentro de cada projeto"
          ]
        ]
      },
      "howTo": {
        "name": "Remover modelos sem uso e node_modules no Mac com o Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Abra a aba",
            "text": "Escolha Grandes e duplicados e a aba IA e desenvolvimento."
          },
          {
            "name": "Inicie a busca",
            "text": "O Disk Mop lista modelos e node_modules com tamanho e última alteração. Nada vem marcado."
          },
          {
            "name": "Marque o que não usa",
            "text": "Confira o nome de cada modelo e projeto."
          },
          {
            "name": "Mova para o Lixo",
            "text": "Mova o que marcou e esvazie o Lixo para liberar espaço."
          }
        ]
      },
      "sections": [
        {
          "title": "Por que a IA local ocupa tanto",
          "content": [
            "Um modelo de linguagem é um arquivo de pesos enorme. Cada tamanho ou quantização testada é outro download completo.",
            "As pastas começam com ponto ou ficam num cache, por isso o Finder e o Explorador as escondem."
          ]
        },
        {
          "title": "Apagar com as próprias ferramentas",
          "content": [
            "No Ollama, ollama list mostra os modelos e ollama rm com o nome apaga um. No LM Studio, use My Models. Versões recentes da ferramenta do Hugging Face têm hf cache ls e hf cache rm; veja hf cache --help.",
            "Se você moveu o armazenamento com OLLAMA_MODELS, HF_HOME ou um ajuste do LM Studio, procure lá."
          ]
        },
        {
          "title": "Limpar node_modules antigos",
          "content": [
            "Cada projeto JavaScript mantém sua cópia das dependências, muitas vezes centenas de megabytes. npx npkill as lista no Mac e no Windows e permite apagar uma a uma.",
            "Faça isso só em projetos parados e rode npm install ao retomar."
          ]
        },
        {
          "title": "Tudo em uma lista no Mac",
          "content": [
            "O Disk Mop para Mac (versão 1.1.22 ou posterior de diskmop.com) reúne modelos do LM Studio, Hugging Face e Ollama e os node_modules na aba IA e desenvolvimento.",
            "Olha apenas as pastas padrão dos modelos, mantém arquivos do Ollama usados por outro modelo e não busca em outros discos ou rede."
          ]
        }
      ],
      "faq": [
        {
          "question": "É seguro apagar modelos baixados?",
          "answer": "Sim, se puder baixá-los de novo. Guarde os que você treinou ou que não são mais publicados."
        },
        {
          "question": "Por que apagar um modelo do Ollama libera pouco?",
          "answer": "Modelos com a mesma base compartilham arquivos, que ficam até o último ser removido."
        },
        {
          "question": "Apagar node_modules quebra o projeto?",
          "answer": "O código fica intacto. Ele só volta a rodar depois de reinstalar as dependências."
        },
        {
          "question": "Por que o disco continua cheio?",
          "answer": "O que está no Lixo ainda ocupa espaço. Esvazie-o."
        }
      ],
      "verdict": [
        "Veja primeiro as três pastas de modelos e depois os projetos antigos. Remover o que dá para baixar de novo costuma ser o jeito mais rápido de ganhar dezenas de gigabytes."
      ],
      "ctaText": "Baixe o Disk Mop para Mac grátis"
    },
    "ja": {
      "title": "OllamaとLM Studioのモデル保存先と削除方法",
      "metaDescription": "ローカルAIモデルは数十GBを占めます。MacとWindowsでのOllama、LM Studio、Hugging Faceの保存先、安全な削除方法、node_modulesの整理を解説します。",
      "subtitle": "ダウンロードしたAIモデルと古い依存パッケージの容量を取り戻す",
      "intro": [
        "結論：Ollamaはホームフォルダの.ollama/models、LM Studioは.lmstudio/models、Hugging Faceは.cache/huggingface/hubにモデルを保存します。1つのモデルが数GBから数十GBになります。",
        "これらは隠しフォルダなので、一度試しただけのモデルは忘れがちです。使わなくなったプロジェクトのnode_modulesも同様です。"
      ],
      "keyTakeaways": [
        "可能なら各ツールの機能で削除します：ollama rm、LM StudioのMy Models、hf cacheコマンド。",
        "Ollamaのblobsフォルダは手動で削除しないでください。複数のモデルが同じファイルを共有することがあります。",
        "package.jsonとロックファイルがあれば、node_modulesはnpm installで作り直せます。"
      ],
      "dataTable": {
        "caption": "ローカルAIモデルと依存パッケージの既定の場所",
        "columns": [
          "ツール",
          "Mac",
          "Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio（旧バージョン）",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "各プロジェクト内",
            "各プロジェクト内"
          ]
        ]
      },
      "howTo": {
        "name": "MacのDisk Mopで不要なモデルとnode_modulesを削除する",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "タブを開く",
            "text": "「大きなファイルと重複」を選び、「AI・開発」タブを開きます。"
          },
          {
            "name": "検索する",
            "text": "モデルとnode_modulesがサイズと最終更新とともに一覧表示されます。最初は何も選択されていません。"
          },
          {
            "name": "不要なものを選ぶ",
            "text": "モデル名とプロジェクト名を確認してから選びます。"
          },
          {
            "name": "ゴミ箱に入れる",
            "text": "選んだ項目を移動し、ゴミ箱を空にして容量を空けます。"
          }
        ]
      },
      "sections": [
        {
          "title": "ローカルAIが容量を使う理由",
          "content": [
            "言語モデルは非常に大きな重みファイルです。サイズや量子化を変えて試すたびに、丸ごと追加でダウンロードされます。",
            "ドットで始まる名前やキャッシュ内にあるため、Finderやエクスプローラーでは通常表示されません。"
          ]
        },
        {
          "title": "各ツールで削除する",
          "content": [
            "Ollamaはollama listで一覧を確認し、ollama rmに名前を付けて削除します。LM StudioはMy Modelsから削除します。Hugging Faceの新しいコマンドラインツールにはhf cache lsとhf cache rmがあります（hf cache --helpを確認）。",
            "OLLAMA_MODELS、HF_HOME、LM Studioの設定で保存先を変えた場合は、そのフォルダを確認してください。"
          ]
        },
        {
          "title": "古いnode_modulesを整理する",
          "content": [
            "JavaScriptのプロジェクトはそれぞれ依存パッケージのコピーを持ち、数百MBになることもあります。npx npkillを使うとMacでもWindowsでも一覧表示して個別に削除できます。",
            "実行していないプロジェクトだけを削除し、再開するときにnpm installを実行します。"
          ]
        },
        {
          "title": "Macで一覧にまとめて確認",
          "content": [
            "Mac版Disk Mop（diskmop.comの1.1.22以降）は、LM Studio、Hugging Face、Ollamaのモデルとプロジェクトのnode_modulesを「AI・開発」タブに集めます。",
            "モデルは既定の保存先のみを調べ、他のモデルが使うOllamaのファイルは残し、別のディスクやネットワーク共有は検索しません。"
          ]
        }
      ],
      "faq": [
        {
          "question": "ダウンロードしたモデルを削除しても安全ですか？",
          "answer": "再ダウンロードできるものなら安全です。自分で学習・変換したものや公開終了したものは保管してください。"
        },
        {
          "question": "Ollamaのモデルを消してもあまり空かないのはなぜ？",
          "answer": "同じベースのモデルはファイルを共有し、最後の1つを消すまで残ります。"
        },
        {
          "question": "node_modulesを消すとプロジェクトは壊れますか？",
          "answer": "コードはそのままです。依存パッケージを再インストールするまで実行できません。"
        },
        {
          "question": "ゴミ箱に移しても空き容量が増えないのはなぜ？",
          "answer": "ゴミ箱内のファイルも容量を使います。空にしてください。"
        }
      ],
      "verdict": [
        "まず3つのモデルフォルダ、次に古いプロジェクトを確認しましょう。再ダウンロードできるものを削除するのが、数十GBを取り戻す一番の近道です。"
      ],
      "ctaText": "Mac版Disk Mopを無料でダウンロード"
    },
    "ar": {
      "title": "أين يخزّن Ollama وLM Studio النماذج وكيف تحذفها",
      "metaDescription": "قد تشغل نماذج الذكاء الاصطناعي المحلية عشرات الغيغابايت. اعرف أماكن مجلدات Ollama وLM Studio وHugging Face على Mac وWindows، واحذفها بأمان ونظّف مجلدات node_modules.",
      "subtitle": "استعد المساحة التي تشغلها النماذج المنزّلة وحزم المشاريع القديمة",
      "intro": [
        "باختصار: يخزّن Ollama النماذج في ‎.ollama/models داخل مجلد المستخدم، وLM Studio في ‎.lmstudio/models، وHugging Face في ‎.cache/huggingface/hub. وقد يشغل النموذج الواحد من بضعة إلى عشرات الغيغابايت.",
        "هذه مجلدات مخفية، لذلك يسهل نسيان نموذج جرّبته مرة واحدة، وكذلك مجلدات node_modules في المشاريع المتروكة."
      ],
      "keyTakeaways": [
        "احذف بأداة البرنامج نفسه متى أمكن: ‏ollama rm أو My Models في LM Studio أو أوامر hf cache.",
        "لا تحذف يدويًا ملفات مجلد blobs في Ollama، فقد تتشارك عدة نماذج الملف نفسه.",
        "ما دام package.json وملف القفل موجودين يمكن إعادة إنشاء node_modules بالأمر npm install."
      ],
      "dataTable": {
        "caption": "المواقع الافتراضية للنماذج وحزم المشاريع",
        "columns": [
          "الأداة",
          "على Mac",
          "على Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (الإصدارات القديمة)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "داخل كل مشروع",
            "داخل كل مشروع"
          ]
        ]
      },
      "howTo": {
        "name": "إزالة النماذج غير المستخدمة وnode_modules على Mac باستخدام Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "افتح علامة التبويب",
            "text": "اختر الملفات الكبيرة والمكررة ثم تبويب الذكاء الاصطناعي والتطوير."
          },
          {
            "name": "ابدأ البحث",
            "text": "تظهر النماذج ومجلدات node_modules مع الحجم وآخر تعديل، دون تحديد أي عنصر."
          },
          {
            "name": "حدّد ما لا تستخدمه",
            "text": "تحقق من اسم كل نموذج ومشروع قبل تحديده."
          },
          {
            "name": "انقل إلى سلة المهملات",
            "text": "انقل العناصر المحددة ثم أفرغ السلة لتحرير المساحة."
          }
        ]
      },
      "sections": [
        {
          "title": "لماذا تشغل النماذج المحلية كل هذه المساحة",
          "content": [
            "النموذج اللغوي ملف أوزان ضخم، وكل حجم أو تكميم جديد تجرّبه يعني تنزيلًا كاملًا آخر.",
            "تبدأ أسماء المجلدات بنقطة أو تقع داخل ذاكرة مؤقتة، لذلك يخفيها Finder ومستكشف الملفات افتراضيًا."
          ]
        },
        {
          "title": "الحذف بأدوات البرامج نفسها",
          "content": [
            "في Ollama يعرض الأمر ollama list النماذج، ويحذف ollama rm متبوعًا بالاسم أحدها. وفي LM Studio استخدم My Models. وتوفر الإصدارات الحديثة من أداة Hugging Face الأمرين hf cache ls وhf cache rm، راجع hf cache --help.",
            "إذا نقلت مكان التخزين عبر OLLAMA_MODELS أو HF_HOME أو إعداد في LM Studio فابحث هناك."
          ]
        },
        {
          "title": "تنظيف مجلدات node_modules القديمة",
          "content": [
            "يحتفظ كل مشروع JavaScript بنسخته من الحزم، وغالبًا بمئات الميغابايت. يعرضها الأمر npx npkill على Mac وWindows ويتيح حذفها واحدًا واحدًا.",
            "افعل ذلك فقط في المشاريع المتوقفة، ثم شغّل npm install عند العودة إليها."
          ]
        },
        {
          "title": "كل شيء في قائمة واحدة على Mac",
          "content": [
            "يجمع Disk Mop لنظام Mac (الإصدار 1.1.22 أو أحدث من diskmop.com) نماذج LM Studio وHugging Face وOllama ومجلدات node_modules في تبويب الذكاء الاصطناعي والتطوير.",
            "يفحص مجلدات النماذج الافتراضية فقط، ويُبقي ملفات Ollama التي يستخدمها نموذج آخر، ولا يبحث في الأقراص الأخرى أو المشاركات الشبكية."
          ]
        }
      ],
      "faq": [
        {
          "question": "هل حذف النماذج المنزّلة آمن؟",
          "answer": "نعم إذا أمكن تنزيلها مجددًا. احتفظ بما درّبته بنفسك أو ما لم يعد منشورًا."
        },
        {
          "question": "لماذا يحرر حذف نموذج Ollama مساحة قليلة؟",
          "answer": "النماذج ذات الأساس الواحد تتشارك الملفات، وتبقى حتى حذف آخر نموذج."
        },
        {
          "question": "هل يؤدي حذف node_modules إلى تعطيل المشروع؟",
          "answer": "شيفرتك لا تُمس، لكنه لن يعمل حتى تعيد تثبيت الحزم."
        },
        {
          "question": "لماذا لا يزال القرص ممتلئًا؟",
          "answer": "ملفات سلة المهملات ما زالت تشغل مساحة. أفرغها."
        }
      ],
      "verdict": [
        "افحص مجلدات النماذج الثلاثة أولًا ثم مشاريعك القديمة. إزالة ما يمكن تنزيله مجددًا هي عادة أسرع طريقة لاستعادة عشرات الغيغابايت."
      ],
      "ctaText": "نزّل Disk Mop لنظام Mac مجانًا"
    },
    "he": {
      "title": "היכן Ollama ו-LM Studio שומרים מודלים ואיך מוחקים אותם",
      "metaDescription": "מודלים מקומיים של בינה מלאכותית תופסים עשרות ג׳יגה־בייט. מצאו את התיקיות של Ollama, ‏LM Studio ו-Hugging Face ב-Mac וב-Windows, מחקו בבטחה ונקו node_modules.",
      "subtitle": "החזירו את המקום שתופסים מודלים שהורדו ותלויות ישנות",
      "intro": [
        "בקצרה: Ollama שומר מודלים בתיקייה ‎.ollama/models בתיקיית המשתמש, LM Studio ב-‎.lmstudio/models ו-Hugging Face ב-‎.cache/huggingface/hub. מודל אחד יכול לתפוס מכמה ג׳יגה־בייט ועד עשרות.",
        "אלה תיקיות מוסתרות, ולכן קל לשכוח מודל שניסיתם פעם אחת, וכך גם node_modules של פרויקטים ישנים."
      ],
      "keyTakeaways": [
        "כשאפשר, מחקו בכלי עצמו: ollama rm, ‏My Models ב-LM Studio או פקודות hf cache.",
        "אל תמחקו ידנית קבצים בתיקיית blobs של Ollama: כמה מודלים עשויים לחלוק קובץ.",
        "כל עוד package.json וקובץ הנעילה קיימים, npm install יוצר מחדש את node_modules."
      ],
      "dataTable": {
        "caption": "מיקומי ברירת המחדל של מודלים ותלויות",
        "columns": [
          "כלי",
          "ב-Mac",
          "ב-Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (גרסאות ישנות)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "בתוך כל פרויקט",
            "בתוך כל פרויקט"
          ]
        ]
      },
      "howTo": {
        "name": "הסרת מודלים ו-node_modules שאינם בשימוש ב-Mac עם Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "פתחו את הלשונית",
            "text": "בחרו קבצים גדולים וכפולים ואז בינה מלאכותית ופיתוח."
          },
          {
            "name": "התחילו חיפוש",
            "text": "מוצגים מודלים ותיקיות node_modules עם גודל ושינוי אחרון. שום פריט אינו מסומן."
          },
          {
            "name": "סמנו מה שלא בשימוש",
            "text": "בדקו את שם כל מודל ופרויקט."
          },
          {
            "name": "העברה לפח",
            "text": "העבירו את המסומנים ורוקנו את הפח כדי לפנות מקום."
          }
        ]
      },
      "sections": [
        {
          "title": "למה בינה מלאכותית מקומית תופסת כל כך הרבה",
          "content": [
            "מודל שפה הוא קובץ משקלים גדול מאוד. כל גודל או קוונטיזציה חדשים הם הורדה מלאה נוספת.",
            "שמות התיקיות מתחילים בנקודה או שהן בתוך מטמון, ולכן Finder וסייר הקבצים מסתירים אותן."
          ]
        },
        {
          "title": "מחיקה בכלים עצמם",
          "content": [
            "ב-Ollama הפקודה ollama list מציגה מודלים ו-ollama rm עם השם מוחקת אחד. ב-LM Studio מוחקים ב-My Models. בגרסאות חדשות של כלי Hugging Face יש hf cache ls ו-hf cache rm; ראו hf cache --help.",
            "אם העברתם את האחסון עם OLLAMA_MODELS, ‏HF_HOME או הגדרה ב-LM Studio, חפשו שם."
          ]
        },
        {
          "title": "ניקוי node_modules ישנים",
          "content": [
            "כל פרויקט JavaScript שומר עותק משלו של התלויות, לא פעם מאות מגה־בייט. npx npkill מציג אותם ב-Mac וב-Windows ומאפשר למחוק אחד אחד.",
            "עשו זאת רק בפרויקטים שאינם רצים, והריצו npm install כשתחזרו."
          ]
        },
        {
          "title": "הכול ברשימה אחת ב-Mac",
          "content": [
            "Disk Mop ל-Mac (גרסה 1.1.22 ומעלה מ-diskmop.com) מרכז מודלים של LM Studio, ‏Hugging Face ו-Ollama ותיקיות node_modules בלשונית בינה מלאכותית ופיתוח.",
            "נבדקות רק תיקיות ברירת המחדל של המודלים, קבצי Ollama שמודל אחר משתמש בהם נשמרים, ודיסקים אחרים ושיתופי רשת אינם נסרקים."
          ]
        }
      ],
      "faq": [
        {
          "question": "בטוח למחוק מודלים שהורדו?",
          "answer": "כן, אם אפשר להוריד שוב. שמרו מודלים שאימנתם או שכבר אינם מפורסמים."
        },
        {
          "question": "למה מחיקת מודל Ollama פינתה מעט מקום?",
          "answer": "מודלים עם אותו בסיס חולקים קבצים, שנשארים עד למחיקת האחרון."
        },
        {
          "question": "האם מחיקת node_modules הורסת את הפרויקט?",
          "answer": "הקוד לא משתנה. הוא ירוץ לאחר התקנת התלויות מחדש."
        },
        {
          "question": "למה הדיסק עדיין מלא?",
          "answer": "קבצים בפח עדיין תופסים מקום. רוקנו אותו."
        }
      ],
      "verdict": [
        "בדקו קודם את שלוש תיקיות המודלים ואז פרויקטים ישנים. הסרת מה שאפשר להוריד שוב היא לרוב הדרך המהירה להחזיר עשרות ג׳יגה־בייט."
      ],
      "ctaText": "הורידו את Disk Mop ל-Mac בחינם"
    },
    "id": {
      "title": "Lokasi Model Ollama dan LM Studio serta Cara Menghapusnya",
      "metaDescription": "Model AI lokal memakan puluhan GB. Temukan folder Ollama, LM Studio, dan Hugging Face di Mac dan Windows, hapus dengan aman, dan bersihkan node_modules.",
      "subtitle": "Rebut kembali ruang yang dipakai model AI unduhan dan dependensi lama",
      "intro": [
        "Jawaban singkat: Ollama menyimpan model di .ollama/models pada folder beranda, LM Studio di .lmstudio/models, dan Hugging Face di .cache/huggingface/hub. Satu model bisa memakan beberapa hingga puluhan gigabyte.",
        "Folder ini tersembunyi, jadi model yang hanya dicoba sekali mudah terlupa, begitu pula node_modules proyek lama."
      ],
      "keyTakeaways": [
        "Bila bisa, hapus lewat alatnya: ollama rm, My Models di LM Studio, atau perintah hf cache.",
        "Jangan hapus manual file di folder blobs Ollama: beberapa model bisa berbagi file.",
        "Selama package.json dan file lock ada, node_modules bisa dibuat ulang dengan npm install."
      ],
      "dataTable": {
        "caption": "Lokasi bawaan model AI dan dependensi",
        "columns": [
          "Alat",
          "Di Mac",
          "Di Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (versi lama)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "Di dalam tiap proyek",
            "Di dalam tiap proyek"
          ]
        ]
      },
      "howTo": {
        "name": "Hapus model tak terpakai dan node_modules di Mac dengan Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Buka tab",
            "text": "Pilih File besar & duplikat, lalu tab AI & pengembang."
          },
          {
            "name": "Mulai pencarian",
            "text": "Model dan folder node_modules tampil dengan ukuran dan waktu perubahan. Tidak ada yang dicentang."
          },
          {
            "name": "Centang yang tak dipakai",
            "text": "Periksa nama tiap model dan proyek."
          },
          {
            "name": "Pindahkan ke Sampah",
            "text": "Pindahkan yang dicentang, lalu kosongkan Tong Sampah."
          }
        ]
      },
      "sections": [
        {
          "title": "Mengapa AI lokal boros ruang",
          "content": [
            "Model bahasa adalah file bobot yang sangat besar. Setiap ukuran atau kuantisasi baru yang dicoba berarti unduhan penuh lagi.",
            "Foldernya diawali titik atau berada di cache, sehingga Finder dan File Explorer menyembunyikannya."
          ]
        },
        {
          "title": "Menghapus dengan alat bawaan",
          "content": [
            "Di Ollama, ollama list menampilkan model dan ollama rm diikuti nama menghapusnya. Di LM Studio gunakan My Models. Versi terbaru alat Hugging Face menyediakan hf cache ls dan hf cache rm; lihat hf cache --help.",
            "Jika lokasi dipindah lewat OLLAMA_MODELS, HF_HOME, atau pengaturan LM Studio, periksa folder itu."
          ]
        },
        {
          "title": "Membersihkan node_modules lama",
          "content": [
            "Tiap proyek JavaScript menyimpan salinan dependensinya sendiri, sering ratusan megabyte. npx npkill mendaftarnya di Mac dan Windows dan menghapus satu per satu.",
            "Lakukan hanya pada proyek yang tidak sedang dijalankan, lalu jalankan npm install saat kembali."
          ]
        },
        {
          "title": "Semua dalam satu daftar di Mac",
          "content": [
            "Disk Mop untuk Mac (versi 1.1.22 atau lebih baru dari diskmop.com) mengumpulkan model LM Studio, Hugging Face, Ollama, dan node_modules di tab AI & pengembang.",
            "Hanya folder model bawaan yang diperiksa, file Ollama yang masih dipakai model lain dipertahankan, dan disk lain atau berbagi jaringan tidak dicari."
          ]
        }
      ],
      "faq": [
        {
          "question": "Amankah menghapus model yang diunduh?",
          "answer": "Aman jika bisa diunduh lagi. Simpan model buatan sendiri atau yang sudah tidak diterbitkan."
        },
        {
          "question": "Mengapa ruang yang bebas sedikit?",
          "answer": "Model berbasis sama berbagi file, yang tetap ada sampai model terakhir dihapus."
        },
        {
          "question": "Apakah menghapus node_modules merusak proyek?",
          "answer": "Kode tidak disentuh. Proyek berjalan lagi setelah dependensi dipasang ulang."
        },
        {
          "question": "Mengapa disk masih penuh?",
          "answer": "File di Tong Sampah masih memakan ruang. Kosongkan."
        }
      ],
      "verdict": [
        "Periksa dulu tiga folder model, lalu proyek lama. Menghapus yang bisa diunduh lagi biasanya cara tercepat mendapatkan puluhan gigabyte."
      ],
      "ctaText": "Unduh Disk Mop untuk Mac gratis"
    },
    "ko": {
      "title": "Ollama와 LM Studio 모델 저장 위치와 삭제 방법",
      "metaDescription": "로컬 AI 모델은 수십 GB를 차지합니다. Mac과 Windows에서 Ollama, LM Studio, Hugging Face 폴더를 찾아 안전하게 삭제하고 node_modules를 정리하세요.",
      "subtitle": "내려받은 AI 모델과 오래된 프로젝트 의존성이 차지한 공간 되찾기",
      "intro": [
        "요약: Ollama는 홈 폴더의 .ollama/models, LM Studio는 .lmstudio/models, Hugging Face는 .cache/huggingface/hub에 모델을 저장합니다. 모델 하나가 수 GB에서 수십 GB에 이릅니다.",
        "숨김 폴더라서 한 번 써 본 모델은 잊기 쉽습니다. 더 이상 작업하지 않는 프로젝트의 node_modules도 마찬가지입니다."
      ],
      "keyTakeaways": [
        "가능하면 각 도구로 삭제하세요: ollama rm, LM Studio의 My Models, hf cache 명령.",
        "Ollama의 blobs 폴더를 직접 지우지 마세요. 여러 모델이 같은 파일을 공유할 수 있습니다.",
        "package.json과 잠금 파일이 있으면 npm install로 node_modules를 다시 만들 수 있습니다."
      ],
      "dataTable": {
        "caption": "로컬 AI 모델과 의존성의 기본 위치",
        "columns": [
          "도구",
          "Mac",
          "Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (이전 버전)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "각 프로젝트 폴더 안",
            "각 프로젝트 폴더 안"
          ]
        ]
      },
      "howTo": {
        "name": "Mac의 Disk Mop으로 안 쓰는 모델과 node_modules 제거하기",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "탭 열기",
            "text": "대용량 및 중복 파일을 선택한 뒤 AI·개발 탭을 엽니다."
          },
          {
            "name": "검색 시작",
            "text": "모델과 node_modules가 크기, 마지막 변경 시점과 함께 표시됩니다. 아무것도 선택되어 있지 않습니다."
          },
          {
            "name": "안 쓰는 것 선택",
            "text": "모델과 프로젝트 이름을 확인하고 선택합니다."
          },
          {
            "name": "휴지통으로 이동",
            "text": "선택 항목을 옮기고 휴지통을 비워 공간을 확보합니다."
          }
        ]
      },
      "sections": [
        {
          "title": "로컬 AI가 공간을 많이 쓰는 이유",
          "content": [
            "언어 모델은 매우 큰 가중치 파일입니다. 크기나 양자화를 바꿔 시험할 때마다 전체를 새로 받습니다.",
            "폴더 이름이 점으로 시작하거나 캐시 안에 있어 Finder와 파일 탐색기에서는 기본적으로 보이지 않습니다."
          ]
        },
        {
          "title": "각 도구로 삭제하기",
          "content": [
            "Ollama는 ollama list로 확인하고 ollama rm 뒤에 이름을 붙여 삭제합니다. LM Studio는 My Models에서 삭제합니다. 최신 Hugging Face 명령줄 도구는 hf cache ls와 hf cache rm을 제공합니다(hf cache --help 참고).",
            "OLLAMA_MODELS, HF_HOME, LM Studio 설정으로 위치를 옮겼다면 그 폴더를 확인하세요."
          ]
        },
        {
          "title": "오래된 node_modules 정리",
          "content": [
            "JavaScript 프로젝트는 각자 의존성 사본을 가지며 수백 MB가 되기도 합니다. npx npkill은 Mac과 Windows에서 이를 나열해 하나씩 지울 수 있게 합니다.",
            "실행 중이 아닌 프로젝트에서만 지우고, 다시 작업할 때 npm install을 실행하세요."
          ]
        },
        {
          "title": "Mac에서 한 목록으로 보기",
          "content": [
            "Mac용 Disk Mop(diskmop.com의 1.1.22 이상)은 LM Studio, Hugging Face, Ollama 모델과 프로젝트의 node_modules를 AI·개발 탭에 모읍니다.",
            "모델은 기본 폴더만 확인하고, 다른 모델이 쓰는 Ollama 파일은 남기며, 다른 디스크나 네트워크 공유는 검색하지 않습니다."
          ]
        }
      ],
      "faq": [
        {
          "question": "내려받은 모델을 지워도 안전한가요?",
          "answer": "다시 받을 수 있다면 안전합니다. 직접 학습·변환했거나 공개가 중단된 모델은 보관하세요."
        },
        {
          "question": "Ollama 모델을 지웠는데 공간이 조금만 늘었어요.",
          "answer": "같은 기반의 모델은 파일을 공유하며 마지막 모델을 지울 때까지 남습니다."
        },
        {
          "question": "node_modules를 지우면 프로젝트가 망가지나요?",
          "answer": "코드는 그대로입니다. 의존성을 다시 설치해야 실행됩니다."
        },
        {
          "question": "휴지통으로 옮겼는데 왜 디스크가 그대로인가요?",
          "answer": "휴지통의 파일도 공간을 차지합니다. 비우세요."
        }
      ],
      "verdict": [
        "먼저 세 개의 모델 폴더, 그다음 오래된 프로젝트를 확인하세요. 다시 받을 수 있는 것을 지우는 것이 수십 GB를 되찾는 가장 빠른 방법입니다."
      ],
      "ctaText": "Mac용 Disk Mop 무료 다운로드"
    },
    "pl": {
      "title": "Gdzie Ollama i LM Studio trzymają modele i jak je usunąć",
      "metaDescription": "Lokalne modele AI zajmują dziesiątki GB. Znajdź foldery Ollama, LM Studio i Hugging Face na Macu i Windows, usuń je bezpiecznie i wyczyść node_modules.",
      "subtitle": "Odzyskaj miejsce zajęte przez pobrane modele i stare zależności projektów",
      "intro": [
        "W skrócie: Ollama przechowuje modele w .ollama/models w katalogu domowym, LM Studio w .lmstudio/models, a Hugging Face w .cache/huggingface/hub. Jeden model zajmuje od kilku do kilkudziesięciu gigabajtów.",
        "To foldery ukryte, więc raz wypróbowany model łatwo zapomnieć, podobnie jak node_modules porzuconych projektów."
      ],
      "keyTakeaways": [
        "Gdy się da, usuwaj narzędziem: ollama rm, My Models w LM Studio lub polecenia hf cache.",
        "Nie kasuj ręcznie plików z folderu blobs w Ollama: kilka modeli może je współdzielić.",
        "Dopóki są package.json i plik blokady, node_modules odtworzy npm install."
      ],
      "dataTable": {
        "caption": "Domyślne położenie modeli i zależności",
        "columns": [
          "Narzędzie",
          "Mac",
          "Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (starsze wersje)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "W folderze każdego projektu",
            "W folderze każdego projektu"
          ]
        ]
      },
      "howTo": {
        "name": "Usuwanie zbędnych modeli i node_modules na Macu z Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Otwórz kartę",
            "text": "Wybierz Duże pliki i duplikaty, potem kartę AI i programowanie."
          },
          {
            "name": "Uruchom wyszukiwanie",
            "text": "Pojawią się modele i foldery node_modules z rozmiarem i datą zmiany. Nic nie jest zaznaczone."
          },
          {
            "name": "Zaznacz zbędne",
            "text": "Sprawdź nazwę każdego modelu i projektu."
          },
          {
            "name": "Przenieś do Kosza",
            "text": "Przenieś zaznaczone i opróżnij Kosz, by zwolnić miejsce."
          }
        ]
      },
      "sections": [
        {
          "title": "Dlaczego lokalne AI zajmuje tyle miejsca",
          "content": [
            "Model językowy to bardzo duży plik wag. Każdy nowy rozmiar lub kwantyzacja to kolejne pełne pobranie.",
            "Foldery zaczynają się od kropki lub leżą w pamięci podręcznej, więc Finder i Eksplorator domyślnie ich nie pokazują."
          ]
        },
        {
          "title": "Usuwanie narzędziami",
          "content": [
            "W Ollama polecenie ollama list pokazuje modele, a ollama rm z nazwą usuwa jeden. W LM Studio użyj My Models. Nowsze wersje narzędzia Hugging Face mają hf cache ls i hf cache rm; zobacz hf cache --help.",
            "Jeśli przeniosłeś magazyn przez OLLAMA_MODELS, HF_HOME lub ustawienie LM Studio, szukaj tam."
          ]
        },
        {
          "title": "Czyszczenie starych node_modules",
          "content": [
            "Każdy projekt JavaScript ma własną kopię zależności, często setki megabajtów. npx npkill wypisuje je na Macu i Windows i pozwala usuwać pojedynczo.",
            "Rób to tylko w nieuruchomionych projektach, a po powrocie wykonaj npm install."
          ]
        },
        {
          "title": "Wszystko na jednej liście na Macu",
          "content": [
            "Disk Mop dla Maca (wersja 1.1.22 lub nowsza z diskmop.com) zbiera modele LM Studio, Hugging Face i Ollama oraz node_modules na karcie AI i programowanie.",
            "Zagląda tylko do domyślnych folderów modeli, zachowuje pliki Ollama używane przez inny model i nie przeszukuje innych dysków ani udziałów sieciowych."
          ]
        }
      ],
      "faq": [
        {
          "question": "Czy usuwanie pobranych modeli jest bezpieczne?",
          "answer": "Tak, jeśli można je pobrać ponownie. Zachowaj własnoręcznie wytrenowane lub już niepublikowane."
        },
        {
          "question": "Czemu usunięcie modelu Ollama dało mało miejsca?",
          "answer": "Modele o tej samej bazie dzielą pliki, które zostają do usunięcia ostatniego."
        },
        {
          "question": "Czy usunięcie node_modules zepsuje projekt?",
          "answer": "Kod pozostaje. Uruchomisz go po ponownej instalacji zależności."
        },
        {
          "question": "Czemu dysk nadal jest pełny?",
          "answer": "Pliki w Koszu wciąż zajmują miejsce. Opróżnij go."
        }
      ],
      "verdict": [
        "Najpierw sprawdź trzy foldery modeli, potem stare projekty. Usunięcie tego, co można pobrać ponownie, to zwykle najszybszy sposób na odzyskanie dziesiątek gigabajtów."
      ],
      "ctaText": "Pobierz Disk Mop dla Maca za darmo"
    },
    "ro": {
      "title": "Unde păstrează Ollama și LM Studio modelele și cum le ștergi",
      "metaDescription": "Modelele AI locale ocupă zeci de GB. Găsește dosarele Ollama, LM Studio și Hugging Face pe Mac și Windows, șterge-le în siguranță și curăță node_modules.",
      "subtitle": "Recuperează spațiul ocupat de modele descărcate și dependențe vechi",
      "intro": [
        "Pe scurt: Ollama păstrează modelele în .ollama/models din dosarul personal, LM Studio în .lmstudio/models, iar Hugging Face în .cache/huggingface/hub. Un model poate ocupa de la câțiva la zeci de gigaocteți.",
        "Sunt dosare ascunse, așa că un model încercat o dată se uită ușor, la fel ca node_modules din proiecte abandonate."
      ],
      "keyTakeaways": [
        "Când se poate, șterge cu instrumentul propriu: ollama rm, My Models în LM Studio sau comenzile hf cache.",
        "Nu șterge manual fișiere din dosarul blobs al Ollama: mai multe modele le pot folosi în comun.",
        "Cât timp rămân package.json și fișierul de blocare, node_modules se reface cu npm install."
      ],
      "dataTable": {
        "caption": "Locațiile implicite ale modelelor și dependențelor",
        "columns": [
          "Instrument",
          "Pe Mac",
          "Pe Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (versiuni vechi)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "În fiecare proiect",
            "În fiecare proiect"
          ]
        ]
      },
      "howTo": {
        "name": "Eliminarea modelelor nefolosite și a node_modules pe Mac cu Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Deschide fila",
            "text": "Alege Fișiere mari și duplicate, apoi fila AI și dezvoltare."
          },
          {
            "name": "Pornește căutarea",
            "text": "Apar modelele și dosarele node_modules cu mărimea și ultima modificare. Nimic nu e bifat."
          },
          {
            "name": "Bifează ce nu folosești",
            "text": "Verifică numele fiecărui model și proiect."
          },
          {
            "name": "Mută în Coș",
            "text": "Mută elementele bifate și golește Coșul pentru a elibera spațiul."
          }
        ]
      },
      "sections": [
        {
          "title": "De ce ocupă atât AI-ul local",
          "content": [
            "Un model lingvistic este un fișier foarte mare de ponderi. Fiecare mărime sau cuantizare încercată este încă o descărcare completă.",
            "Dosarele încep cu punct sau stau într-un cache, așa că Finder și File Explorer le ascund implicit."
          ]
        },
        {
          "title": "Ștergerea cu instrumentele proprii",
          "content": [
            "În Ollama, ollama list arată modelele, iar ollama rm urmat de nume șterge unul. În LM Studio folosește My Models. Versiunile recente ale instrumentului Hugging Face au hf cache ls și hf cache rm; vezi hf cache --help.",
            "Dacă ai mutat stocarea cu OLLAMA_MODELS, HF_HOME sau o setare din LM Studio, caută acolo."
          ]
        },
        {
          "title": "Curățarea node_modules vechi",
          "content": [
            "Fiecare proiect JavaScript are propria copie a dependențelor, adesea sute de megaocteți. npx npkill le listează pe Mac și Windows și permite ștergerea una câte una.",
            "Fă asta doar în proiecte oprite și rulează npm install când revii."
          ]
        },
        {
          "title": "Totul într-o listă pe Mac",
          "content": [
            "Disk Mop pentru Mac (versiunea 1.1.22 sau mai nouă de pe diskmop.com) adună modelele LM Studio, Hugging Face și Ollama și dosarele node_modules în fila AI și dezvoltare.",
            "Caută modelele doar în dosarele implicite, păstrează fișierele Ollama folosite de alt model și nu caută pe alte discuri sau în rețea."
          ]
        }
      ],
      "faq": [
        {
          "question": "E sigur să șterg modelele descărcate?",
          "answer": "Da, dacă le poți descărca din nou. Păstrează-le pe cele antrenate de tine sau care nu mai sunt publicate."
        },
        {
          "question": "De ce ștergerea unui model Ollama eliberează puțin?",
          "answer": "Modelele cu aceeași bază folosesc fișiere comune, care rămân până la ultimul."
        },
        {
          "question": "Ștergerea node_modules strică proiectul?",
          "answer": "Codul rămâne neatins. Va rula după reinstalarea dependențelor."
        },
        {
          "question": "De ce discul e încă plin?",
          "answer": "Fișierele din Coș ocupă în continuare spațiu. Golește-l."
        }
      ],
      "verdict": [
        "Verifică întâi cele trei dosare de modele, apoi proiectele vechi. Eliminarea a ceea ce poți descărca din nou este de obicei cea mai rapidă cale de a câștiga zeci de gigaocteți."
      ],
      "ctaText": "Descarcă gratuit Disk Mop pentru Mac"
    },
    "ru": {
      "title": "Где Ollama и LM Studio хранят модели и как их удалить",
      "metaDescription": "Локальные ИИ-модели занимают десятки гигабайт. Где Ollama, LM Studio и Hugging Face хранят их на Mac и Windows, как удалить и очистить node_modules.",
      "subtitle": "Верните место, занятое скачанными моделями и старыми зависимостями проектов",
      "intro": [
        "Коротко: Ollama хранит модели в папке .ollama/models в домашнем каталоге, LM Studio — в .lmstudio/models, Hugging Face — в .cache/huggingface/hub. Одна модель занимает от нескольких до десятков гигабайт.",
        "Эти папки скрыты, поэтому однажды опробованные модели легко забываются — как и node_modules заброшенных проектов."
      ],
      "keyTakeaways": [
        "По возможности удаляйте средствами самого инструмента: ollama rm, раздел My Models в LM Studio или команды hf cache.",
        "Не удаляйте вручную файлы в папке blobs у Ollama: несколько моделей могут использовать один файл.",
        "Пока есть package.json и lock-файл, node_modules восстанавливается командой npm install."
      ],
      "dataTable": {
        "caption": "Стандартные расположения моделей и зависимостей",
        "columns": [
          "Инструмент",
          "Mac",
          "Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (старые версии)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "В папке каждого проекта",
            "В папке каждого проекта"
          ]
        ]
      },
      "howTo": {
        "name": "Удаление лишних моделей и node_modules на Mac с Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Откройте вкладку",
            "text": "Выберите «Большие файлы и дубликаты», затем вкладку «ИИ и разработка»."
          },
          {
            "name": "Запустите поиск",
            "text": "Появятся модели и папки node_modules с размером и датой изменения. Ничего не отмечено."
          },
          {
            "name": "Отметьте ненужное",
            "text": "Проверьте название каждой модели и проекта."
          },
          {
            "name": "Переместите в Корзину",
            "text": "Переместите отмеченное и очистите Корзину, чтобы освободить место."
          }
        ]
      },
      "sections": [
        {
          "title": "Почему локальный ИИ занимает столько места",
          "content": [
            "Языковая модель — это очень большой файл весов. Каждый новый размер или квантование — ещё одна полная загрузка.",
            "Папки начинаются с точки или лежат в кэше, поэтому Finder и Проводник по умолчанию их не показывают."
          ]
        },
        {
          "title": "Удаление средствами инструментов",
          "content": [
            "В Ollama команда ollama list показывает модели, а ollama rm с именем удаляет одну. В LM Studio удаляйте в разделе My Models. В новых версиях утилиты Hugging Face есть hf cache ls и hf cache rm; см. hf cache --help.",
            "Если вы перенесли хранилище через OLLAMA_MODELS, HF_HOME или настройки LM Studio, ищите там."
          ]
        },
        {
          "title": "Очистка старых node_modules",
          "content": [
            "Каждый JavaScript-проект хранит свою копию зависимостей, часто сотни мегабайт. npx npkill перечисляет их на Mac и Windows и позволяет удалять по одной.",
            "Удаляйте только в проектах, которые сейчас не запущены, а вернувшись, выполните npm install."
          ]
        },
        {
          "title": "Всё в одном списке на Mac",
          "content": [
            "Disk Mop для Mac (версия 1.1.22 и новее с diskmop.com) собирает модели LM Studio, Hugging Face и Ollama и папки node_modules на вкладке «ИИ и разработка».",
            "Проверяются только стандартные папки моделей, файлы Ollama, нужные другой модели, сохраняются, другие диски и сетевые папки не просматриваются."
          ]
        }
      ],
      "faq": [
        {
          "question": "Безопасно ли удалять скачанные модели?",
          "answer": "Да, если их можно скачать снова. Сохраните обученные вами или снятые с публикации."
        },
        {
          "question": "Почему удаление модели Ollama дало мало места?",
          "answer": "Модели на одной основе делят файлы, они остаются до удаления последней."
        },
        {
          "question": "Сломает ли удаление node_modules проект?",
          "answer": "Код не меняется. Запуск возможен после повторной установки зависимостей."
        },
        {
          "question": "Почему диск всё ещё заполнен?",
          "answer": "Файлы в Корзине тоже занимают место. Очистите её."
        }
      ],
      "verdict": [
        "Сначала проверьте три папки моделей, затем старые проекты. Удалить то, что можно скачать снова, — обычно самый быстрый способ вернуть десятки гигабайт."
      ],
      "ctaText": "Скачать Disk Mop для Mac бесплатно"
    },
    "th": {
      "title": "โมเดลของ Ollama และ LM Studio เก็บไว้ที่ไหน และลบอย่างไร",
      "metaDescription": "โมเดล AI ในเครื่องกินพื้นที่หลายสิบ GB ค้นหาโฟลเดอร์ของ Ollama, LM Studio และ Hugging Face บน Mac และ Windows ลบอย่างปลอดภัย และล้าง node_modules",
      "subtitle": "เรียกคืนพื้นที่จากโมเดล AI ที่ดาวน์โหลดและแพ็กเกจของโปรเจกต์เก่า",
      "intro": [
        "คำตอบสั้น ๆ: Ollama เก็บโมเดลไว้ที่ .ollama/models ในโฟลเดอร์ผู้ใช้ LM Studio ที่ .lmstudio/models และ Hugging Face ที่ .cache/huggingface/hub โมเดลหนึ่งมีขนาดตั้งแต่ไม่กี่ไปจนถึงหลายสิบกิกะไบต์",
        "เป็นโฟลเดอร์ซ่อน โมเดลที่ลองครั้งเดียวจึงถูกลืมง่าย เช่นเดียวกับ node_modules ของโปรเจกต์ที่ไม่ได้ทำแล้ว"
      ],
      "keyTakeaways": [
        "หากทำได้ให้ลบด้วยเครื่องมือนั้นเอง: ollama rm, My Models ใน LM Studio หรือคำสั่ง hf cache",
        "อย่าลบไฟล์ในโฟลเดอร์ blobs ของ Ollama ด้วยมือ เพราะหลายโมเดลอาจใช้ไฟล์ร่วมกัน",
        "ตราบใดที่ยังมี package.json และไฟล์ lock สร้าง node_modules ใหม่ได้ด้วย npm install"
      ],
      "dataTable": {
        "caption": "ตำแหน่งเริ่มต้นของโมเดลและแพ็กเกจ",
        "columns": [
          "เครื่องมือ",
          "บน Mac",
          "บน Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (รุ่นเก่า)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "ในแต่ละโปรเจกต์",
            "ในแต่ละโปรเจกต์"
          ]
        ]
      },
      "howTo": {
        "name": "ลบโมเดลและ node_modules ที่ไม่ใช้บน Mac ด้วย Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "เปิดแท็บ",
            "text": "เลือกไฟล์ใหญ่และไฟล์ซ้ำ แล้วเปิดแท็บ AI และนักพัฒนา"
          },
          {
            "name": "เริ่มค้นหา",
            "text": "แสดงโมเดลและโฟลเดอร์ node_modules พร้อมขนาดและเวลาแก้ไขล่าสุด ไม่มีรายการใดถูกเลือกไว้"
          },
          {
            "name": "เลือกที่ไม่ใช้แล้ว",
            "text": "ตรวจชื่อโมเดลและโปรเจกต์ก่อนเลือก"
          },
          {
            "name": "ย้ายไปถังขยะ",
            "text": "ย้ายรายการที่เลือก แล้วล้างถังขยะเพื่อคืนพื้นที่"
          }
        ]
      },
      "sections": [
        {
          "title": "ทำไม AI ในเครื่องจึงกินพื้นที่",
          "content": [
            "โมเดลภาษาคือไฟล์น้ำหนักขนาดใหญ่มาก ทุกขนาดหรือการควอนไทซ์ใหม่ที่ลองคือการดาวน์โหลดเต็มอีกครั้ง",
            "โฟลเดอร์ขึ้นต้นด้วยจุดหรืออยู่ในแคช Finder และ File Explorer จึงซ่อนไว้ตามค่าเริ่มต้น"
          ]
        },
        {
          "title": "ลบด้วยเครื่องมือของแต่ละตัว",
          "content": [
            "สำหรับ Ollama ใช้ ollama list ดูโมเดล และ ollama rm ตามด้วยชื่อเพื่อลบ ใน LM Studio ลบจาก My Models เครื่องมือ Hugging Face รุ่นใหม่มี hf cache ls และ hf cache rm ดูวิธีใช้ด้วย hf cache --help",
            "หากย้ายที่เก็บด้วย OLLAMA_MODELS, HF_HOME หรือการตั้งค่าใน LM Studio ให้ดูที่โฟลเดอร์นั้น"
          ]
        },
        {
          "title": "ล้าง node_modules เก่า",
          "content": [
            "โปรเจกต์ JavaScript แต่ละตัวมีสำเนาแพ็กเกจของตัวเอง มักหลายร้อยเมกะไบต์ คำสั่ง npx npkill แสดงรายการบน Mac และ Windows และลบทีละอันได้",
            "ลบเฉพาะโปรเจกต์ที่ไม่ได้รันอยู่ และรัน npm install เมื่อกลับมาทำต่อ"
          ]
        },
        {
          "title": "ดูทั้งหมดในรายการเดียวบน Mac",
          "content": [
            "Disk Mop สำหรับ Mac (เวอร์ชัน 1.1.22 ขึ้นไปจาก diskmop.com) รวมโมเดลของ LM Studio, Hugging Face, Ollama และ node_modules ไว้ในแท็บ AI และนักพัฒนา",
            "ตรวจเฉพาะโฟลเดอร์โมเดลเริ่มต้น เก็บไฟล์ Ollama ที่โมเดลอื่นยังใช้ และไม่ค้นในดิสก์อื่นหรือเครือข่าย"
          ]
        }
      ],
      "faq": [
        {
          "question": "ลบโมเดลที่ดาวน์โหลดปลอดภัยไหม",
          "answer": "ปลอดภัยถ้าดาวน์โหลดใหม่ได้ ควรเก็บโมเดลที่ฝึกเองหรือไม่เผยแพร่แล้ว"
        },
        {
          "question": "ทำไมลบโมเดล Ollama แล้วได้พื้นที่น้อย",
          "answer": "โมเดลฐานเดียวกันใช้ไฟล์ร่วมกัน ไฟล์จะอยู่จนกว่าจะลบโมเดลสุดท้าย"
        },
        {
          "question": "ลบ node_modules แล้วโปรเจกต์พังไหม",
          "answer": "โค้ดไม่ถูกแตะ ต้องติดตั้งแพ็กเกจใหม่จึงจะรันได้"
        },
        {
          "question": "ทำไมดิสก์ยังเต็ม",
          "answer": "ไฟล์ในถังขยะยังกินพื้นที่ ให้ล้างถังขยะ"
        }
      ],
      "verdict": [
        "ตรวจโฟลเดอร์โมเดลทั้งสามก่อน แล้วจึงดูโปรเจกต์เก่า การลบสิ่งที่ดาวน์โหลดใหม่ได้มักเป็นวิธีเร็วที่สุดในการคืนพื้นที่หลายสิบกิกะไบต์"
      ],
      "ctaText": "ดาวน์โหลด Disk Mop สำหรับ Mac ฟรี"
    },
    "vi": {
      "title": "Ollama và LM Studio lưu mô hình ở đâu, cách xóa",
      "metaDescription": "Mô hình AI cục bộ chiếm hàng chục GB. Tìm thư mục của Ollama, LM Studio, Hugging Face trên Mac và Windows, xóa an toàn và dọn node_modules.",
      "subtitle": "Lấy lại dung lượng của mô hình đã tải và thư viện phụ thuộc cũ",
      "intro": [
        "Trả lời ngắn: Ollama lưu mô hình ở .ollama/models trong thư mục người dùng, LM Studio ở .lmstudio/models, Hugging Face ở .cache/huggingface/hub. Một mô hình có thể từ vài đến hàng chục gigabyte.",
        "Đây là thư mục ẩn nên mô hình thử một lần rất dễ bị quên, cũng như node_modules của dự án cũ."
      ],
      "keyTakeaways": [
        "Nếu được, hãy xóa bằng chính công cụ: ollama rm, My Models trong LM Studio hoặc lệnh hf cache.",
        "Đừng tự xóa tệp trong thư mục blobs của Ollama: nhiều mô hình có thể dùng chung.",
        "Còn package.json và tệp lock thì node_modules tạo lại được bằng npm install."
      ],
      "dataTable": {
        "caption": "Vị trí mặc định của mô hình và thư viện phụ thuộc",
        "columns": [
          "Công cụ",
          "Trên Mac",
          "Trên Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio (bản cũ)",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "Trong từng dự án",
            "Trong từng dự án"
          ]
        ]
      },
      "howTo": {
        "name": "Xóa mô hình không dùng và node_modules trên Mac bằng Disk Mop",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "Mở thẻ",
            "text": "Chọn Tệp lớn & tệp trùng lặp, rồi thẻ AI & lập trình."
          },
          {
            "name": "Bắt đầu tìm",
            "text": "Mô hình và thư mục node_modules hiện kèm dung lượng và thời điểm thay đổi. Không mục nào được chọn sẵn."
          },
          {
            "name": "Chọn mục không dùng",
            "text": "Kiểm tra tên từng mô hình và dự án."
          },
          {
            "name": "Chuyển vào Thùng rác",
            "text": "Chuyển mục đã chọn rồi dọn Thùng rác để giải phóng dung lượng."
          }
        ]
      },
      "sections": [
        {
          "title": "Vì sao AI cục bộ tốn chỗ",
          "content": [
            "Mô hình ngôn ngữ là tệp trọng số rất lớn. Mỗi kích cỡ hay mức lượng tử hóa mới là một lần tải đầy đủ nữa.",
            "Thư mục bắt đầu bằng dấu chấm hoặc nằm trong cache nên Finder và File Explorer mặc định ẩn đi."
          ]
        },
        {
          "title": "Xóa bằng công cụ của chúng",
          "content": [
            "Với Ollama, ollama list xem mô hình, ollama rm kèm tên để xóa. Trong LM Studio dùng My Models. Bản mới của công cụ Hugging Face có hf cache ls và hf cache rm; xem hf cache --help.",
            "Nếu đã đổi nơi lưu bằng OLLAMA_MODELS, HF_HOME hay cài đặt LM Studio, hãy xem thư mục đó."
          ]
        },
        {
          "title": "Dọn node_modules cũ",
          "content": [
            "Mỗi dự án JavaScript giữ bản sao thư viện riêng, thường hàng trăm megabyte. npx npkill liệt kê trên Mac và Windows và xóa từng cái.",
            "Chỉ xóa ở dự án đang không chạy, khi quay lại hãy chạy npm install."
          ]
        },
        {
          "title": "Xem tất cả trong một danh sách trên Mac",
          "content": [
            "Disk Mop cho Mac (bản 1.1.22 trở lên từ diskmop.com) gom mô hình LM Studio, Hugging Face, Ollama và node_modules vào thẻ AI & lập trình.",
            "Chỉ xem thư mục mô hình mặc định, giữ lại tệp Ollama mà mô hình khác còn dùng và không tìm trên ổ khác hay mạng."
          ]
        }
      ],
      "faq": [
        {
          "question": "Xóa mô hình đã tải có an toàn không?",
          "answer": "Có, nếu tải lại được. Hãy giữ mô hình tự huấn luyện hoặc không còn được phát hành."
        },
        {
          "question": "Vì sao xóa mô hình Ollama chỉ được ít chỗ?",
          "answer": "Mô hình cùng nền dùng chung tệp, tệp còn lại đến khi xóa mô hình cuối."
        },
        {
          "question": "Xóa node_modules có hỏng dự án không?",
          "answer": "Mã nguồn không đổi. Cần cài lại thư viện mới chạy được."
        },
        {
          "question": "Vì sao ổ đĩa vẫn đầy?",
          "answer": "Tệp trong Thùng rác vẫn chiếm chỗ. Hãy dọn sạch."
        }
      ],
      "verdict": [
        "Xem trước ba thư mục mô hình, sau đó là dự án cũ. Xóa những gì tải lại được thường là cách nhanh nhất để lấy lại hàng chục gigabyte."
      ],
      "ctaText": "Tải Disk Mop cho Mac miễn phí"
    },
    "zh-Hans": {
      "title": "Ollama 和 LM Studio 的模型存放在哪里，如何删除",
      "metaDescription": "本地 AI 模型可能占用数十 GB。了解 Ollama、LM Studio 和 Hugging Face 在 Mac 与 Windows 上的存放位置，如何安全删除，以及清理旧的 node_modules。",
      "subtitle": "收回下载的 AI 模型和旧项目依赖占用的空间",
      "intro": [
        "简短回答：Ollama 把模型存放在用户主目录的 .ollama/models，LM Studio 在 .lmstudio/models，Hugging Face 在 .cache/huggingface/hub。单个模型从几 GB 到几十 GB 不等。",
        "这些都是隐藏文件夹，只试过一次的模型很容易被忘记，不再维护的项目里的 node_modules 也是如此。"
      ],
      "keyTakeaways": [
        "尽量用各工具自带的方式删除：ollama rm、LM Studio 的 My Models 或 hf cache 命令。",
        "不要手动删除 Ollama 的 blobs 文件夹中的文件，多个模型可能共用同一个文件。",
        "只要 package.json 和锁文件还在，node_modules 就能用 npm install 重建。"
      ],
      "dataTable": {
        "caption": "本地 AI 模型和项目依赖的默认位置",
        "columns": [
          "工具",
          "Mac",
          "Windows"
        ],
        "rows": [
          [
            "Ollama",
            "~/.ollama/models",
            "%USERPROFILE%\\.ollama\\models"
          ],
          [
            "LM Studio",
            "~/.lmstudio/models",
            "%USERPROFILE%\\.lmstudio\\models"
          ],
          [
            "LM Studio（旧版本）",
            "~/.cache/lm-studio/models",
            "%USERPROFILE%\\.cache\\lm-studio\\models"
          ],
          [
            "Hugging Face",
            "~/.cache/huggingface/hub",
            "%USERPROFILE%\\.cache\\huggingface\\hub"
          ],
          [
            "node_modules",
            "各项目文件夹内",
            "各项目文件夹内"
          ]
        ]
      },
      "howTo": {
        "name": "在 Mac 上用 Disk Mop 删除闲置模型和 node_modules",
        "totalTime": "PT10M",
        "steps": [
          {
            "name": "打开标签页",
            "text": "选择“大文件与重复文件”，再打开“AI 与开发”标签页。"
          },
          {
            "name": "开始查找",
            "text": "列出模型和 node_modules 文件夹及其大小、最后修改时间，默认不勾选任何项目。"
          },
          {
            "name": "勾选不再使用的项目",
            "text": "勾选前核对模型和项目名称。"
          },
          {
            "name": "移到废纸篓",
            "text": "移走勾选项目，再清倒废纸篓释放空间。"
          }
        ]
      },
      "sections": [
        {
          "title": "本地 AI 为何这么占空间",
          "content": [
            "语言模型是非常大的权重文件，每尝试一种新的规模或量化版本都要完整下载一次。",
            "这些文件夹以点开头或位于缓存目录中，访达和文件资源管理器默认不显示。"
          ]
        },
        {
          "title": "用工具自带方式删除",
          "content": [
            "Ollama 用 ollama list 查看模型，用 ollama rm 加名称删除。LM Studio 在 My Models 中删除。新版 Hugging Face 命令行工具提供 hf cache ls 和 hf cache rm，请参阅 hf cache --help。",
            "如果通过 OLLAMA_MODELS、HF_HOME 或 LM Studio 设置改过位置，请查看对应文件夹。"
          ]
        },
        {
          "title": "清理旧的 node_modules",
          "content": [
            "每个 JavaScript 项目都有自己的依赖副本，常常达数百 MB。npx npkill 可在 Mac 和 Windows 上列出并逐个删除。",
            "只清理当前没有运行的项目，回来继续开发时执行 npm install。"
          ]
        },
        {
          "title": "在 Mac 上集中查看",
          "content": [
            "Mac 版 Disk Mop（diskmop.com 的 1.1.22 或更高版本）把 LM Studio、Hugging Face、Ollama 模型和项目的 node_modules 汇总在“AI 与开发”标签页。",
            "它只查看模型的默认文件夹，保留其他模型仍在使用的 Ollama 文件，也不搜索其他磁盘或网络共享。"
          ]
        }
      ],
      "faq": [
        {
          "question": "删除下载的 AI 模型安全吗？",
          "answer": "能重新下载就安全。自己训练或转换的、以及已下架的模型请保留备份。"
        },
        {
          "question": "删除 Ollama 模型后为何只释放很少空间？",
          "answer": "基于同一底座的模型共用文件，直到最后一个模型删除才会移除。"
        },
        {
          "question": "删除 node_modules 会弄坏项目吗？",
          "answer": "代码不受影响，重新安装依赖后才能运行。"
        },
        {
          "question": "移到废纸篓后磁盘为何还是满的？",
          "answer": "废纸篓中的文件仍占空间，请清倒废纸篓。"
        }
      ],
      "verdict": [
        "先检查三个模型文件夹，再看旧项目。删除可以重新下载的内容，通常是开发用电脑收回数十 GB 最快的办法。"
      ],
      "ctaText": "免费下载 Mac 版 Disk Mop"
    }
  }
};

/* i18n-pq.js — Post-Quantum VPN explainer */
window.I18N = {

    en: {
        "_title": "Post-Quantum VPN: How ML-KEM 768 Changes the Threat Model — Explainer",
        _desc: "An in-depth technical explanation of post-quantum VPN cryptography. Why ML-KEM 768, hybrid construction, and why VPN users should care about FIPS 203 today.",

        "top.issue": "Technical Review &nbsp;·&nbsp; Updated November 2026",

        "bc.home": "Home",
        "bc.pq": "Post-Quantum VPN",

        "hero.label": "Filed under — Cryptography, Quantum computing",
        "hero.title": "How <em>post-quantum</em> changes the VPN threat model.",
        "hero.subtitle": "A technical explainer for engineers and security-conscious users. Why ML-KEM 768 was chosen, how hybrid construction works, and what it means for traffic captured today and decrypted tomorrow.",
        "hero.disclosure": "<strong>Disclosure.</strong> This site is run by the team behind ProxysVPN, one of the reviewed providers. We compare on parameters you can check yourself, but we are an interested party.",

        "meta.standard.label": "Standard",
        "meta.standard.value": "FIPS 203",
        "meta.published.label": "Published",
        "meta.published.value": "August 2024",
        "meta.type.label": "Type",
        "meta.type.value": "Lattice-based KEM",
        "meta.reading.label": "Reading time",
        "meta.reading.value": "11 minutes",

        "h1": "The shift from \"if\" to \"when\"",
        "p1.1": "For most of the public-key era, the conversation about quantum computers breaking encryption has been theoretical. Shor's algorithm has been known since 1994. The hardware to run it at scale has not. That gap is what cryptographers call the <strong>quantum gap</strong>, and it has been closing.",
        "p1.2": "NIST's response, started in 2016 and finalized in August 2024, was to standardize three post-quantum algorithms. <strong>FIPS 203</strong> defined ML-KEM (Module-Lattice Key Encapsulation Mechanism), based on the CRYSTALS-Kyber proposal. FIPS 204 covered ML-DSA for signatures. FIPS 205 covered SLH-DSA as a hash-based fallback.",
        "p1.3": "For VPNs, the relevant standard is FIPS 203. Key encapsulation is what happens during the handshake when client and server agree on the symmetric key that protects the rest of the session. If that step uses classical math, a future quantum computer can recover the key from recorded traffic.",

        "h2": "Harvest Now, Decrypt Later",
        "p2.1": "The threat model has a name: <strong>HNDL</strong>. An adversary with the means to capture traffic at scale also has the means to store it. It does not need to break the encryption now; it can wait.",
        "p2.2": "Estimates for cryptographically relevant quantum computers (CRQC) range from about 2030 to 2040 or later. The NSA's CNSA 2.0 guidance sets 2035 as the date by which national security systems should have moved to post-quantum cryptography. The window for HNDL is the gap between today's traffic capture and tomorrow's CRQC.",
        "quote": "If your communications would be sensitive ten years from now, you need post-quantum protection ten years ago. The next best time is today.",

        "h3": "Why lattice-based",
        "p3.1": "ML-KEM rests on the hardness of a lattice problem called Module Learning With Errors (MLWE). Lattice problems have a few useful properties:",
        "li3.1": "<strong>No known quantum speedup.</strong> Shor's algorithm efficiently solves discrete logarithm and integer factorization. It is not known to solve MLWE. Grover's algorithm gives only a quadratic speedup on brute-force key search, which the parameter sets take into account.",
        "li3.2": "<strong>Mature analysis.</strong> Lattice cryptography has been studied since the 1990s, and its hardness assumptions have held up under years of academic analysis.",
        "li3.3": "<strong>Reasonable performance.</strong> ML-KEM 768 produces roughly 1184-byte public keys and 1088-byte ciphertexts. Acceptable for handshakes; not free, but not prohibitive.",
        "p3.2": "Other candidates (code-based, isogeny-based) either lost confidence during evaluation or had performance issues. SIKE, an isogeny scheme, was famously broken in 2022 with a classical attack.",

        "h4": "Why hybrid construction matters",
        "p4.1": "A pure ML-KEM handshake would mean trusting that lattice cryptography holds. While the analysis is solid, post-quantum algorithms are younger than RSA or elliptic curves. A previously unknown attack on lattice problems would be catastrophic if there were no fallback.",
        "p4.2": "The pragmatic answer is <strong>hybrid construction</strong>: combine ML-KEM with a classical algorithm such that the session key depends on both. If lattice cryptography holds, the session is post-quantum secure. If lattice cryptography is broken, the classical layer still protects against today's attackers.",
        "p4.3": "ProxysVPN's own protocol WataFast follows this idea: its session keys depend on both X25519 and ML-KEM-768 (this is how it is built, not a measured result). In the Xray ecosystem the same idea appears as a hybrid encryption name such as <code>mlkem768x25519plus</code>, which reads as follows:",
        "li4.1": "<strong>mlkem768</strong>: ML-KEM at the 768 parameter set, FIPS 203",
        "li4.2": "<strong>x25519</strong>: Curve25519 ECDH, the classical baseline",
        "li4.3": "<strong>plus</strong>: hybrid combination, both must succeed",

        "h5": "Handshake size and resumption",
        "p5.1": "Post-quantum keys are larger than classical ones. An ML-KEM 768 ciphertext is 1088 bytes versus 32 bytes for X25519. That is overhead on every full handshake. A protocol can reduce it for later connections by resuming a previous session instead of repeating the full handshake.",
        "p5.2": "For a mobile client that reconnects often (network changes, sleep, app restarts), how the protocol handles resumption decides how noticeable the larger handshake is.",

        "h6": "How Reality looks on the wire",
        "p6.1": "VLESS Reality produces a handshake that looks, to a passive observer, like a TLS 1.3 connection to a real public domain. The Reality part handles the masquerade; a post-quantum layer, where one is used, runs inside the encrypted channel.",
        "p6.2": "An adversary capturing such traffic sees:",
        "li6.1": "A TCP connection to port 443",
        "li6.2": "A TLS ClientHello naming a real public site",
        "li6.3": "Apparently valid certificate exchange",
        "li6.4": "Encrypted application data",
        "p6.3": "If they store this and bring a CRQC online years later, they could break the X25519 layer but still could not recover the application data, provided the session key also depended on a post-quantum algorithm such as ML-KEM 768. That is the hybrid guarantee.",

        "h7": "Limitations and honest caveats",
        "p7.1": "Post-quantum is not magic. Some honest limitations:",
        "li7.1": "<strong>It does not protect endpoints.</strong> If your device is compromised, the strongest cryptography in the world does not help.",
        "li7.2": "<strong>Implementation matters.</strong> ML-KEM has subtle decapsulation paths. A flawed implementation can leak the secret. The reference implementations have been audited; in-house variants might not be.",
        "li7.3": "<strong>Authentication is separate.</strong> ML-KEM is a KEM, not a signature scheme. Authentication still relies on classical primitives unless ML-DSA (FIPS 204) is also deployed.",
        "li7.4": "<strong>Larger handshake.</strong> The 1KB+ overhead matters on lossy networks. Resuming a session can reduce it for later connections.",

        "h8": "Where VPN providers stand",
        "p8.1": "NIST published FIPS 203 in August 2024. Providers are at different stages and this changes quickly; check each provider's own pages.",
        "li8.1": "Mullvad has published post-quantum-safe WireGuard tunnels since 2022 (<a href=\"https://mullvad.net/en/blog/post-quantum-safe-vpn-tunnels-available-on-all-wireguard-servers\" rel=\"noopener\">its announcement</a>).",
        "li8.2": "The Xray project, which includes VLESS Reality, supports hybrid ML-KEM encryption for VLESS (see the project's release notes).",
        "li8.3": "ProxysVPN's own protocol WataFast derives its session keys from X25519 and ML-KEM-768 together.",
        "p8.2": "Adoption is not held back by the algorithms, which work. It is operational: integrating post-quantum into existing client stacks, handling key sizes and keeping backward compatibility.",
        "p8.3": "For any provider not named here we make no claim either way: read its own pages.",

        "h9": "What to do",
        "p9.1": "If you operate under any of the following threat models, post-quantum encryption is not premature:",
        "li9.1": "You are a journalist, researcher, or activist whose source material could be weaponized retroactively.",
        "li9.2": "You operate in a jurisdiction with state-level traffic capture.",
        "li9.3": "You handle commercial information whose value persists beyond the quantum gap (intellectual property, M&amp;A, government supply chain).",
        "p9.2": "For ordinary streaming and casual use, classical cryptography is still adequate. The HNDL threat assumes adversaries with strategic patience and storage. Most users do not face that.",
        "p9.3": "For a side-by-side look at what six VPN services state on their own pages, see the <a href=\"/vpn-comparison-russia-2026/\">2026 comparison</a>. For a list of related questions, see the <a href=\"/faq/\">FAQ</a>.",

        "related.title": "Related publications",
        "related.l1": "Post-quantum encryption in a VPN, and VPN protocols in Russia (review)",
        "related.l2": "VPN services in Russia 2026: from their own pages",
        "related.l3": "FIPS 203 (NIST official publication)",

        "cta.num": "§ &nbsp;—&nbsp; Try it",
        "cta.title": "Try ProxysVPN.",
        "cta.btn": "Open in Telegram",
        "cta.fallback": '3 days for ₽10 · or <a href="https://proxysvpn.com/" rel="noopener">open the site</a>',

        "footer.copy": "© 2026 ProxysVPN.click — A technical review by the ProxysVPN team",
        "nav.home": "Home",
        "nav.pq": "Post-quantum",
        "nav.cmp": "Comparison",
        "nav.faq": "FAQ"
    },

    ru: {
        "_title": "Пост-квантовый VPN: как ML-KEM 768 меняет модель угроз — разбор",
        _desc: "Глубокий технический разбор пост-квантовой VPN-криптографии. Почему ML-KEM 768, как работает гибридная конструкция и почему пользователи VPN должны интересоваться FIPS 203 уже сегодня.",

        "top.issue": "Технический обзор &nbsp;·&nbsp; обновлено в ноябре 2026",

        "bc.home": "Главная",
        "bc.pq": "Пост-квантовый VPN",

        "hero.label": "Рубрики — Криптография, квантовые вычисления",
        "hero.title": "Как <em>пост-квантум</em> меняет модель угроз VPN.",
        "hero.subtitle": "Технический разбор для инженеров и security-сознательных пользователей. Почему выбран ML-KEM 768, как работает гибридная конструкция и что это значит для трафика, перехваченного сегодня и расшифрованного завтра.",
        "hero.disclosure": "<strong>Раскрытие.</strong> Сайт ведёт команда ProxysVPN — одного из сервисов в обзоре. Мы сравниваем по параметрам, которые можно проверить самому, но мы заинтересованная сторона.",

        "meta.standard.label": "Стандарт",
        "meta.standard.value": "FIPS 203",
        "meta.published.label": "Опубликован",
        "meta.published.value": "Август 2024",
        "meta.type.label": "Тип",
        "meta.type.value": "Решёточный KEM",
        "meta.reading.label": "Время чтения",
        "meta.reading.value": "11 минут",

        "h1": "Сдвиг от «если» к «когда»",
        "p1.1": "Большую часть эпохи открытых ключей разговор о том, что квантовые компьютеры взломают шифрование, был теоретическим. Алгоритм Шора известен с 1994 года. Железа, способного запустить его в нужном масштабе, — не было. Этот разрыв криптографы называют <strong>квантовым гэпом</strong>, и он сокращается.",
        "p1.2": "Ответом NIST, начатым в 2016 и финализированным в августе 2024, стала стандартизация трёх пост-квантовых алгоритмов. <strong>FIPS 203</strong> определил ML-KEM (Module-Lattice Key Encapsulation Mechanism) на основе предложения CRYSTALS-Kyber. FIPS 204 покрыл ML-DSA для подписей. FIPS 205 — SLH-DSA как hash-based запасной вариант.",
        "p1.3": "Для VPN релевантен FIPS 203. Инкапсуляция ключей — это то, что происходит во время handshake, когда клиент и сервер договариваются о симметричном ключе, защищающем остаток сессии. Если этот шаг использует классическую математику, будущий квантовый компьютер сможет восстановить ключ из записанного трафика.",

        "h2": "Harvest Now, Decrypt Later",
        "p2.1": "У этой модели угроз есть название: <strong>HNDL</strong>. Тот, кто способен перехватывать трафик в больших объёмах, способен его и хранить. Ему не нужно взламывать шифрование сейчас: он может подождать.",
        "p2.2": "Оценки появления квантовых компьютеров, значимых для криптографии (CRQC), — от примерно 2030 до 2040 года и позже. Руководство NSA CNSA 2.0 называет 2035 год сроком, к которому системы национальной безопасности должны перейти на пост-квантовую криптографию. Окно для HNDL — разрыв между сегодняшним перехватом трафика и завтрашним CRQC.",
        "quote": "Если ваши коммуникации будут чувствительны через десять лет, пост-квантовая защита нужна была десять лет назад. Следующее лучшее время — сегодня.",

        "h3": "Почему решёточный",
        "p3.1": "ML-KEM опирается на сложность решёточной задачи Module Learning With Errors (MLWE). У решёточных задач есть несколько полезных свойств:",
        "li3.1": "<strong>Нет известного квантового ускорения.</strong> Алгоритм Шора эффективно решает дискретный логарифм и факторизацию. Для MLWE такое решение неизвестно. Алгоритм Гровера даёт лишь квадратичное ускорение полного перебора ключей, и наборы параметров это учитывают.",
        "li3.2": "<strong>Зрелый анализ.</strong> Решёточную криптографию изучают с 1990-х годов, и её предположения о сложности выдержали годы научного анализа.",
        "li3.3": "<strong>Приемлемая производительность.</strong> ML-KEM 768 даёт публичные ключи около 1184 байт и шифротексты 1088 байт. Допустимо для handshake — не бесплатно, но не запретительно.",
        "p3.2": "Другие кандидаты (code-based, isogeny-based) либо потеряли доверие во время оценки, либо имели проблемы с производительностью. SIKE, isogeny-схема, была громко взломана в 2022 классической атакой.",

        "h4": "Почему важна гибридная конструкция",
        "p4.1": "Чистый ML-KEM handshake означал бы доверие тому, что решёточная криптография держит. Хотя анализ солидный, пост-квантовые алгоритмы моложе RSA или эллиптических кривых. Ранее неизвестная атака на решёточные задачи была бы катастрофой при отсутствии запасного варианта.",
        "p4.2": "Прагматичный ответ — <strong>гибридная конструкция</strong>: комбинировать ML-KEM с классическим алгоритмом так, чтобы сессионный ключ зависел от обоих. Если решёточная криптография держит — сессия пост-квантово безопасна. Если решёточная сломана — классический слой всё равно защищает от сегодняшних атакующих.",
        "p4.3": "Собственный протокол ProxysVPN WataFast следует этой идее: его сеансовые ключи зависят и от X25519, и от ML-KEM-768 (так он устроен; это не результат измерения). В экосистеме Xray та же идея встречается как название гибридного шифрования, например <code>mlkem768x25519plus</code>, которое читается так:",
        "li4.1": "<strong>mlkem768</strong>: ML-KEM, набор параметров 768, FIPS 203",
        "li4.2": "<strong>x25519</strong>: ECDH на Curve25519, классическая основа",
        "li4.3": "<strong>plus</strong>: гибридное сочетание, должны сработать оба",

        "h5": "Размер рукопожатия и возобновление сеанса",
        "p5.1": "Пост-квантовые ключи больше классических. Шифртекст ML-KEM 768 — 1088 байт против 32 байт у X25519. Это дополнительные байты при каждом полном рукопожатии. Протокол может уменьшить их для следующих соединений, возобновляя прежний сеанс вместо повторного полного рукопожатия.",
        "p5.2": "Для мобильного клиента, который часто переподключается (смена сети, сон, перезапуск приложения), заметность большого рукопожатия зависит от того, как протокол возобновляет сеанс.",

        "h6": "Как Reality выглядит в сети",
        "p6.1": "VLESS Reality создаёт рукопожатие, которое для пассивного наблюдателя выглядит как TLS 1.3-соединение с настоящим публичным доменом. Маскировкой занимается Reality; пост-квантовый слой, если он используется, работает внутри зашифрованного канала.",
        "p6.2": "Тот, кто перехватывает такой трафик, видит:",
        "li6.1": "TCP-соединение с портом 443",
        "li6.2": "TLS ClientHello с именем настоящего публичного сайта",
        "li6.3": "Внешне валидный обмен сертификатами",
        "li6.4": "Шифрованные данные приложения",
        "p6.3": "Если он сохранит трафик и спустя годы получит CRQC, он сможет взломать слой X25519, но всё равно не восстановит данные приложения, если ключ сеанса зависел и от пост-квантового алгоритма, например ML-KEM 768. В этом и состоит гарантия гибрида.",

        "h7": "Ограничения и честные оговорки",
        "p7.1": "Пост-квантум — не магия. Несколько честных ограничений:",
        "li7.1": "<strong>Не защищает endpoint'ы.</strong> Если ваше устройство скомпрометировано, сильнейшая криптография мира не поможет.",
        "li7.2": "<strong>Реализация имеет значение.</strong> У ML-KEM есть тонкие пути декапсуляции. Кривая реализация может утечь секрет. Референсные реализации проаудиченны; in-house варианты — могут быть нет.",
        "li7.3": "<strong>Аутентификация — отдельно.</strong> ML-KEM — механизм инкапсуляции ключа, а не схема подписи. Аутентификация по-прежнему опирается на классические примитивы, если не внедрён и ML-DSA (FIPS 204).",
        "li7.4": "<strong>Большее рукопожатие.</strong> Лишний килобайт заметен в сетях с потерями. Возобновление сеанса может уменьшить его для следующих соединений.",

        "h8": "Где сейчас VPN-провайдеры",
        "p8.1": "NIST опубликовал FIPS 203 в августе 2024. Провайдеры на разных этапах, и всё быстро меняется; смотрите собственные страницы каждого провайдера.",
        "li8.1": "Mullvad с 2022 года публикует пост-квантово защищённые туннели WireGuard (<a href=\"https://mullvad.net/en/blog/post-quantum-safe-vpn-tunnels-available-on-all-wireguard-servers\" rel=\"noopener\">его объявление</a>).",
        "li8.2": "Проект Xray, в который входит VLESS Reality, поддерживает гибридное шифрование ML-KEM для VLESS (см. примечания к выпускам проекта).",
        "li8.3": "Собственный протокол ProxysVPN WataFast получает сеансовые ключи из X25519 и ML-KEM-768 вместе.",
        "p8.2": "Внедрению мешают не алгоритмы, они работают. Мешает организационное: встроить пост-квантовое в существующие клиенты, справиться с размерами ключей и сохранить обратную совместимость.",
        "p8.3": "О провайдерах, не названных здесь, мы не утверждаем ничего: читайте их собственные страницы.",

        "h9": "Что делать",
        "p9.1": "Если вы попадаете под любую из следующих моделей угроз, пост-квантовое шифрование не преждевременно:",
        "li9.1": "Вы журналист, исследователь или активист, чей исходный материал может быть использован против вас ретроактивно.",
        "li9.2": "Вы работаете в юрисдикции, где трафик перехватывают на уровне государства.",
        "li9.3": "Вы обрабатываете коммерческую информацию, ценность которой переживёт квантовый гэп (интеллектуальная собственность, M&amp;A, государственный supply chain).",
        "p9.2": "Для обычного стриминга и casual-использования классической криптографии всё ещё достаточно. Угроза HNDL предполагает противников со стратегическим терпением и хранилищем. Большинство пользователей с этим не сталкивается.",
        "p9.3": "Что пишут о себе шесть VPN-сервисов на своих страницах — в <a href=\"/vpn-comparison-russia-2026/\">сравнении 2026</a>. Родственные вопросы — в <a href=\"/faq/\">FAQ</a>.",

        "related.title": "Связанные публикации",
        "related.l1": "Пост-квантовое шифрование в VPN и VPN-протоколы в России (обзор)",
        "related.l2": "VPN-сервисы в России 2026: по их собственным страницам",
        "related.l3": "FIPS 203 (официальная публикация NIST)",

        "cta.num": "§ &nbsp;—&nbsp; Попробовать",
        "cta.title": "Попробуйте ProxysVPN.",
        "cta.btn": "Открыть в Telegram",
        "cta.fallback": '3 дня за ₽10 · или <a href="https://proxysvpn.com/" rel="noopener">перейти на сайт</a>',

        "footer.copy": "© 2026 ProxysVPN.click — технический обзор от команды ProxysVPN",
        "nav.home": "Главная",
        "nav.pq": "Пост-квантум",
        "nav.cmp": "Сравнение",
        "nav.faq": "FAQ"
    }
};

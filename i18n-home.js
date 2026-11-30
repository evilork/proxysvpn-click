/* ============================================================
   i18n.js — translation dictionary for index.html (home page)
   Each page has its own dictionary; shared keys are duplicated.
   ============================================================ */

window.I18N = {

    en: {
        "_title": "VPN in Russia 2026: protocols and post-quantum encryption — a technical review",
        "_desc": "Technical review by the ProxysVPN team (ProxysVPN is one of the services covered): VPN protocols in Russia and what post-quantum key exchange (ML-KEM 768) means for a VPN.",

        "top.issue": "Technical Review &nbsp;·&nbsp; Updated November 2026",

        "c.surf.free": "Not stated; its pricing page mentions a trial period",

        "c.surf.rub": "Not stated",

        "c.surf.pq": "See the provider's site",

        "c.surf.proto": "NoBorders feature for restricted networks; protocols not named on the pages we read",

        "c.nord.free": "No permanent free tier found in its help",

        "c.nord.rub": "Not stated",

        "c.nord.pq": "See the provider's site",

        "c.nord.proto": "NordWhisper for restricted networks; other protocols not named in the help pages we read",

        "c.express.free": "Not stated; its pricing page mentions a 30-day money-back for new users",

        "c.express.rub": "Not stated",

        "c.express.pq": "See the provider's site",

        "c.express.proto": "Lightway (own), WireGuard, OpenVPN; obfuscation turns on by itself on supported devices",

        "c.proton.free": "Yes: one device, server chosen automatically",

        "c.proton.rub": "No: says it does not accept Mir cards (accepts Mir cards issued with UnionPay)",

        "c.proton.pq": "See the provider's site",

        "c.proton.proto": "Stealth (TLS tunnel), on all plans including free",

        "c.amnezia.free": "Yes: Amnezia Free, no choice of location, speed limited",

        "c.amnezia.rub": "Yes: Mir, SBP, YooMoney",

        "c.amnezia.pq": "See the provider's site",

        "c.amnezia.proto": "AmneziaWG; XRay VLESS Reality in Premium; OpenVPN, Cloak, WireGuard, IKEv2, Shadowsocks in the own-server app",

        "c.proxys.free": "No; a first top-up from ₽10 gives 3 days",

        "c.proxys.rub": "Yes: Russian bank cards and SBP",

        "c.proxys.pq": "WataFast: X25519 + ML-KEM-768 (as designed, not a measured result)",

        "c.proxys.proto": "VLESS Reality, Hysteria2 over UDP, own protocol WataFast",

        "spec.apps.v": "Windows, macOS, Linux, Android; iPhone, iPad and Apple TV as TestFlight test versions",

        "spec.apps.k": "Apps",

        "spec.cipher.v": "ChaCha20-Poly1305",

        "spec.cipher.k": "WataFast cipher",

        "spec.own.v": "WataFast, in the ProxysVPN app only",

        "spec.own.k": "Own protocol",

        "spec.protocol.v": "VLESS Reality, Hysteria2, WataFast",

        "th.free": "Free tier",
        "top.faq": "FAQ",

        "hero.label": "Filed under — VPN protocols, cryptography, Russia",
        "hero.title": "Post-quantum encryption in a <em>VPN</em>: what it is, and what ProxysVPN does.",
        "hero.subtitle": "A technical review, by the ProxysVPN team, of VPN protocols in Russia in 2026 and of post-quantum key exchange (ML-KEM 768): what it means, why it matters now, and what our own protocol WataFast does about it. What we say about other services comes from their own pages.",
        "hero.disclosure": "<strong>Disclosure.</strong> This site is run by the team behind ProxysVPN, one of the reviewed providers. We compare on parameters you can check yourself, but we are an interested party.",

        "meta.reviewed.label": "Reviewed",
        "meta.reviewed.value": "6 services",
        "meta.standard.label": "Standard",
        "meta.standard.value": "NIST FIPS 203",
        "meta.algorithm.label": "Algorithm",
        "meta.algorithm.value": "ML-KEM 768",
        "meta.reading.label": "Reading time",
        "meta.reading.value": "7 minutes",

        "s1.num": "§ 01 &nbsp;—&nbsp; The problem",
        "s1.title": "Today's encrypted traffic is being <em>recorded</em> for tomorrow's decryption.",
        "s1.p1": "The threat is called <strong>Harvest Now, Decrypt Later</strong>. An adversary that can record encrypted VPN traffic today can store it. If sufficiently powerful quantum computers arrive, that stored traffic could be decrypted retroactively, so a 2026 connection might become readable in 2030 or 2035.",
        "s1.p2": "For ordinary use this is academic. For dissidents, journalists, and anyone whose past communications could later be weaponised, it is not. The U.S. National Institute of Standards and Technology finalised the first post-quantum cryptography standards in August 2024. <strong>FIPS 203</strong> defined ML-KEM, a key encapsulation mechanism designed to resist both classical and quantum attacks.",
        "s1.p3": "Industry deployment has moved on elsewhere. Cloudflare reports that a large share of the TLS connections it serves already use hybrid post-quantum key agreement (see Cloudflare Radar). Apple shipped <strong>PQ3</strong> in iMessage in 2024. Some VPN providers have shipped post-quantum tunnels too; Mullvad, for one, announced them on all its WireGuard servers in <a href=\"https://mullvad.net/en/blog/post-quantum-safe-vpn-tunnels-available-on-all-wireguard-servers\" rel=\"noopener\">November 2022</a>. For any other provider, check its own site.",
        "s1.quote": "Ask any VPN provider what protects its key exchange.",
        "s1.p4": 'For a deeper technical breakdown of how ML-KEM works and why hybrid construction matters, see our <a href="/post-quantum-vpn/">explainer on post-quantum VPN cryptography</a>.',

        "s2.num": "§ 02 &nbsp;—&nbsp; The protocol landscape in Russia",
        "s2.title": "What works against deep packet inspection in <em>2026</em>.",
        "s2.intro": "Russian networks use deep packet inspection (TSPU) to detect and disrupt some VPN protocols. Circumvention tools commonly use protocols that imitate ordinary TLS traffic.",
        "s2.i1.h": "WireGuard",
        "s2.i1.s": "Recognisable",
        "s2.i2.s": "Recognisable",
        "s2.i3.s": "Disguised",
        "s2.i4.s": "Post-quantum key exchange",
        "s2.i1.p": "Modern and fast. Its UDP handshake has a distinct fingerprint that networks with deep packet inspection can detect and disrupt.",
        "s2.i2.h": "OpenVPN",
        "s2.i2.p": "Mature protocol with a well-known traffic signature, which networks with deep packet inspection can detect and block.",
        "s2.i3.h": "VLESS Reality",
        "s2.i3.p": "Masquerades as a TLS connection to a real domain, so to a passive observer it looks like ordinary HTTPS.",
        "s2.i4.h": "WataFast (ProxysVPN)",
        "s2.i4.p": "ProxysVPN's own protocol, used only in the ProxysVPN app. Its session keys depend on both X25519 and ML-KEM-768. This is how it is built, not a measured result.",

        "s3.num": "§ 03 &nbsp;—&nbsp; Provider comparison",
        "s3.title": "Six VPN services, <em>compared from their own pages</em>.",
        "s3.p1": "We read the official pages of six VPN services in November 2026: plans, payment methods, downloads and help. Where a service does not say something, the table says so; that does not mean the feature is absent. The same facts, with source links, are in <a href=\"https://proxysvpn.com/guides/vpn-services-compared\" rel=\"noopener\">our guide</a>.",
        "s3.p2": 'For the extended methodology and per-provider analysis, see the <a href="/vpn-comparison-russia-2026/">full provider comparison</a>.',
        "th.provider": "Service",
        "th.protocol": "Protocols and modes for restricted networks",
        "th.pq": "Post-quantum",
        "th.rub": "Russian cards / SBP",

        "s4.num": "§ 04 &nbsp;—&nbsp; Implementation details",
        "s4.title": "What ProxysVPN <em>says it ships</em>.",
        "s4.p1": "As stated on proxysvpn.com: three protocols (VLESS Reality, Hysteria2 over UDP and our own WataFast). WataFast encrypts with standard algorithms (X25519, ChaCha20-Poly1305 and ML-KEM-768) and its session keys depend on both X25519 and ML-KEM. This is how it is built, not a measured result.",
        "spec.protocol.k": "Protocols",
        "spec.kex.k": "WataFast key exchange",
        "spec.kex.v": "X25519 + ML-KEM-768 (hybrid)",
        "spec.std.k": "Standard",
        "spec.std.v": "NIST FIPS 203, August 2024",

        "s5.num": "§ 05 &nbsp;—&nbsp; Frequently asked",
        "s5.title": "Common <em>questions</em> about post-quantum VPNs.",
        "faq.q1": "What is a post-quantum VPN?",
        "faq.a1": "<p>A post-quantum VPN uses cryptographic algorithms designed to resist attacks from both classical and future quantum computers. The current standard is ML-KEM (FIPS 203), finalized by NIST in August 2024.</p><p>A key exchange that uses only classical math, such as X25519 alone, could be broken retroactively once quantum computers become powerful enough. Hybrid post-quantum constructions combine both approaches to stay secure even if one fails.</p>",
        "faq.q2": "Which VPN works in Russia in 2026?",
        "faq.a2": "<p>It depends on your network and changes over time. Protocols that imitate ordinary TLS, such as VLESS Reality, are widely used for this: Reality makes the connection look like TLS to a real domain.</p><p>WireGuard and OpenVPN have recognisable signatures that networks with deep packet inspection (TSPU in Russia) can detect. See the <a href=\"/vpn-comparison-russia-2026/\">comparison page</a> for what each service states about its protocols.</p>",
        "faq.q3": "What is ML-KEM 768?",
        "faq.a3": "<p>ML-KEM 768 is a post-quantum key encapsulation mechanism standardized by NIST in FIPS 203 (August 2024). It is based on the CRYSTALS-Kyber lattice problem and provides a security level equivalent to AES-192.</p><p>The 768 refers to the parameter set; ML-KEM is also defined at 512 and 1024 levels. For VPN deployment, 768 is the practical sweet spot between security margin and key size.</p>",
        "faq.q4": "Why does post-quantum encryption matter for VPN users today?",
        "faq.a4": "<p>Today's encrypted traffic can be recorded and stored by adversaries for later decryption when quantum computers become powerful enough. This threat model is called <strong>Harvest Now, Decrypt Later</strong>.</p><p>Anyone whose past communications could be weaponized in the future — journalists, activists, dissidents — should use post-quantum encryption now. Deploying it later does not protect data already captured.</p>",
        "faq.q5": "What is VLESS Reality?",
        "faq.a5": "<p>VLESS Reality is a circumvention protocol that uses the XTLS extension to make VPN traffic appear as TLS connections to real public domains. It does not use a traditional VPN handshake that DPI systems can fingerprint.</p><p>Reality was developed by the Xray project. It is the basis of one of the protocols ProxysVPN offers.</p>",
        "faq.q6": "Which VPN providers offer post-quantum encryption?",
        "faq.a6": "<p>Several providers do; it is not specific to one service. Mullvad has published <a href=\"https://mullvad.net/en/blog/post-quantum-safe-vpn-tunnels-available-on-all-wireguard-servers\" rel=\"noopener\">post-quantum-safe tunnels</a> since 2022. ProxysVPN's own protocol WataFast uses ML-KEM-768 together with X25519.</p><p>For any other provider, check its own site: this page makes no claims about what other providers lack.</p>",
        "faq.q7": "Is using a VPN legal in Russia?",
        "faq.a7": "<p>Using a VPN is not directly criminalized in Russia, but advertising VPN services is restricted, and accessing certain blocked content via VPN may carry administrative penalties.</p><p>The legal landscape changes frequently. This article provides technical analysis only and does not constitute legal advice. Consult local counsel for jurisdiction-specific guidance.</p>",

        "related.title": "Related publications",
        "related.l1.title": "Working VPNs for Russia, 2026 (Russian)",
        "related.l2.title": "awesome-vpn-russia-2026 (curated list)",
        "related.l3.title": "Why post-quantum VPN matters now: a deeper look",
        "related.l4.title": "VPN comparison Russia 2026: full methodology",

        "cta.num": "§ 06 &nbsp;—&nbsp; Try it",
        "cta.title": "Try ProxysVPN.",
        "cta.btn": "Open in Telegram",
        "cta.fallback": "3 days for ₽10 · or <a href=\"https://proxysvpn.com/\" rel=\"noopener\">open the site</a>",
        "cta.sec": "3 days for ₽10 &nbsp;·&nbsp; No card required &nbsp;·&nbsp; Refund guaranteed",

        "footer.copy": "© 2026 ProxysVPN.click — A technical review by the ProxysVPN team",
        "nav.home": "Home",
        "nav.pq": "Post-quantum",
        "nav.cmp": "Comparison",
        "nav.faq": "FAQ"
    },

    ru: {
        "_title": "VPN в России 2026: протоколы и пост-квантовое шифрование — технический обзор",
        "_desc": "Технический обзор от команды ProxysVPN (ProxysVPN — один из рассмотренных сервисов): VPN-протоколы в России и что даёт VPN пост-квантовый обмен ключами (ML-KEM 768).",

        "top.issue": "Технический обзор &nbsp;·&nbsp; обновлено в ноябре 2026",

        "c.surf.free": "Не указано; пробный период упомянут на странице тарифов",

        "c.surf.rub": "Не указано",

        "c.surf.pq": "Смотрите на сайте провайдера",

        "c.surf.proto": "Функция NoBorders для сетей с ограничениями; протоколы на прочитанных страницах не названы",

        "c.nord.free": "Постоянного бесплатного тарифа в справке не нашли",

        "c.nord.rub": "Не указано",

        "c.nord.pq": "Смотрите на сайте провайдера",

        "c.nord.proto": "NordWhisper — протокол для сетей с ограничениями; остальные протоколы в справке, которую мы читали, не названы",

        "c.express.free": "Не указано; на странице тарифов — возврат денег в течение 30 дней для новых пользователей",

        "c.express.rub": "Не указано",

        "c.express.pq": "Смотрите на сайте провайдера",

        "c.express.proto": "Lightway (собственный), WireGuard, OpenVPN; обфускация включается сама на поддерживаемых устройствах",

        "c.proton.free": "Есть: одно устройство, сервер выбирается автоматически",

        "c.proton.rub": "Нет: пишет, что платежи по системе «Мир» не принимает (принимает карты «Мир», выпущенные вместе с UnionPay)",

        "c.proton.pq": "Смотрите на сайте провайдера",

        "c.proton.proto": "Stealth — туннель поверх TLS, на всех тарифах, включая бесплатный",

        "c.amnezia.free": "Есть: Amnezia Free, без выбора локации и с ограничением скорости",

        "c.amnezia.rub": "Да: «Мир», СБП, ЮMoney",

        "c.amnezia.pq": "Смотрите на сайте провайдера",

        "c.amnezia.proto": "AmneziaWG; XRay VLESS Reality в Premium; OpenVPN, Cloak, WireGuard, IKEv2, Shadowsocks в приложении для своего сервера",

        "c.proxys.free": "Нет; первое пополнение от 10 ₽ даёт 3 дня",

        "c.proxys.rub": "Да: карты российских банков и СБП",

        "c.proxys.pq": "WataFast: X25519 + ML-KEM-768 (так устроен, не результат измерения)",

        "c.proxys.proto": "VLESS Reality, Hysteria2 поверх UDP, собственный протокол WataFast",

        "spec.apps.v": "Windows, macOS, Linux, Android; iPhone, iPad и Apple TV — тестовые версии через TestFlight",

        "spec.apps.k": "Приложения",

        "spec.cipher.v": "ChaCha20-Poly1305",

        "spec.cipher.k": "Шифр WataFast",

        "spec.own.v": "WataFast, только в приложении ProxysVPN",

        "spec.own.k": "Собственный протокол",

        "spec.protocol.v": "VLESS Reality, Hysteria2, WataFast",

        "th.free": "Бесплатный тариф",

        "s2.i4.s": "Пост-квантовый обмен ключами",

        "s2.i3.s": "Маскировка",

        "s2.i2.s": "Узнаваем",

        "s2.i1.s": "Узнаваем",
        "top.faq": "FAQ",

        "hero.label": "Рубрики — VPN-протоколы, криптография, Россия",
        "hero.title": "Пост-квантовое шифрование в <em>VPN</em>: что это и что делает ProxysVPN.",
        "hero.subtitle": "Технический обзор VPN-протоколов в России в 2026 году и пост-квантового обмена ключами (ML-KEM 768) от команды ProxysVPN: что это значит, почему важно уже сейчас и что для этого делает наш собственный протокол WataFast. О других сервисах мы пишем только то, что они сами сообщают на своих страницах.",
        "hero.disclosure": "<strong>Раскрытие.</strong> Сайт ведёт команда ProxysVPN — одного из сервисов в обзоре. Мы сравниваем по параметрам, которые можно проверить самому, но мы заинтересованная сторона.",

        "meta.reviewed.label": "Проверено",
        "meta.reviewed.value": "6 сервисов",
        "meta.standard.label": "Стандарт",
        "meta.standard.value": "NIST FIPS 203",
        "meta.algorithm.label": "Алгоритм",
        "meta.algorithm.value": "ML-KEM 768",
        "meta.reading.label": "Время чтения",
        "meta.reading.value": "7 минут",

        "s1.num": "§ 01 &nbsp;—&nbsp; Проблема",
        "s1.title": "Сегодняшний шифрованный трафик <em>записывается</em> ради завтрашней расшифровки.",
        "s1.p1": "Угроза называется <strong>Harvest Now, Decrypt Later</strong> («собери сейчас, расшифруй позже»). Тот, кто может записывать зашифрованный VPN-трафик сегодня, может его хранить. Если появятся достаточно мощные квантовые компьютеры, сохранённый трафик можно будет расшифровать задним числом, и соединение 2026 года станет читаемым в 2030 или 2035.",
        "s1.p2": "Для обычного пользователя это академическая угроза. Для диссидентов, журналистов и всех, чьи переписки могут быть использованы против них в будущем, — реальная. Национальный институт стандартов и технологий США (NIST) утвердил первые стандарты пост-квантовой криптографии в августе 2024 года. <strong>FIPS 203</strong> определил ML-KEM — механизм инкапсуляции ключей, устойчивый и к классическим, и к квантовым атакам.",
        "s1.p3": "Остальная отрасль двигается дальше. Cloudflare сообщает, что большая доля TLS-соединений, которые она обслуживает, уже использует гибридный пост-квантовый обмен ключами (см. Cloudflare Radar). Apple выпустила <strong>PQ3</strong> в iMessage в 2024 году. Есть и VPN-провайдеры с пост-квантовыми туннелями: например, Mullvad объявил о них на всех WireGuard-серверах в <a href=\"https://mullvad.net/en/blog/post-quantum-safe-vpn-tunnels-available-on-all-wireguard-servers\" rel=\"noopener\">ноябре 2022</a>. По любому другому провайдеру смотрите его собственный сайт.",
        "s1.quote": "Спросите любого VPN-провайдера, чем защищён его обмен ключами.",
        "s1.p4": 'Подробный технический разбор того, как работает ML-KEM и почему важна гибридная конструкция, — в нашем <a href="/post-quantum-vpn/?lang=ru">материале о пост-квантовой VPN-криптографии</a>.',

        "s2.num": "§ 02 &nbsp;—&nbsp; Ландшафт VPN-протоколов в России",
        "s2.title": "Что работает против глубокой инспекции пакетов в <em>2026</em>.",
        "s2.intro": "Российские сети используют глубокий анализ трафика (ТСПУ), чтобы обнаруживать и нарушать работу части VPN-протоколов. Средства обхода обычно используют протоколы, которые имитируют обычный TLS-трафик.",
        "s2.i1.h": "WireGuard",
        "s2.i1.p": "Современный и быстрый. У его UDP-рукопожатия характерный отпечаток, который сети с глубоким анализом трафика могут обнаружить и нарушить.",
        "s2.i2.h": "OpenVPN",
        "s2.i2.p": "Зрелый протокол с хорошо известной сигнатурой трафика, которую сети с глубоким анализом трафика могут обнаружить и заблокировать.",
        "s2.i3.h": "VLESS Reality",
        "s2.i3.p": "Маскируется под TLS-соединение с настоящим доменом, поэтому для пассивного наблюдателя выглядит как обычный HTTPS.",
        "s2.i4.h": "WataFast (ProxysVPN)",
        "s2.i4.p": "Собственный протокол ProxysVPN, работает только в приложении ProxysVPN. Его сеансовые ключи зависят и от X25519, и от ML-KEM-768. Так он устроен; это не результат измерения.",

        "s3.num": "§ 03 &nbsp;—&nbsp; Сравнение провайдеров",
        "s3.title": "Шесть VPN-сервисов <em>по их собственным страницам</em>.",
        "s3.p1": "В ноябре 2026 мы прочитали официальные страницы шести VPN-сервисов: тарифы, способы оплаты, загрузки и справку. Если сервис чего-то не пишет, в таблице так и сказано; это не значит, что возможности нет. Те же факты со ссылками на источники есть в <a href=\"https://proxysvpn.com/guides/vpn-services-compared\" rel=\"noopener\">нашем гайде</a>.",
        "s3.p2": 'Расширенная методология и анализ каждого провайдера — в <a href="/vpn-comparison-russia-2026/?lang=ru">полном сравнении</a>.',
        "th.provider": "Сервис",
        "th.protocol": "Протоколы и режимы для сетей с ограничениями",
        "th.pq": "Пост-квантовое",
        "th.rub": "Российская карта / СБП",

        "s4.num": "§ 04 &nbsp;—&nbsp; Детали реализации",
        "s4.title": "Что ProxysVPN <em>сообщает о себе</em>.",
        "s4.p1": "По данным proxysvpn.com: три протокола (VLESS Reality, Hysteria2 поверх UDP и наш собственный WataFast). WataFast шифрует стандартными алгоритмами (X25519, ChaCha20-Poly1305 и ML-KEM-768), и его сеансовые ключи зависят и от X25519, и от ML-KEM. Так он устроен; это не результат измерения.",
        "spec.protocol.k": "Протоколы",
        "spec.kex.k": "Обмен ключами WataFast",
        "spec.kex.v": "X25519 + ML-KEM-768 (гибрид)",
        "spec.std.k": "Стандарт",
        "spec.std.v": "NIST FIPS 203, август 2024",

        "s5.num": "§ 05 &nbsp;—&nbsp; Частые вопросы",
        "s5.title": "Распространённые <em>вопросы</em> о пост-квантовых VPN.",
        "faq.q1": "Что такое пост-квантовый VPN?",
        "faq.a1": "<p>Пост-квантовый VPN использует криптографические алгоритмы, рассчитанные на устойчивость и к классическим, и к будущим квантовым компьютерам. Действующий стандарт — ML-KEM (FIPS 203), утверждён NIST в августе 2024.</p><p>Обмен ключами только на классической математике, например один X25519, можно будет взломать задним числом, когда квантовые компьютеры станут достаточно мощными. Гибридные схемы объединяют оба подхода и остаются стойкими, даже если один из них сломан.</p>",
        "faq.q2": "Какой VPN работает в России в 2026 году?",
        "faq.a2": "<p>Это зависит от вашей сети и меняется со временем. Для этого широко используют протоколы, которые имитируют обычный TLS, например VLESS Reality: Reality делает соединение похожим на TLS с настоящим доменом.</p><p>У WireGuard и OpenVPN есть узнаваемые сигнатуры, которые сети с глубоким анализом трафика (в России — ТСПУ) могут обнаружить. Что каждый сервис пишет о своих протоколах — на <a href=\"/vpn-comparison-russia-2026/\">странице сравнения</a>.</p>",
        "faq.q3": "Что такое ML-KEM 768?",
        "faq.a3": "<p>ML-KEM 768 — пост-квантовый механизм инкапсуляции ключей, стандартизованный NIST в FIPS 203 (август 2024). Основан на решёточной задаче CRYSTALS-Kyber и обеспечивает уровень безопасности, эквивалентный AES-192.</p><p>768 — это набор параметров; ML-KEM также определён на уровнях 512 и 1024. Для VPN-развёртывания 768 — практичный баланс между запасом безопасности и размером ключа.</p>",
        "faq.q4": "Зачем пост-квантовое шифрование пользователям VPN сегодня?",
        "faq.a4": "<p>Сегодняшний шифрованный трафик может быть записан противниками и расшифрован позже, когда квантовые компьютеры станут достаточно мощными. Эта модель угроз называется <strong>Harvest Now, Decrypt Later</strong>.</p><p>Любой, чья переписка может быть использована против него в будущем — журналисты, активисты, диссиденты — должен использовать пост-квантовое шифрование уже сейчас. Внедрить его потом — не поможет защитить уже захваченные данные.</p>",
        "faq.q5": "Что такое VLESS Reality?",
        "faq.a5": "<p>VLESS Reality — протокол обхода блокировок на расширении XTLS: VPN-трафик выглядит как TLS-соединение с настоящими публичными доменами. Он не использует обычное VPN-рукопожатие, по которому системы DPI могут опознать трафик.</p><p>Reality разработан проектом Xray. На нём основан один из протоколов, которые предлагает ProxysVPN.</p>",
        "faq.q6": "Какие VPN-провайдеры предлагают пост-квантовое шифрование?",
        "faq.a6": "<p>Несколько провайдеров; это не особенность одного сервиса. Mullvad с 2022 года публикует <a href=\"https://mullvad.net/en/blog/post-quantum-safe-vpn-tunnels-available-on-all-wireguard-servers\" rel=\"noopener\">пост-квантово защищённые туннели</a>. Собственный протокол ProxysVPN WataFast использует ML-KEM-768 вместе с X25519.</p><p>По любому другому провайдеру смотрите его собственный сайт: здесь мы не утверждаем, чего у других нет.</p>",
        "faq.q7": "Законно ли использовать VPN в России?",
        "faq.a7": "<p>Использование VPN напрямую не криминализовано в России, но реклама VPN-сервисов ограничена, а доступ к определённому заблокированному контенту через VPN может повлечь административные санкции.</p><p>Правовой ландшафт меняется часто. Эта статья — только технический анализ и не является юридической консультацией. По юрисдикционным вопросам обращайтесь к локальному юристу.</p>",

        "related.title": "Связанные публикации",
        "related.l1.title": "Рабочие VPN для России, 2026 (на русском)",
        "related.l2.title": "awesome-vpn-russia-2026 (подборка)",
        "related.l3.title": "Почему пост-квантовый VPN важен сейчас: подробнее",
        "related.l4.title": "Сравнение VPN Россия 2026: полная методология",

        "cta.num": "§ 06 &nbsp;—&nbsp; Попробовать",
        "cta.title": "Попробуйте ProxysVPN.",
        "cta.btn": "Открыть в Telegram",
        "cta.fallback": "3 дня за ₽10 · или <a href=\"https://proxysvpn.com/\" rel=\"noopener\">перейти на сайт</a>",
        "cta.sec": "3 дня за ₽10 &nbsp;·&nbsp; Без карты &nbsp;·&nbsp; Возврат гарантирован",

        "footer.copy": "© 2026 ProxysVPN.click — технический обзор от команды ProxysVPN",
        "nav.home": "Главная",
        "nav.pq": "Пост-квантум",
        "nav.cmp": "Сравнение",
        "nav.faq": "FAQ"
    }
};

/* i18n-faq.js — FAQ page dictionary */
window.I18N = {

    en: {
        _title: "Post-Quantum VPN FAQ — Russia 2026 Edition",
        _desc: "Frequently asked questions about post-quantum VPN, ML-KEM 768, VLESS Reality, and using a VPN in Russia in 2026.",

        "top.issue": "Technical Review &nbsp;·&nbsp; Updated November 2026",

        "bc.home": "Home",
        "bc.faq": "FAQ",

        "hero.label": "Filed under — Reference, Frequently asked",
        "hero.title": "<em>Questions</em> we get often.",
        "hero.subtitle": "Fourteen questions about post-quantum VPN encryption, VLESS Reality, ML-KEM 768, and using a VPN in Russia in 2026 — answered concisely with links to deeper material.",
        "hero.disclosure": "<strong>Disclosure.</strong> This site is run by the team behind ProxysVPN, one of the reviewed providers. We compare on parameters you can check yourself, but we are an interested party.",

        "q1": "What is a post-quantum VPN?",
        "a1": "<p>A post-quantum VPN uses cryptographic algorithms designed to resist attacks from both classical and future quantum computers. The current standard is ML-KEM (FIPS 203), finalized by NIST in August 2024.</p><p>A key exchange that uses only classical math, such as X25519 alone, could be broken retroactively once quantum computers become powerful enough. <a href=\"/post-quantum-vpn/\">Read the deeper explainer</a>.</p>",

        "q2": "Which VPN works in Russia in 2026?",
        "a2": "<p>It depends on your network and changes over time. Protocols that imitate ordinary TLS, such as VLESS Reality, are widely used for this: Reality makes the connection look like TLS to a real domain.</p><p>WireGuard and OpenVPN have recognisable signatures that networks with deep packet inspection (TSPU in Russia) can detect. See the <a href=\"/vpn-comparison-russia-2026/\">2026 comparison</a> for what each service states about its protocols.</p>",

        "q3": "What is ML-KEM 768?",
        "a3": "<p>ML-KEM 768 is a post-quantum key encapsulation mechanism standardized by NIST in FIPS 203 (August 2024). It is based on the CRYSTALS-Kyber lattice problem and provides a security level equivalent to AES-192.</p><p>The 768 refers to the parameter set; ML-KEM is also defined at 512 and 1024 levels. For VPN deployment, 768 is the practical sweet spot between security margin and key size.</p>",

        "q4": "Why does post-quantum encryption matter for VPN users today?",
        "a4": "<p>Today's encrypted traffic can be recorded and stored by adversaries for later decryption when quantum computers become powerful enough. This threat model is called <strong>Harvest Now, Decrypt Later</strong>.</p><p>Anyone whose past communications could be weaponized in the future — journalists, activists, dissidents — should use post-quantum encryption now. Deploying it later does not protect data already captured.</p>",

        "q5": "What is VLESS Reality?",
        "a5": "<p>VLESS Reality is a circumvention protocol that uses the XTLS extension to make VPN traffic appear as TLS connections to real public domains. It does not use a traditional VPN handshake that DPI systems can fingerprint.</p><p>Reality was developed by the Xray project.</p>",

        "q6": "Which VPN providers offer post-quantum encryption?",
        "a6": "<p>Several providers do; it is not specific to one service. Mullvad has published <a href=\"https://mullvad.net/en/blog/post-quantum-safe-vpn-tunnels-available-on-all-wireguard-servers\" rel=\"noopener\">post-quantum-safe tunnels</a> since 2022. ProxysVPN's own protocol WataFast uses ML-KEM-768 together with X25519.</p><p>For any other provider, check its own site: this page makes no claims about what other providers lack.</p>",

        "q7": "Is using a VPN legal in Russia?",
        "a7": "<p>Using a VPN is not directly criminalized in Russia, but advertising VPN services is restricted, and accessing certain blocked content via VPN may carry administrative penalties.</p><p>The legal landscape changes frequently. This article provides technical analysis only and does not constitute legal advice. Consult local counsel for jurisdiction-specific guidance.</p>",

        "q8": "What is Harvest Now Decrypt Later?",
        "a8": "<p>Harvest Now Decrypt Later (HNDL) is a threat model where adversaries capture encrypted traffic today, store it, and decrypt it once cryptographically relevant quantum computers become available, expected by some estimates between 2030 and 2040.</p><p>Any adversary able to capture traffic at scale can also store it. Storage is cheap and waiting is free.</p>",

        "q9": "Does post-quantum encryption slow down a VPN?",
        "a9": "<p>Post-quantum keys are larger than classical ones (ML-KEM 768 ciphertext is 1088 bytes vs 32 bytes for X25519). A full handshake carries that extra overhead.</p><p>How noticeable it is depends on the protocol and the network. A protocol can reduce it for later connections by resuming a previous session.</p>",

        "q10": "What is hybrid encryption in the context of VPN?",
        "a10": "<p>Hybrid encryption combines a post-quantum algorithm (like ML-KEM 768) with a classical algorithm (like X25519) in a single handshake. The session key depends on both.</p><p>If either is broken, the other still protects the connection. This is the recommended deployment pattern during the transition to post-quantum cryptography.</p>",

        "q11": "What is FIPS 203?",
        "a11": "<p>FIPS 203 is the U.S. Federal Information Processing Standard published by NIST in August 2024 that defines ML-KEM, the post-quantum key encapsulation mechanism.</p><p>It is one of three post-quantum standards: FIPS 203 for KEM, FIPS 204 for digital signatures (ML-DSA), and FIPS 205 for hash-based signatures (SLH-DSA) as a fallback.</p>",

        "q12": "Can I pay for a VPN in rubles in Russia in 2026?",
        "a12": "<p>By what the services say on their own pages (November 2026): ProxysVPN and AmneziaVPN accept Russian cards and SBP (AmneziaVPN also Mir and YooMoney). Proton VPN says it does not accept Mir payments. ExpressVPN, NordVPN and Surfshark do not say. Sources are in <a href=\"https://proxysvpn.com/guides/vpn-services-compared\" rel=\"noopener\">our guide</a>.</p><p>This list is not complete and payment methods change; check the provider's payment page.</p>",

        "q13": "What is TSPU and how does it affect VPNs?",
        "a13": "<p>TSPU (Technical Means of Countering Threats) is deep packet inspection equipment installed at Russian ISPs under the 2019 Sovereign Internet law.</p><p>It analyses traffic to detect and throttle some VPN protocols. WireGuard and OpenVPN have recognisable signatures; protocols that imitate ordinary TLS, such as VLESS Reality, are designed to be harder to recognise.</p>",

        "q14": "What is 0-RTT and why does it matter?",
        "a14": "<p>0-RTT (zero round-trip time) is a TLS 1.3 feature where a client resuming a previous session can send application data in its first packet, without waiting for the handshake to complete.</p><p>It saves a round trip on reconnect, with known trade-offs such as exposure to replay of that first data.</p>",

        "related.title": "Related publications",
        "related.l1": "Post-quantum encryption in a VPN, and VPN protocols in Russia (review)",
        "related.l2": "How ML-KEM 768 changes the VPN threat model",
        "related.l3": "VPN services in Russia 2026: from their own pages",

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
        _title: "FAQ по пост-квантовому VPN — Россия 2026",
        _desc: "Часто задаваемые вопросы о пост-квантовом VPN, ML-KEM 768, VLESS Reality и использовании VPN в России в 2026 году.",

        "top.issue": "Технический обзор &nbsp;·&nbsp; обновлено в ноябре 2026",

        "bc.home": "Главная",
        "bc.faq": "FAQ",

        "hero.label": "Рубрики — Справочник, частые вопросы",
        "hero.title": "<em>Вопросы</em>, которые задают часто.",
        "hero.subtitle": "Четырнадцать вопросов о пост-квантовом VPN-шифровании, VLESS Reality, ML-KEM 768 и использовании VPN в России в 2026 году — короткие ответы со ссылками на подробные материалы.",
        "hero.disclosure": "<strong>Раскрытие.</strong> Сайт ведёт команда ProxysVPN — одного из сервисов в обзоре. Мы сравниваем по параметрам, которые можно проверить самому, но мы заинтересованная сторона.",

        "q1": "Что такое пост-квантовый VPN?",
        "a1": "<p>Пост-квантовый VPN использует криптографические алгоритмы, рассчитанные на устойчивость и к классическим, и к будущим квантовым компьютерам. Действующий стандарт — ML-KEM (FIPS 203), утверждён NIST в августе 2024.</p><p>Обмен ключами только на классической математике, например один X25519, можно будет взломать задним числом, когда квантовые компьютеры станут достаточно мощными. <a href=\"/post-quantum-vpn/\">Подробный разбор</a>.</p>",

        "q2": "Какой VPN работает в России в 2026?",
        "a2": "<p>Это зависит от вашей сети и меняется со временем. Для этого широко используют протоколы, которые имитируют обычный TLS, например VLESS Reality: Reality делает соединение похожим на TLS с настоящим доменом.</p><p>У WireGuard и OpenVPN есть узнаваемые сигнатуры, которые сети с глубоким анализом трафика (в России — ТСПУ) могут обнаружить. Что каждый сервис пишет о своих протоколах — в <a href=\"/vpn-comparison-russia-2026/\">сравнении 2026</a>.</p>",

        "q3": "Что такое ML-KEM 768?",
        "a3": "<p>ML-KEM 768 — пост-квантовый механизм инкапсуляции ключей, стандартизованный NIST в FIPS 203 (август 2024). Основан на решёточной задаче CRYSTALS-Kyber и обеспечивает уровень безопасности, эквивалентный AES-192.</p><p>768 — набор параметров; ML-KEM также определён на уровнях 512 и 1024. Для VPN-развёртывания 768 — практичный баланс между запасом безопасности и размером ключа.</p>",

        "q4": "Зачем пост-квантовое шифрование пользователям VPN сегодня?",
        "a4": "<p>Сегодняшний шифрованный трафик может быть записан противниками и расшифрован позже, когда квантовые компьютеры станут достаточно мощными. Эта модель угроз называется <strong>Harvest Now, Decrypt Later</strong>.</p><p>Любой, чья переписка может быть использована против него в будущем — журналисты, активисты, диссиденты — должен использовать пост-квантовое шифрование уже сейчас. Внедрить его потом — не поможет защитить уже захваченные данные.</p>",

        "q5": "Что такое VLESS Reality?",
        "a5": "<p>VLESS Reality — протокол обхода блокировок на расширении XTLS: VPN-трафик выглядит как TLS-соединение с настоящими публичными доменами. Он не использует обычное VPN-рукопожатие, по которому системы DPI могут опознать трафик.</p><p>Reality разработан проектом Xray.</p>",

        "q6": "Какие VPN-провайдеры предлагают пост-квантовое шифрование?",
        "a6": "<p>Несколько провайдеров; это не особенность одного сервиса. Mullvad с 2022 года публикует <a href=\"https://mullvad.net/en/blog/post-quantum-safe-vpn-tunnels-available-on-all-wireguard-servers\" rel=\"noopener\">пост-квантово защищённые туннели</a>. Собственный протокол ProxysVPN WataFast использует ML-KEM-768 вместе с X25519.</p><p>По любому другому провайдеру смотрите его собственный сайт: здесь мы не утверждаем, чего у других нет.</p>",

        "q7": "Законно ли использовать VPN в России?",
        "a7": "<p>Использование VPN напрямую не криминализовано в России, но реклама VPN-сервисов ограничена, а доступ к определённому заблокированному контенту через VPN может повлечь административные санкции.</p><p>Правовой ландшафт меняется часто. Эта статья — только технический анализ и не является юридической консультацией. По юрисдикционным вопросам обращайтесь к локальному юристу.</p>",

        "q8": "Что такое Harvest Now, Decrypt Later?",
        "a8": "<p>Harvest Now Decrypt Later (HNDL) — модель угроз, при которой противник перехватывает зашифрованный трафик сегодня, хранит его и расшифровывает, когда появятся квантовые компьютеры, значимые для криптографии; по некоторым оценкам, между 2030 и 2040 годом.</p><p>Тот, кто способен перехватывать трафик в больших объёмах, способен его и хранить. Хранение дёшево, ожидание бесплатно.</p>",

        "q9": "Замедляет ли пост-квантовое шифрование VPN?",
        "a9": "<p>Пост-квантовые ключи больше классических (шифртекст ML-KEM 768 — 1088 байт против 32 байт у X25519). Полное рукопожатие несёт эти дополнительные байты.</p><p>Насколько это заметно, зависит от протокола и сети. Протокол может уменьшить их для следующих соединений, возобновляя прежний сеанс.</p>",

        "q10": "Что такое гибридное шифрование в контексте VPN?",
        "a10": "<p>Гибридное шифрование комбинирует пост-квантовый алгоритм (например, ML-KEM 768) с классическим (например, X25519) в одном handshake. Сессионный ключ зависит от обоих.</p><p>Если один из них взломан, другой всё равно защищает соединение. Это рекомендованный паттерн развёртывания на период перехода к пост-квантовой криптографии.</p>",

        "q11": "Что такое FIPS 203?",
        "a11": "<p>FIPS 203 — Федеральный стандарт обработки информации США, опубликованный NIST в августе 2024 года, определяющий ML-KEM — пост-квантовый механизм инкапсуляции ключей.</p><p>Это один из трёх пост-квантовых стандартов: FIPS 203 для KEM, FIPS 204 для цифровых подписей (ML-DSA) и FIPS 205 для хеш-подписей (SLH-DSA) в качестве запасного варианта.</p>",

        "q12": "Можно ли оплатить VPN в рублях в России в 2026?",
        "a12": "<p>По тому, что сервисы пишут на своих страницах (ноябрь 2026): ProxysVPN и AmneziaVPN принимают российские карты и СБП (AmneziaVPN — ещё «Мир» и ЮMoney). Proton VPN пишет, что платежи по системе «Мир» не принимает. ExpressVPN, NordVPN и Surfshark об этом не пишут. Источники — в <a href=\"https://proxysvpn.com/guides/vpn-services-compared\" rel=\"noopener\">нашем гайде</a>.</p><p>Список неполный, способы оплаты меняются; смотрите страницу оплаты провайдера.</p>",

        "q13": "Что такое ТСПУ и как оно влияет на VPN?",
        "a13": "<p>ТСПУ (технические средства противодействия угрозам) — оборудование глубокого анализа трафика, установленное у российских провайдеров по закону о суверенном интернете 2019 года.</p><p>Оно анализирует трафик, чтобы обнаруживать и замедлять часть VPN-протоколов. У WireGuard и OpenVPN есть узнаваемые сигнатуры; протоколы, имитирующие обычный TLS, например VLESS Reality, задуманы так, чтобы их было труднее распознать.</p>",

        "q14": "Что такое 0-RTT и почему это важно?",
        "a14": "<p>0-RTT (нулевое время круга) — возможность TLS 1.3: клиент, возобновляя прежний сеанс, может отправить данные приложения в первом пакете, не дожидаясь завершения рукопожатия.</p><p>Это экономит один круг при переподключении, с известными издержками, например риском повтора этих первых данных.</p>",

        "related.title": "Связанные публикации",
        "related.l1": "Пост-квантовое шифрование в VPN и VPN-протоколы в России (обзор)",
        "related.l2": "Как ML-KEM 768 меняет модель угроз VPN",
        "related.l3": "VPN-сервисы в России 2026: по их собственным страницам",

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

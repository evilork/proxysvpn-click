/* i18n-cmp.js — VPN Comparison Russia 2026 page */
window.I18N = {

    en: {
        "_title": "VPN services in Russia 2026: protocols, payments and free tiers, from their own pages",
        "_desc": "Six VPN services (ProxysVPN is one of them) read from their own official pages as of November 2026: protocols for restricted networks, Russian cards and SBP, free tiers.",

        "top.issue": "Technical Review &nbsp;·&nbsp; Updated November 2026",

        "p.sources": "Source links for every cell are in <a href=\"https://proxysvpn.com/guides/vpn-services-compared\" rel=\"noopener\">our guide</a>.",

        "th.free": "Free tier",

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

        "bc.home": "Home",
        "bc.cmp": "VPN Comparison Russia 2026",

        "hero.label": "Filed under — VPN providers, Russian market, Comparison",
        "hero.title": "Six services, read from their <em>own pages</em>.",
        "hero.subtitle": "VPN comparisons are often built on marketing claims. We read the official pages of six services in November 2026 (plans, payment methods, downloads and help) and wrote down only what each one states. If a service does not say something, the table says so; that does not mean the feature is absent.",
        "hero.disclosure": "<strong>Disclosure.</strong> This site is run by the team behind ProxysVPN, one of the reviewed providers. We compare on parameters you can check yourself, but we are an interested party.",

        "meta.providers.label": "Providers",
        "meta.providers.value": "6",
        "meta.criteria.label": "Criteria",
        "meta.criteria.value": "4",
        "meta.tested.label": "Checked",
        "meta.tested.value": "November 2026",
        "meta.reading.label": "Reading time",
        "meta.reading.value": "5 minutes",

        "s1.num": "§ 01 &nbsp;—&nbsp; Methodology",
        "s1.title": "How we picked and what we <em>looked at</em>.",
        "s1.p1": "<strong>Selection.</strong> Six services that are often named when people ask which VPN to choose in Russia: ProxysVPN (ours), AmneziaVPN, Proton VPN, ExpressVPN, NordVPN and Surfshark. An earlier version of this page covered a different set; it was replaced because part of its content could not be backed by sources.",
        "s1.p2": "<strong>What we read.</strong> Four things, each from the provider's own pages:",
        "s1.li1": "<strong>Protocols and modes for restricted networks.</strong> What the service names on its pages.",
        "s1.li2": "<strong>Post-quantum.</strong> Not compared here: see each provider's site. For ProxysVPN: its own protocol WataFast uses X25519 and ML-KEM-768 together.",
        "s1.li3": "<strong>Russian cards and SBP.</strong> Whether its payment pages say it accepts them.",
        "s1.li4": "<strong>Free tier.</strong> Whether a permanent free plan is described.",
        "s1.p3": "<strong>What we deliberately did not do.</strong> No speed tests, no streaming checks, no claims about logging or the number of countries, and no prices of other services (they change with sales; see their pricing pages). This comparison is written by an interested party: ProxysVPN is one of the six.",

        "s2.num": "§ 02 &nbsp;—&nbsp; The matrix",
        "s2.title": "The table, <em>as of November 2026</em>.",
        "th.provider": "Service",
        "th.protocol": "Protocols and modes for restricted networks",
        "th.pq": "Post-quantum",
        "th.rub": "Russian cards / SBP",

        "s3.num": "§ 03 &nbsp;—&nbsp; Per-provider notes",
        "s3.title": "Notes on <em>each service</em>.",

        "p.proxys.h": "ProxysVPN",
        "p.proxys.body": "<p>Our service. Protocols: VLESS Reality, Hysteria2 over UDP and our own WataFast, whose session keys depend on both X25519 and ML-KEM-768 (how it is built, not a measured result). Accepts Russian bank cards and SBP, and cryptocurrency. No free tier: a first top-up from ₽10 gives 3 days on one device, then ₽100 a month per device.</p><p><strong>Where it falls short:</strong> no free tier; the app code is not open source; the iPhone, iPad and Apple TV apps are test versions through TestFlight.</p>",

        "p.proton.h": "Proton VPN",
        "p.proton.body": "<p>Apps for Windows, macOS, Linux, Android, iPhone and iPad, Android TV, Apple TV and more. Its Stealth protocol (a tunnel over TLS) is on all plans, free included. It says it does not accept Mir payments. Has a free plan for one device. App code is open source (GPL-3.0). Company: Proton AG, Switzerland.</p>",

        "p.express.h": "ExpressVPN",
        "p.express.body": "<p>Lightway (its own), WireGuard and OpenVPN; obfuscation turns on by itself on supported devices. Its pages do not say whether Russian cards are accepted; the pricing page mentions a 30-day money-back for new users. The Lightway Core library is open source (GPL-2.0), the apps are not. Operates from the British Virgin Islands and has been part of Kape Technologies since 2021, per its own company history.</p>",

        "p.nord.h": "NordVPN",
        "p.nord.body": "<p>NordWhisper for restricted networks; the other protocols are not named in the help pages we read. Russian cards are not stated, and we found no permanent free tier. Only the Linux client is open source (GPL-3.0). Panamanian jurisdiction, per its help center.</p>",

        "p.amnezia.h": "AmneziaVPN",
        "p.amnezia.body": "<p>Apps for Windows, macOS, Linux, Android and iOS; XRay VLESS Reality in Premium; a separate app for running your own server. Accepts Mir, SBP and YooMoney. Has a free plan, Amnezia Free, without a choice of location and with limited speed. App code is open source (GPL-3.0). Company: EUPHORIATECH LIMITED, Cyprus.</p>",

        "p.surf.h": "Surfshark",
        "p.surf.body": "<p>A NoBorders feature for restricted networks; protocols are not named on the pages we read. Russian cards are not stated; a trial period is mentioned on the pricing page. Surfshark B.V., Netherlands, per its terms of service.</p>",

        "h.means": "What this means for users",
        "p.means": "The right choice depends on what you need.",
        "li.means.1": "<strong>You want to run your own server:</strong> AmneziaVPN has an app made for that.",
        "li.means.2": "<strong>You want a free plan:</strong> AmneziaVPN and Proton VPN describe one; we have none.",
        "li.means.3": "<strong>You pay with a Russian card or SBP:</strong> ProxysVPN and AmneziaVPN say they accept them; Proton VPN says it does not accept Mir; the others do not say.",
        "li.means.4": "<strong>You care about open-source code:</strong> AmneziaVPN and Proton VPN publish theirs under open licences; ours is not open.",
        "p.tail": "For what post-quantum key exchange is and what WataFast does, see <a href=\"/post-quantum-vpn/\">the explainer on ML-KEM 768</a>.",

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
        "_title": "VPN-сервисы в России 2026: протоколы, оплата и бесплатные тарифы по их собственным страницам",
        "_desc": "Шесть VPN-сервисов (ProxysVPN — один из них) по их официальным страницам на ноябрь 2026: протоколы для сетей с ограничениями, российские карты и СБП, бесплатные тарифы.",

        "top.issue": "Технический обзор &nbsp;·&nbsp; обновлено в ноябре 2026",

        "p.sources": "Ссылки на источники по каждой ячейке — в <a href=\"https://proxysvpn.com/guides/vpn-services-compared\" rel=\"noopener\">нашем гайде</a>.",

        "th.free": "Бесплатный тариф",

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

        "bc.home": "Главная",
        "bc.cmp": "Сравнение VPN Россия 2026",

        "hero.label": "Рубрики — VPN-провайдеры, российский рынок, сравнение",
        "hero.title": "Шесть сервисов по их <em>собственным страницам</em>.",
        "hero.subtitle": "Сравнения VPN часто строят на рекламных обещаниях. В ноябре 2026 мы прочитали официальные страницы шести сервисов (тарифы, способы оплаты, загрузки и справку) и записали только то, что каждый сервис сам пишет. Если сервис чего-то не пишет, в таблице так и сказано; это не значит, что возможности нет.",
        "hero.disclosure": "<strong>Раскрытие.</strong> Сайт ведёт команда ProxysVPN — одного из сервисов в обзоре. Мы сравниваем по параметрам, которые можно проверить самому, но мы заинтересованная сторона.",

        "meta.providers.label": "Провайдеров",
        "meta.providers.value": "6",
        "meta.criteria.label": "Критериев",
        "meta.criteria.value": "4",
        "meta.tested.label": "Проверено",
        "meta.tested.value": "ноябрь 2026",
        "meta.reading.label": "Время чтения",
        "meta.reading.value": "5 минут",

        "s1.num": "§ 01 &nbsp;—&nbsp; Методология",
        "s1.title": "Как мы выбирали и на что <em>смотрели</em>.",
        "s1.p1": "<strong>Выбор.</strong> Шесть сервисов, которые чаще всего называют, когда спрашивают, какой VPN выбрать в России: ProxysVPN (наш), AmneziaVPN, Proton VPN, ExpressVPN, NordVPN и Surfshark. В прежней версии страницы был другой набор; её заменили, потому что часть содержимого нечем было подтвердить.",
        "s1.p2": "<strong>Что мы читали.</strong> Четыре вещи, каждая — на официальных страницах сервиса:",
        "s1.li1": "<strong>Протоколы и режимы для сетей с ограничениями.</strong> Что сервис называет на своих страницах.",
        "s1.li2": "<strong>Пост-квантовое шифрование.</strong> Здесь не сравниваем: смотрите сайт каждого провайдера. У ProxysVPN собственный протокол WataFast использует X25519 и ML-KEM-768 вместе.",
        "s1.li3": "<strong>Российские карты и СБП.</strong> Пишет ли страница оплаты, что они принимаются.",
        "s1.li4": "<strong>Бесплатный тариф.</strong> Описан ли постоянный бесплатный тариф.",
        "s1.p3": "<strong>Чего мы сознательно не делали.</strong> Без замеров скорости, без проверки стриминга, без утверждений о журналах и числе стран, без цен других сервисов (они меняются с распродажами; смотрите их страницы тарифов). Сравнение написано заинтересованной стороной: ProxysVPN — один из шести.",

        "s2.num": "§ 02 &nbsp;—&nbsp; Матрица",
        "s2.title": "Таблица <em>на ноябрь 2026</em>.",
        "th.provider": "Сервис",
        "th.protocol": "Протоколы и режимы для сетей с ограничениями",
        "th.pq": "Пост-квантовое",
        "th.rub": "Российская карта / СБП",

        "s3.num": "§ 03 &nbsp;—&nbsp; Заметки по провайдерам",
        "s3.title": "Заметки о <em>каждом сервисе</em>.",

        "p.proxys.h": "ProxysVPN",
        "p.proxys.body": "<p>Наш сервис. Протоколы: VLESS Reality, Hysteria2 поверх UDP и собственный WataFast, сеансовые ключи которого зависят и от X25519, и от ML-KEM-768 (так он устроен; это не результат измерения). Принимает карты российских банков и СБП, а также криптовалюту. Бесплатного тарифа нет: первое пополнение от 10 ₽ даёт 3 дня на одном устройстве, дальше 100 ₽ в месяц за устройство.</p><p><strong>Где он уступает:</strong> нет бесплатного тарифа; код приложений не открыт; приложения для iPhone, iPad и Apple TV — тестовые версии через TestFlight.</p>",

        "p.proton.h": "Proton VPN",
        "p.proton.body": "<p>Приложения для Windows, macOS, Linux, Android, iPhone и iPad, Android TV, Apple TV и других платформ. Протокол Stealth (туннель поверх TLS) есть на всех тарифах, включая бесплатный. Пишет, что платежи по системе «Мир» не принимает. Есть бесплатный тариф на одно устройство. Код приложений открыт (GPL-3.0). Компания: Proton AG, Швейцария.</p>",

        "p.express.h": "ExpressVPN",
        "p.express.body": "<p>Lightway (собственный), WireGuard и OpenVPN; обфускация включается сама на поддерживаемых устройствах. Принимаются ли российские карты, на его страницах не сказано; на странице тарифов — возврат денег в течение 30 дней для новых пользователей. Библиотека Lightway Core открыта (GPL-2.0), приложения — нет. Работает с Британских Виргинских островов, с 2021 года входит в Kape Technologies, по истории компании на его сайте.</p>",

        "p.nord.h": "NordVPN",
        "p.nord.body": "<p>NordWhisper — для сетей с ограничениями; остальные протоколы в справке, которую мы читали, не названы. О российских картах не сказано, постоянного бесплатного тарифа мы не нашли. Открыт только клиент для Linux (GPL-3.0). Юрисдикция Панамы, по его справке.</p>",

        "p.amnezia.h": "AmneziaVPN",
        "p.amnezia.body": "<p>Приложения для Windows, macOS, Linux, Android и iOS; XRay VLESS Reality в Premium; отдельное приложение для своего сервера. Принимает «Мир», СБП и ЮMoney. Есть бесплатный тариф Amnezia Free, без выбора локации и с ограничением скорости. Код приложений открыт (GPL-3.0). Компания: EUPHORIATECH LIMITED, Кипр.</p>",

        "p.surf.h": "Surfshark",
        "p.surf.body": "<p>Функция NoBorders для сетей с ограничениями; протоколы на прочитанных страницах не названы. О российских картах не сказано; пробный период упомянут на странице тарифов. Surfshark B.V., Нидерланды, по условиям сервиса.</p>",

        "h.means": "Что это значит для пользователей",
        "p.means": "Выбор зависит от того, что вам нужно.",
        "li.means.1": "<strong>Нужен свой сервер:</strong> у AmneziaVPN для этого есть отдельное приложение.",
        "li.means.2": "<strong>Нужен бесплатный тариф:</strong> он описан у AmneziaVPN и Proton VPN; у нас его нет.",
        "li.means.3": "<strong>Платите российской картой или через СБП:</strong> ProxysVPN и AmneziaVPN пишут, что принимают; Proton VPN пишет, что «Мир» не принимает; остальные не сообщают.",
        "li.means.4": "<strong>Важен открытый код:</strong> AmneziaVPN и Proton VPN публикуют его под открытыми лицензиями; наш код не открыт.",
        "p.tail": "Что такое пост-квантовый обмен ключами и что делает WataFast — в <a href=\"/post-quantum-vpn/\">разборе ML-KEM 768</a>.",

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

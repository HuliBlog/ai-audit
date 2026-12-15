/*
 * Данные о сроках для календаря группы компаний (прототип лидмагнита).
 * Вторая сверка 14.12.2026: каждую страну независимо перепроверили исполнители по первичным источникам.
 *
 * Статусы:
 *  - "confirmed": срок прочитан на странице source (орган власти, регистратор, закон).
 *  - "reference": срок прочитан в справочнике Big4 (PwC, KPMG и др.) или в пересказе органа, первичная страница не открылась.
 *  - "unconfirmed": надёжного источника нет или страница не открылась. Показывается пунктиром.
 * Любой срок: «проверить у бухгалтера». Календарные даты считает код страницы, не модель.
 *
 * Правила расчёта:
 *  dayof  : день D месяца (месяц конца периода + M, M число или список), base = month | quarter | fy
 *  after  : конец периода + months месяцев + days дней, base = month | quarter | fy
 *  fixed  : фиксированные даты каждый год (months: [..], day)
 *  rolling: без даты, словами (whenRu, whenEn)
 * requires: vat | staff | dividends показывает пункт только при включённой опции.
 */
window.FV_DEADLINES = {
 "checked": "2026-12-14",
 "ctaUrl": "",
 "countries": {
  "CY": {
   "ru": "Кипр",
   "en": "Cyprus",
   "defaultFyEnd": 12
  },
  "RU": {
   "ru": "Россия",
   "en": "Russia",
   "defaultFyEnd": 12
  },
  "KZ": {
   "ru": "Казахстан",
   "en": "Kazakhstan",
   "defaultFyEnd": 12
  },
  "EE": {
   "ru": "Эстония",
   "en": "Estonia",
   "defaultFyEnd": 12
  },
  "GB": {
   "ru": "Великобритания",
   "en": "United Kingdom",
   "defaultFyEnd": 12
  },
  "AE": {
   "ru": "ОАЭ",
   "en": "UAE",
   "defaultFyEnd": 12
  },
  "DE": {
   "ru": "Германия",
   "en": "Germany",
   "defaultFyEnd": 12
  },
  "US": {
   "ru": "США",
   "en": "United States",
   "defaultFyEnd": 12
  },
  "HK": {
   "ru": "Гонконг",
   "en": "Hong Kong",
   "defaultFyEnd": 3
  },
  "PL": {
   "ru": "Польша",
   "en": "Poland",
   "defaultFyEnd": 12
  },
  "CZ": {
   "ru": "Чехия",
   "en": "Czechia",
   "defaultFyEnd": 12
  },
  "NL": {
   "ru": "Нидерланды",
   "en": "Netherlands",
   "defaultFyEnd": 12
  },
  "GR": {
   "ru": "Греция",
   "en": "Greece",
   "defaultFyEnd": 12
  },
  "RS": {
   "ru": "Сербия",
   "en": "Serbia",
   "defaultFyEnd": 12
  },
  "CN": {
   "ru": "Китай",
   "en": "China",
   "defaultFyEnd": 12
  },
  "AM": {
   "ru": "Армения",
   "en": "Armenia",
   "defaultFyEnd": 12
  }
 },
 "items": [
  {
   "id": "gb-ct-pay",
   "country": "GB",
   "cat": "tax",
   "ru": "Оплата корпоративного налога (Corporation Tax)",
   "en": "Corporation Tax payment",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 9,
    "days": 1
   },
   "status": "confirmed",
   "source": "https://www.gov.uk/pay-corporation-tax",
   "noteRu": "Налог платится через 9 месяцев и 1 день после конца отчётного периода (для года по 31.12 это 1 октября). Для прибыли свыше 1,5 млн фунтов платежи частями, см.",
   "noteEn": "Corporation Tax is due 9 months and 1 day after the accounting period ends (1 October for a calendar year). Profits above GBP 1.5m are paid in instalments, see gb-ct-inst."
  },
  {
   "id": "gb-ct-return",
   "country": "GB",
   "cat": "filing",
   "ru": "Налоговая декларация компании (Company Tax Return)",
   "en": "Company Tax Return filing",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 12,
    "days": 0
   },
   "status": "confirmed",
   "source": "https://www.gov.uk/prepare-file-annual-accounts-for-limited-company/deadlines",
   "noteRu": "Налоговая декларация компании (CT600) подаётся через 12 месяцев после конца отчётного периода.",
   "noteEn": "The Company Tax Return is due 12 months after the accounting period ends."
  },
  {
   "id": "gb-accounts",
   "country": "GB",
   "cat": "registry",
   "ru": "Годовая отчётность в Companies House",
   "en": "Annual accounts at Companies House",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 9,
    "days": 0
   },
   "status": "confirmed",
   "source": "https://www.gov.uk/prepare-file-annual-accounts-for-limited-company/deadlines",
   "noteRu": "Годовая отчётность в Companies House: 9 месяцев после конца финансового года. Первая отчётность: 21 месяц после регистрации компании.",
   "noteEn": "Annual accounts at Companies House are due 9 months after the financial year ends. First accounts: 21 months after incorporation."
  },
  {
   "id": "gb-vat",
   "country": "GB",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС: декларация и оплата (квартальный период)",
   "en": "VAT return and payment (quarterly period)",
   "rule": {
    "kind": "after",
    "base": "quarter",
    "months": 1,
    "days": 7
   },
   "status": "confirmed",
   "source": "https://www.gov.uk/vat-returns/deadlines",
   "noteRu": "Декларация и платёж обычно через 1 календарный месяц и 7 дней после конца периода; платёж должен дойти до HMRC к тому же сроку. Точные даты видны в личном кабинете НДС.",
   "noteEn": "The return is usually due one calendar month and 7 days after period end; payment must reach HMRC by the same date. Exact dates are shown in the VAT online account."
  },
  {
   "id": "gb-paye",
   "country": "GB",
   "cat": "payroll",
   "requires": "staff",
   "ru": "Зарплатные налоги (PAYE): платёж в HMRC",
   "en": "PAYE payment to HMRC",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 22
   },
   "status": "confirmed",
   "source": "https://www.gov.uk/pay-paye-tax",
   "noteRu": "Квартальные плательщики платят 22-го после квартала (пример: 22 июля за 6 апреля-5 июля). Отчёт FPS подаётся не позже дня выплаты зарплаты.",
   "noteEn": "Quarterly payers pay on the 22nd after the quarter (example 22 July for 6 April to 5 July). The FPS is due on or before payday."
  },
  {
   "id": "gb-confirmation",
   "country": "GB",
   "cat": "registry",
   "ru": "Confirmation statement в Companies House (раз в 12 месяцев)",
   "en": "Confirmation statement at Companies House (every 12 months)",
   "rule": {
    "kind": "rolling",
    "whenRu": "раз в 12 месяцев, срок подачи до 14 дней после конца периода проверки",
    "whenEn": "every 12 months, filing up to 14 days after the review period ends"
   },
   "status": "confirmed",
   "source": "https://www.gov.uk/guidance/confirmation-statement-guidance",
   "noteRu": "Период проверки 12 месяцев от даты прошлого заявления (или от регистрации). Штраф до 5 000 фунтов и риск исключения из реестра.",
   "noteEn": "Review period is 12 months from the last statement (or incorporation). File up to 14 days after it ends; filing early starts a new period."
  },
  {
   "id": "ee-kmd",
   "country": "EE",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС: декларация KMD (с приложением KMD INF)",
   "en": "VAT return KMD (with KMD INF annex)",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 20
   },
   "status": "confirmed",
   "source": "https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/filing-vat-returns-and-reports/vat-return-special-cases",
   "noteRu": "Декларация по НДС (KMD) и приложение KMD INF по сделкам от 1000 евро с контрагентом подаются до 20-го числа месяца после налогового периода (период: календарный месяц).",
   "noteEn": "The VAT return (KMD) and the KMD INF annex for transactions of EUR 1,000 or more per partner are due by the 20th of the month after the tax period (period: calendar month)."
  },
  {
   "id": "ee-tsd",
   "country": "EE",
   "cat": "payroll",
   "requires": "staff",
   "ru": "Налоги на выплаты: декларация TSD",
   "en": "Payroll taxes: TSD return",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 10
   },
   "status": "confirmed",
   "source": "https://www.emta.ee/en/business-client/taxes-and-payment/income-and-social-taxes/submission-declaration-form-tsd",
   "noteRu": "Декларация TSD по зарплатным налогам подаётся до 10-го числа месяца после месяца выплаты (по кассовому методу).",
   "noteEn": "The TSD payroll tax return is due by the 10th of the month after the month of payment (cash basis)."
  },
  {
   "id": "ee-div",
   "country": "EE",
   "cat": "tax",
   "requires": "dividends",
   "ru": "Налог на распределённую прибыль (дивиденды): приложение 7 к TSD и INF 1",
   "en": "Distributed profit tax (dividends): TSD Annex 7 and INF 1",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 10
   },
   "status": "confirmed",
   "source": "https://emta.ee/en/business-client/taxes-and-payment/income-and-social-taxes/submission-declaration-form-tsd/dividendi-maksustamine",
   "noteRu": "Дивиденды отражаются в приложении 7 к TSD (код 7008) и в форме INF 1 за месяц выплаты, срок до 10-го числа следующего месяца. Только за месяцы с выплатой.",
   "noteEn": "Dividends are declared in TSD Annex 7 (code 7008) and form INF 1 for the payment month, due by the 10th of the next month. Only for months with a distribution."
  },
  {
   "id": "ee-annual",
   "country": "EE",
   "cat": "registry",
   "ru": "Годовой отчёт в коммерческий регистр",
   "en": "Annual report to the commercial register",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 6,
    "days": 0
   },
   "status": "confirmed",
   "source": "https://www.rik.ee/en/e-business-register/annual-report",
   "noteRu": "За просрочку возможен штраф, затем процедура принудительной ликвидации.",
   "noteEn": "The annual report is filed with the commercial register within 6 months after the financial year ends, even if the company was inactive. Late filing risks a fine and later compulsory deletion."
  },
  {
   "id": "de-ust",
   "country": "DE",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС: предварительная декларация (USt-Voranmeldung), квартальный период",
   "en": "VAT advance return (USt-Voranmeldung), quarterly period",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": 1,
    "day": 10
   },
   "status": "confirmed",
   "source": "https://www.gesetze-im-internet.de/ustg_1980/__18.html",
   "noteRu": "Предварительная декларация по НДС и платёж до 10-го числа после периода. Период квартал, если налог прошлого года не более 9 000 евро, иначе месяц.",
   "noteEn": "VAT advance return and payment are due by the 10th after the period. Quarterly if last year's tax was up to EUR 9,000, otherwise monthly."
  },
  {
   "id": "de-lst",
   "country": "DE",
   "cat": "payroll",
   "requires": "staff",
   "ru": "Заявление по налогу с зарплаты (Lohnsteuer-Anmeldung), месячный период",
   "en": "Payroll tax return (Lohnsteuer-Anmeldung), monthly period",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 10
   },
   "status": "confirmed",
   "source": "https://www.gesetze-im-internet.de/estg/__41a.html",
   "noteRu": "Заявление по налогу с зарплаты и уплата до 10-го числа после периода. Месяц по умолчанию; квартал, если налог прошлого года от 1 080 до 5 000 евро; год, если не более 1 080 евро.",
   "noteEn": "Payroll tax return and payment are due by the 10th after the period. Monthly by default; quarterly if last year's tax was EUR 1,080 to 5,000; annual if up to EUR 1,080."
  },
  {
   "id": "de-offen",
   "country": "DE",
   "cat": "registry",
   "ru": "Публикация годовой отчётности (Unternehmensregister)",
   "en": "Filing annual accounts (Unternehmensregister)",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 12,
    "days": 0
   },
   "status": "confirmed",
   "source": "https://www.gesetze-im-internet.de/hgb/__325.html",
   "noteRu": "Годовая отчётность передаётся для публикации в Unternehmensregister не позднее года после даты баланса (для рыночных компаний 4 месяца).",
   "noteEn": "Annual accounts must be submitted for publication to the Unternehmensregister at the latest one year after the balance sheet date (4 months for capital-market companies)."
  },
  {
   "id": "de-gewst",
   "country": "DE",
   "cat": "tax",
   "ru": "Предоплата промыслового налога (Gewerbesteuer)",
   "en": "Trade tax prepayment (Gewerbesteuer)",
   "rule": {
    "kind": "fixed",
    "months": [
     2,
     5,
     8,
     11
    ],
    "day": 15
   },
   "status": "confirmed",
   "source": "https://www.gesetze-im-internet.de/gewstg/__19.html",
   "noteRu": "Предоплаты по торговому налогу: 15 февраля, 15 мая, 15 августа, 15 ноября.",
   "noteEn": "Trade tax prepayments: 15 February, 15 May, 15 August, 15 November."
  },
  {
   "id": "de-erkl",
   "country": "DE",
   "cat": "filing",
   "ru": "Годовые налоговые декларации (без налогового консультанта)",
   "en": "Annual tax returns (without a tax adviser)",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 7,
    "days": 0
   },
   "status": "confirmed",
   "source": "https://www.gesetze-im-internet.de/ao_1977/__149.html",
   "noteRu": "Годовые декларации без налогового консультанта: через 7 месяцев после конца календарного года (§149 абз. 2 AO).",
   "noteEn": "Annual returns without a tax adviser are due 7 months after calendar year end (section 149(2) AO). With an adviser the deadline is later, see de-erkl-adv."
  },
  {
   "id": "de-kst",
   "country": "DE",
   "cat": "tax",
   "ru": "Предоплата налога на прибыль (Körperschaftsteuer)",
   "en": "Corporate tax prepayment (Körperschaftsteuer)",
   "rule": {
    "kind": "fixed",
    "months": [
     3,
     6,
     9,
     12
    ],
    "day": 10
   },
   "status": "confirmed",
   "source": "https://www.gesetze-im-internet.de/estg/__37.html",
   "noteRu": "Предоплаты по налогу на прибыль корпораций: 10 марта, 10 июня, 10 сентября, 10 декабря (§31 KStG отсылает к §37 EStG). При нестандартном финансовом годе платятся в течение года, заканчивающегося в периоде.",
   "noteEn": "Corporate tax prepayments: 10 March, 10 June, 10 September, 10 December (section 31 KStG refers to section 37 EStG). With a non-calendar financial year they are paid during the year ending in the period."
  },
  {
   "id": "ae-vat",
   "country": "AE",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС: декларация и оплата (квартальный период)",
   "en": "VAT return and payment (quarterly period)",
   "rule": {
    "kind": "after",
    "base": "quarter",
    "months": 0,
    "days": 28
   },
   "status": "confirmed",
   "source": "https://tax.gov.ae/en/taxes/vat/vat.topics/filing.vat.returns.and.making.payments.aspx",
   "noteRu": "Для месячных периодов база month.",
   "noteEn": "Monthly filers use base month."
  },
  {
   "id": "ae-ct",
   "country": "AE",
   "cat": "filing",
   "ru": "Декларация корпоративного налога (9 месяцев после конца года)",
   "en": "Corporate tax return (9 months after year end)",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 9,
    "days": 0
   },
   "status": "confirmed",
   "source": "https://tax.gov.ae/en/media.centre/News/federal.tax.authority.urges.submission.of.corporate.tax.returns.and.settlement.of.corporate.tax.liabilities.within.nine.months.from.the.end.of.the.tax.period.aspx",
   "noteRu": "Декларация по корпоративному налогу не позднее 9 месяцев после конца налогового периода (для года по 31.12 это 30 сентября). Освобождённые лица, обязанные зарегистрироваться, подают годовую декларацию в тот же срок.",
   "noteEn": "Corporate tax return due within nine months of the end of the tax period (30 September for a calendar year). The old 7-month note is wrong, remove it."
  },
  {
   "id": "ae-esr",
   "country": "AE",
   "cat": "registry",
   "ru": "Отчётность об экономической субстанции (ESR): отменена",
   "en": "Economic Substance (ESR) reporting: abolished",
   "rule": {
    "kind": "rolling",
    "whenRu": "отменён: отчёты и уведомления не нужны за финансовые годы, закончившиеся после 31.12.2022",
    "whenEn": "cancelled: no notifications or reports for financial years ending after 31 Dec 2022"
   },
   "status": "confirmed",
   "source": "https://mof.gov.ae/en/news/ministry-of-finance-announces-amendment-to-cabinet-decision-on-economic-substance-requirements/",
   "noteRu": "Решение Кабинета 98/2024 (объявлено 14.10.2024) отменило отчётность ESR за годы после 31.12.2022. Обязанности и штрафы за прежние годы сохраняются.",
   "noteEn": "Cabinet Decision 98/2024 (announced 14 Oct 2024) cancelled ESR reporting for years ending after 31 Dec 2022. Obligations and penalties for earlier years remain."
  },
  {
   "id": "cy-annual",
   "country": "CY",
   "cat": "registry",
   "ru": "Годовой отчёт (annual return) в регистратор",
   "en": "Annual return to the Registrar",
   "rule": {
    "kind": "rolling",
    "whenRu": "в течение 28 дней с даты составления отчёта (дата составления не позже года с предыдущей)",
    "whenEn": "within 28 days of the return's made-up date (made-up date at most a year after the previous one)"
   },
   "status": "confirmed",
   "source": "https://companies.gov.cy/en/business-entities/2-company/5-lifecycle/1-running-a-company/5-guidance/filing-annual-returns-and-accounts/late-filing"
  },
  {
   "id": "cy-levy",
   "country": "CY",
   "cat": "registry",
   "ru": "Годовой сбор регистратору: отменён с 2024 года, долги прежних лет остаются",
   "en": "Annual levy to the Registrar: abolished from 2024, earlier arrears remain",
   "rule": {
    "kind": "rolling",
    "whenRu": "с 2024 года годовой сбор отменён; долги за 2011-2023 годы остаются. Исключение компаний с неуплаченным сбором регистратор начинает в декабре",
    "whenEn": "the annual fee is abolished from 2024; arrears for 2011-2023 remain due. The Registrar starts striking off companies with unpaid fees in December"
   },
   "status": "confirmed",
   "source": "https://www.companies.gov.cy/en/knowledgebase/news/2169/?ctype=ar",
   "noteRu": "Закон о компаниях (поправка) 2024, N.25(I)/2024, опубликован 15.03.2024: сбор не платится с 2024 года, уже уплаченное за 2024 возвращается. Сборы за 2011-2023 действуют.",
   "noteEn": "Wrong as stated: the EUR 350 fee due 30 June no longer applies. Companies (Amendment) Law 2024, N.25(I)/2024 (Gazette 15.03.2024): no annual fee from 2024, 2024 payments refunded."
  },
  {
   "id": "cy-td4",
   "country": "CY",
   "cat": "filing",
   "ru": "Налоговая декларация компании (TD4)",
   "en": "Corporate income tax return (TD4)",
   "rule": {
    "kind": "fixed",
    "months": [
     3
    ],
    "day": 31
   },
   "status": "reference",
   "source": "https://taxsummaries.pwc.com/cyprus/corporate/tax-administration",
   "noteRu": "С налогового года 2026: подача 31 января второго года после налогового (за 2026 до 31.01.2028).",
   "noteEn": "From tax year 2026 the return is due 31 January of the second year after (2026 return by 31 Jan 2028). Up to tax year 2025 it was 31 March (2025 return by 31 Mar 2027)."
  },
  {
   "id": "cy-vat",
   "country": "CY",
   "cat": "vat",
   "requires": "vat",
   "ru": "Декларация по НДС, квартальный период",
   "en": "VAT return, quarterly period",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": 2,
    "day": 10
   },
   "status": "reference",
   "source": "https://taxsummaries.pwc.com/cyprus/corporate/other-taxes",
   "noteRu": "Срок часто продлевают (напр.",
   "noteEn": "Deadlines are often extended (e.g."
  },
  {
   "id": "cy-prov",
   "country": "CY",
   "cat": "tax",
   "ru": "Предварительный налог (два взноса)",
   "en": "Provisional tax (two instalments)",
   "rule": {
    "kind": "fixed",
    "months": [
     7,
     12
    ],
    "day": 31
   },
   "status": "reference",
   "source": "https://taxsummaries.pwc.com/cyprus/corporate/tax-administration"
  },
  {
   "id": "ru-vat-decl",
   "country": "RU",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС: декларация за квартал",
   "en": "VAT return for the quarter",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": 1,
    "day": 25
   },
   "status": "reference",
   "source": "https://www.consultant.ru/document/cons_doc_LAW_28165/cf8ce1f96c094ce8316b91e3ee5831f20a57a4a8/",
   "noteRu": "5 ст. 174 НК РФ: декларация по НДС в электронной форме не позднее 25-го числа месяца после квартала; бумажная не считается поданной.",
   "noteEn": "174(5) Tax Code: VAT return filed electronically by the 25th of the month after the quarter; a paper return counts as not filed."
  },
  {
   "id": "ru-ens",
   "country": "RU",
   "cat": "payroll",
   "requires": "staff",
   "ru": "Уведомление по взносам и НДФЛ (ЕНС)",
   "en": "Contributions and personal income tax notice (unified tax account)",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 25
   },
   "status": "unconfirmed",
   "source": "https://www.nalog.gov.ru/rn70/news/tax_doc_news/16480853/",
   "noteEn": "The rule (notice by the 25th, payment to the unified account by the 28th) appears only in accounting-service summaries. Keep unconfirmed."
  },
  {
   "id": "ru-profit",
   "country": "RU",
   "cat": "filing",
   "ru": "Налог на прибыль: годовая декларация",
   "en": "Profit tax: annual return",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": 3,
    "day": 25
   },
   "status": "reference",
   "source": "https://www.consultant.ru/law/podborki/srok_predstavleniya_deklaracii_po_nalogu_na_pribyl_za_god/",
   "noteRu": "П. 4 ст.",
   "noteEn": "Art."
  },
  {
   "id": "ru-fs",
   "country": "RU",
   "cat": "registry",
   "ru": "Годовая бухгалтерская отчётность (ГИР БО)",
   "en": "Annual financial statements (state register)",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 3,
    "days": 0
   },
   "status": "unconfirmed",
   "source": "https://www.nalog.gov.ru/rn03/news/activities_fts/12054105/",
   "noteRu": "Перенос с выходного на рабочий день.",
   "noteEn": "Weekend moves to next business day."
  },
  {
   "id": "kz-cit",
   "country": "KZ",
   "cat": "filing",
   "ru": "Декларация по корпоративному подоходному налогу (форма 110.00)",
   "en": "Corporate income tax return (form 110.00)",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 3,
    "days": 0
   },
   "status": "confirmed",
   "source": "https://www.gov.kz/memleket/entities/minfin/documents/details/998922?lang=ru",
   "noteRu": "Декларация по КПН (в календаре 2026 формы 100.00 и 110.00) подаётся не позднее 31 марта года после отчётного (ст. 359 НК).",
   "noteEn": "The corporate income tax return (forms 100.00 and 110.00 in the 2026 calendar) is due by 31 March of the year after the reporting year (art. 359 Tax Code)."
  },
  {
   "id": "kz-vat",
   "country": "KZ",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС: декларация (форма 300.00), квартал",
   "en": "VAT return (form 300.00), quarterly",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": 2,
    "day": 15
   },
   "status": "confirmed",
   "source": "https://www.gov.kz/memleket/entities/minfin/documents/details/998922?lang=ru",
   "noteRu": "Декларация по НДС (форма 300.00) подаётся не ранее 15-го числа месяца после квартала и не позднее 15-го числа второго месяца (ст. 505 НК); уплата не позднее 25-го числа второго месяца (ст.",
   "noteEn": "The VAT return (form 300.00) can be filed from the 15th of the month after the quarter and is due by the 15th of the second month (art. 505); payment is due by the 25th of the second month (art."
  },
  {
   "id": "kz-200",
   "country": "KZ",
   "cat": "payroll",
   "requires": "staff",
   "ru": "Декларация по ИПН и социальным платежам (форма 200.00), квартал",
   "en": "Personal income tax and social payments return (form 200.00), quarterly",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": 2,
    "day": 15
   },
   "status": "confirmed",
   "source": "https://www.gov.kz/memleket/entities/minfin/documents/details/998922?lang=ru",
   "noteRu": "Декларация 200.00 по ИПН и социальному налогу подаётся до 15-го числа второго месяца после отчётного периода (ст. 445, 562 НК).",
   "noteEn": "Form 200.00 (personal income tax and social tax) is due by the 15th of the second month after the period (arts. 445, 562)."
  },
  {
   "id": "us-1120",
   "country": "US",
   "cat": "filing",
   "ru": "Годовая декларация по налогу на прибыль (Form 1120)",
   "en": "Annual corporate tax return (Form 1120)",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": 4,
    "day": 15
   },
   "status": "confirmed",
   "source": "https://www.irs.gov/instructions/i1120",
   "noteRu": "Декларация по налогу на прибыль корпораций (форма 1120) подаётся до 15-го числа 4-го месяца после конца года (для календарного года 15 апреля). Автоматическое продление на 6 месяцев по форме 7004 (до 15 октября) продлевает только подачу, налог платится в основ",
   "noteEn": "Corporate income tax return (Form 1120) is due by the 15th day of the 4th month after year end (15 April for a calendar year). Form 7004 gives an automatic 6-month filing extension (to 15 October); it does not extend payment, tax is due at the original date."
  },
  {
   "id": "us-adv",
   "country": "US",
   "cat": "tax",
   "ru": "Авансовые платежи налога на прибыль",
   "en": "Corporate tax instalments",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": [
     -8,
     -6,
     -3,
     0
    ],
    "day": 15
   },
   "status": "confirmed",
   "source": "https://www.irs.gov/instructions/i1120",
   "noteRu": "Авансовые платежи корпоративного налога до 15-го числа 4-го, 6-го, 9-го и 12-го месяцев налогового года, если ожидаемый налог от 500 долларов. Платить нужно электронно.",
   "noteEn": "Corporate estimated tax instalments are due on the 15th day of the 4th, 6th, 9th and 12th months of the tax year when expected tax is $500 or more. Payment must be electronic."
  },
  {
   "id": "us-w2",
   "country": "US",
   "cat": "payroll",
   "requires": "staff",
   "ru": "Формы W-2 работникам",
   "en": "Forms W-2 to employees",
   "rule": {
    "kind": "fixed",
    "months": [
     1
    ],
    "day": 31
   },
   "status": "confirmed",
   "source": "https://www.irs.gov/businesses/small-businesses-self-employed/employment-tax-due-dates",
   "noteRu": "Формы W-2 выдаются сотрудникам и подаются в Службу социального обеспечения (с формой W-3) до 31 января.",
   "noteEn": "Forms W-2 go to employees and, with Form W-3, to the Social Security Administration by 31 January."
  },
  {
   "id": "us-sales",
   "country": "US",
   "cat": "vat",
   "requires": "vat",
   "ru": "Налог с продаж (по штатам)",
   "en": "Sales tax (by state)",
   "rule": {
    "kind": "rolling",
    "whenRu": "федерального НДС нет, налог с продаж в 45 штатах, срок зависит от штата",
    "whenEn": "no federal VAT; sales tax in 45 states, deadline depends on the state"
   },
   "status": "unconfirmed",
   "source": "https://taxsummaries.pwc.com/united-states/corporate/other-taxes"
  },
  {
   "id": "hk-prof",
   "country": "HK",
   "cat": "filing",
   "ru": "Декларация по налогу на прибыль (Profits Tax Return)",
   "en": "Profits Tax Return",
   "rule": {
    "kind": "rolling",
    "whenRu": "бланки выдаются в первый рабочий день апреля, срок подачи обычно месяц с даты выдачи, продления при подаче через налогового представителя для годов, закончившихся с 1 декабря по 31 марта",
    "whenEn": "forms are issued on the first working day of April, due usually within a month of issue, extensions via a tax representative for year ends from 1 December to 31 March"
   },
   "status": "reference",
   "source": "https://taxsummaries.pwc.com/hong-kong-sar/corporate/tax-administration",
   "noteEn": "Clarify: extension applies only with a tax representative."
  },
  {
   "id": "hk-pay",
   "country": "HK",
   "cat": "tax",
   "ru": "Уплата налога и предварительный налог",
   "en": "Tax payment and provisional tax",
   "rule": {
    "kind": "rolling",
    "whenRu": "двумя взносами в период примерно с ноября года выдачи декларации по апрель следующего года, даты указаны в уведомлении об оценке; предварительный налог засчитывается в итоговый",
    "whenEn": "two instalments roughly between November of the return issue year and April of the next year, dates are stated in the assessment notice; provisional tax is credited against the final tax"
   },
   "status": "reference",
   "source": "https://taxsummaries.pwc.com/hong-kong-sar/corporate/tax-administration",
   "noteEn": "Exact IRD dates not read."
  },
  {
   "id": "pl-cit",
   "country": "PL",
   "cat": "filing",
   "ru": "Годовая декларация CIT и уплата остатка",
   "en": "Annual CIT return and balance payment",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 3,
    "days": 0
   },
   "status": "confirmed",
   "source": "https://www.biznes.gov.pl/pl/portal/00251",
   "noteRu": "Годовая декларация CIT-8 подаётся и налог платится до конца 3-го месяца после года (для календарного года 31 марта), за вычетом уплаченных авансов.",
   "noteEn": "Annual CIT-8 return is filed and the balance paid by the end of the 3rd month after the year (31 March for a calendar year), net of advances paid."
  },
  {
   "id": "pl-adv",
   "country": "PL",
   "cat": "tax",
   "ru": "Авансы по налогу на прибыль (ежемесячно)",
   "en": "CIT advances (monthly)",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 20
   },
   "status": "confirmed",
   "source": "https://www.biznes.gov.pl/pl/portal/00251",
   "noteRu": "Ежемесячные авансы по CIT до 20-го числа следующего месяца, за последний месяц года до 20 января. Малые налогоплательщики и новые компании могут платить ежеквартально (до 20-го числа после квартала).",
   "noteEn": "Monthly CIT advances are due by the 20th of the following month, the last one by 20 January. Small taxpayers and new businesses may pay quarterly (by the 20th after the quarter)."
  },
  {
   "id": "pl-vat",
   "country": "PL",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС: файл JPK_V7 (месячный период)",
   "en": "VAT: JPK_V7 file (monthly period)",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 25
   },
   "status": "confirmed",
   "source": "https://podatki.gov.pl/podatki-firmowe/jednolity-plik-kontrolny/jpk_vat-z-deklaracja/jpk_vat-z-deklaracja",
   "noteRu": "Файл JPK_V7M (учёт и декларация НДС) подаётся до 25-го числа следующего месяца, налог платится в тот же срок. Квартальные плательщики (JPK_V7K) подают за первые два месяца квартала только учётную часть до 25-го, за квартал целиком до 25 апреля, июля, октября",
   "noteEn": "JPK_V7M (VAT records and return) is filed by the 25th of the following month; tax is paid by the same date. Quarterly filers (JPK_V7K) file only the records part for the first two months of a quarter by the 25th, and the full quarter by 25 April, July, October"
  },
  {
   "id": "cz-cit",
   "country": "CZ",
   "cat": "filing",
   "ru": "Декларация по налогу на прибыль (электронная подача)",
   "en": "Corporate income tax return (electronic filing)",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 4,
    "days": 1
   },
   "status": "confirmed",
   "source": "https://financnisprava.gov.cz/cs/dane/dane/dan-z-prijmu/pravnicke-osoby/obecne-informace",
   "noteRu": "Декларация по налогу на прибыль юрлиц: на бумаге через 3 месяца после конца периода (1 апреля), при электронной подаче через 4 месяца (1 мая, при выходных переносится). Налог платится в последний день срока подачи.",
   "noteEn": "Corporate income tax return: on paper 3 months after the period end (1 April), electronically 4 months (1 May, moved if a weekend or holiday). Tax is due on the last day of the filing period."
  },
  {
   "id": "cz-cit6",
   "country": "CZ",
   "cat": "filing",
   "ru": "Декларация по налогу на прибыль (аудит или консультант)",
   "en": "Corporate income tax return (audited or via adviser)",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 6,
    "days": 1
   },
   "status": "confirmed",
   "source": "https://financnisprava.gov.cz/cs/dane/dane/dan-z-prijmu/pravnicke-osoby/obecne-informace",
   "noteRu": "Срок 6 месяцев (1 июля) для компаний с обязательным аудитом и для деклараций, поданных через налогового консультанта (при условии, что в 3 месяца не подано). Налог платится в тот же день.",
   "noteEn": "A 6-month deadline (1 July) applies to companies with a statutory audit and to returns filed through a tax adviser (when not filed within 3 months). Tax is due the same day."
  },
  {
   "id": "cz-vat",
   "country": "CZ",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС и контрольная выписка (месячный период)",
   "en": "VAT and control statement (monthly period)",
   "rule": {
    "kind": "after",
    "base": "month",
    "months": 0,
    "days": 25
   },
   "status": "confirmed",
   "source": "https://financnisprava.gov.cz/cs/dane/dane/dan-z-pridane-hodnoty/kontrolni-hlaseni-dph/kdy",
   "noteRu": "Декларация по НДС и контрольное сообщение (kontrolní hlášení) подаются в течение 25 дней после периода, налог платится в тот же срок. У юрлиц контрольное сообщение всегда за календарный месяц, даже если НДС платится ежеквартально; у физлиц оно идёт с деклараци",
   "noteEn": "VAT return and control statement (kontrolní hlášení) are filed within 25 days after the period; tax is due the same date. For legal entities the control statement is always monthly, even if the VAT period is quarterly; natural persons file it with the return."
  },
  {
   "id": "nl-cit",
   "country": "NL",
   "cat": "filing",
   "ru": "Декларация по налогу на прибыль",
   "en": "Corporate income tax return",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 5,
    "days": 0
   },
   "status": "reference",
   "source": "https://business.gov.nl/finance-and-taxes/filing-tax-returns/filing-your-corporate-tax-return-vpb-in-the-netherlands/",
   "noteRu": "Декларация по налогу на прибыль подаётся до 1 июня при календарном годе (5 месяцев после конца года). Отсрочка обычно 5 месяцев, заявление подаётся до срока, ответ в течение 3 недель.",
   "noteEn": "Corporate tax return is due before 1 June for a calendar year (5 months after year end). The usual extension is 5 months; apply before the deadline, reply within 3 weeks."
  },
  {
   "id": "nl-vat",
   "country": "NL",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС (BTW): квартальная декларация и оплата",
   "en": "VAT (BTW): quarterly return and payment",
   "rule": {
    "kind": "after",
    "base": "quarter",
    "months": 1,
    "days": 0
   },
   "status": "confirmed",
   "source": "https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/uiterste-aangifte-en-betaaldatums",
   "noteRu": "Квартальная декларация по НДС (BTW) и оплата: до последнего дня месяца после квартала (Q4 до 31 января, Q1 до 30 апреля, Q2 до 31 июля, Q3 до 31 октября). Свой срок указан в письме налоговой.",
   "noteEn": "Quarterly BTW return and payment: by the last day of the month after the quarter (Q4 by 31 Jan, Q1 by 30 Apr, Q2 by 31 Jul, Q3 by 31 Oct). Your own date is in the tax office letter."
  },
  {
   "id": "gr-cit",
   "country": "GR",
   "cat": "filing",
   "ru": "Декларация по налогу на прибыль",
   "en": "Corporate income tax return",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 6,
    "days": 0
   },
   "status": "confirmed",
   "source": "https://www.aade.gr/en/income-tax-return-legal-persons-entities",
   "noteRu": "Декларация по налогу на прибыль юрлиц: до последнего рабочего дня 6-го месяца после конца года. При прекращении деятельности: в течение месяца.",
   "noteEn": "Corporate income tax return: by the last working day of the 6th month after year end. On cessation of business: within one month."
  },
  {
   "id": "gr-vat",
   "country": "GR",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС: декларация",
   "en": "VAT return",
   "rule": {
    "kind": "after",
    "base": "month",
    "months": 1,
    "days": 0
   },
   "status": "reference",
   "source": "https://mitos.gov.gr/index.php/%CE%94%CE%94:%CE%94%CE%AE%CE%BB%CF%89%CF%83%CE%B7_%CE%A6%CE%A0%CE%91",
   "noteRu": "Декларация по НДС: до последнего рабочего дня месяца после окончания периода. Период: месяц при двойной бухгалтерии, квартал при простой (начало деятельности до 31.12.2023).",
   "noteEn": "VAT return: by the last working day of the month after the period end. Period: monthly with double-entry books, quarterly with simple books (started by 31.12.2023)."
  },
  {
   "id": "rs-cit",
   "country": "RS",
   "cat": "filing",
   "ru": "Годовая декларация по налогу на прибыль",
   "en": "Annual corporate income tax return",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 0,
    "days": 180
   },
   "status": "confirmed",
   "source": "https://purs.gov.rs/kontakt/kontakt-centar/pitanja-i-odgovori.html",
   "noteRu": "Декларация ПДП по налогу на прибыль: через портал ePorezi в течение 180 дней после конца налогового периода.",
   "noteEn": "Corporate income tax return (PDP): filed on ePorezi within 180 days after the end of the tax period."
  },
  {
   "id": "rs-adv",
   "country": "RS",
   "cat": "tax",
   "ru": "Ежемесячные авансы по налогу на прибыль",
   "en": "Monthly CIT advances",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 15
   },
   "status": "unconfirmed",
   "source": "https://purs.gov.rs/kontakt/kontakt-centar/pitanja-i-odgovori.html",
   "noteRu": "Разницу по авансам доплачивают не позднее подачи декларации.",
   "noteEn": "Monthly corporate tax advances: check the date with your accountant. Any shortfall is paid no later than filing the return."
  },
  {
   "id": "rs-vat",
   "country": "RS",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС (ППП ПДВ): месячная декларация и оплата",
   "en": "VAT: monthly return and payment",
   "rule": {
    "kind": "after",
    "base": "month",
    "months": 0,
    "days": 15
   },
   "status": "confirmed",
   "source": "https://purs.gov.rs/pravna-lica/pdv/opste-o-pdv.html",
   "noteRu": "Декларация по НДС (ПППДВ) и оплата: в течение 15 дней после конца налогового периода (месяц), подаётся и при нулевом налоге.",
   "noteEn": "VAT return (PPPDV) and payment: within 15 days after the end of the tax period (month), filed even with no tax due."
  },
  {
   "id": "cn-cit",
   "country": "CN",
   "cat": "filing",
   "ru": "Годовой расчёт налога на прибыль (КПН)",
   "en": "Annual corporate income tax reconciliation",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 5,
    "days": 0
   },
   "status": "confirmed",
   "source": "https://fgk.chinatax.gov.cn/eng/c102962/c102967/c102997/c103003/c5245840/content.html",
   "noteRu": "Годовая декларация по налогу на прибыль подаётся в течение пяти месяцев после окончания года, то есть до 31 мая при календарном годе.",
   "noteEn": "The annual enterprise income tax return is filed within five months after year end, so by 31 May for a calendar year."
  },
  {
   "id": "cn-prov",
   "country": "CN",
   "cat": "tax",
   "ru": "Квартальная предоплата КПН",
   "en": "Quarterly CIT provisional filing",
   "rule": {
    "kind": "after",
    "base": "quarter",
    "months": 0,
    "days": 15
   },
   "status": "confirmed",
   "source": "https://www.chinatax.gov.cn/eng/c101276/c101278/c5099659/content.html",
   "noteRu": "Авансовая декларация по налогу на прибыль подаётся в течение 15 дней после окончания месяца или квартала.",
   "noteEn": "The prepayment return for enterprise income tax is filed within 15 days after the end of a month or quarter."
  },
  {
   "id": "cn-vat",
   "country": "CN",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС: ежемесячная декларация",
   "en": "VAT: monthly return",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 15
   },
   "status": "confirmed",
   "source": "https://fgk.chinatax.gov.cn/eng/c102962/c102967/c102997/c103000/c5245856/content.html",
   "noteRu": "При месячном или квартальном периоде декларация по НДС подаётся и налог уплачивается в течение 15 дней после конца периода.",
   "noteEn": "For a monthly or quarterly period the VAT return is filed and tax paid within 15 days after the period ends."
  },
  {
   "id": "am-cit",
   "country": "AM",
   "cat": "filing",
   "ru": "Декларация по налогу на прибыль",
   "en": "Profit tax return",
   "rule": {
    "kind": "fixed",
    "months": [
     4
    ],
    "day": 20
   },
   "status": "confirmed",
   "source": "https://www.arlis.am/en/acts/224990",
   "noteRu": "Расчёт налога на прибыль подаётся и налог уплачивается до 20 апреля года, следующего за налоговым годом (ст. 134, 136 Налогового кодекса).",
   "noteEn": "The profit tax calculation is filed and the tax paid by 20 April of the year following the tax year (Tax Code Art. 134, 136)."
  },
  {
   "id": "am-adv",
   "country": "AM",
   "cat": "tax",
   "ru": "Авансы по налогу на прибыль",
   "en": "Profit tax advance payments",
   "rule": {
    "kind": "fixed",
    "months": [
     3,
     6,
     9,
     12
    ],
    "day": 20
   },
   "status": "confirmed",
   "source": "https://www.arlis.am/en/acts/224990",
   "noteRu": "Авансы по налогу на прибыль до 20-го числа последнего месяца квартала: 20% налога прошлого года, но не менее 2% выручки прошлого квартала. Вновь зарегистрированные компании авансы в год регистрации не платят.",
   "noteEn": "Profit tax advances are due by the 20th of the last month of each quarter: 20% of last year's tax, but not less than 2% of last quarter's revenue. Newly registered companies pay no advances in the registration year."
  },
  {
   "id": "am-vat",
   "country": "AM",
   "cat": "vat",
   "requires": "vat",
   "ru": "НДС: декларация и оплата",
   "en": "VAT return and payment",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 20
   },
   "status": "confirmed",
   "source": "https://www.arlis.am/en/acts/224990",
   "noteRu": "Расчёт по НДС подаётся и налог уплачивается до 20-го числа месяца, следующего за отчётным периодом (ст. 75, 78).",
   "noteEn": "The VAT calculation is filed and tax paid by the 20th of the month following the reporting period (Art. 75, 78)."
  },
  {
   "id": "ae-ct-pay",
   "country": "AE",
   "cat": "tax",
   "ru": "Уплата корпоративного налога",
   "en": "Corporate tax payment",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 9,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "Уплата налога: тот же срок, 9 месяцев после конца периода. Подача и оплата не обязаны совпадать по времени, платить лучше заранее.",
   "noteEn": "Payment of the tax is due within the same nine months. Filing and paying need not happen together; pay early.",
   "source": "https://tax.gov.ae/en/media.centre/News/federal.tax.authority.urges.submission.of.corporate.tax.returns.and.settlement.of.corporate.tax.liabilities.within.nine.months.from.the.end.of.the.tax.period.aspx"
  },
  {
   "id": "ae-ct-reg",
   "country": "AE",
   "cat": "registry",
   "ru": "Регистрация по корпоративному налогу",
   "en": "Corporate tax registration",
   "rule": {
    "kind": "rolling",
    "whenRu": "в течение 3 месяцев с даты создания компании (для созданных с 1 марта 2024)",
    "whenEn": "within 3 months of incorporation (entities established from 1 March 2024)"
   },
   "status": "confirmed",
   "noteRu": "Регистрация резидента-юрлица: 3 месяца с даты создания; иностранное юрлицо, управляемое из ОАЭ: 3 месяца после конца финансового года; постоянное представительство нерезидента: 6 месяцев; штраф 10 000 AED.",
   "noteEn": "Resident juristic person: 3 months from incorporation; foreign entity managed in the UAE: 3 months after year end; non-resident PE: 6 months; penalty AED 10,000.",
   "source": "https://tax.gov.ae/en/media.centre/News/federal.tax.authority.issues.public.clarification.on.registration.timelines.for.taxable.persons.for.corporate.tax.aspx"
  },
  {
   "id": "ae-ct-nat",
   "country": "AE",
   "cat": "registry",
   "ru": "Регистрация по корпоративному налогу: предприниматели и физлица",
   "en": "Corporate tax registration: individuals and sole traders",
   "rule": {
    "kind": "fixed",
    "months": [
     3
    ],
    "day": 31
   },
   "status": "confirmed",
   "noteRu": "Если оборот в ОАЭ за календарный год больше 1 млн AED, регистрация до 31 марта следующего года.",
   "noteEn": "If UAE business turnover exceeds AED 1 million in a calendar year, register by 31 March of the next year.",
   "source": "https://tax.gov.ae/en/media.centre/News/federal.tax.authority.issues.public.clarification.on.registration.timelines.for.taxable.persons.for.corporate.tax.aspx"
  },
  {
   "id": "ae-vat-reg",
   "country": "AE",
   "cat": "registry",
   "ru": "Регистрация по НДС после превышения порога",
   "en": "VAT registration after the threshold is exceeded",
   "requires": "vat",
   "rule": {
    "kind": "rolling",
    "whenRu": "в течение 30 дней после превышения порога 375 000 AED",
    "whenEn": "within 30 days of exceeding the AED 375,000 threshold"
   },
   "status": "unconfirmed",
   "source": "https://tax.gov.ae/en/taxes/vat/vat.topics/registration.for.vat.aspx"
  },
  {
   "id": "ae-ubo",
   "country": "AE",
   "cat": "registry",
   "ru": "Изменения по бенефициарам (UBO)",
   "en": "Beneficial owner (UBO) changes",
   "rule": {
    "kind": "rolling",
    "whenRu": "в течение 15 дней после изменения",
    "whenEn": "within 15 days of a change"
   },
   "status": "unconfirmed",
   "noteRu": "Постановление Кабинета 109/2023 (с 16.11.2023), штрафы по 132/2023: 15 дней на уведомление регистратора и обновление внутреннего реестра. Не распространяется на ADGM и DIFC.",
   "noteEn": "Cabinet Resolution 109/2023 (in force 16 Nov 2023), penalties under 132/2023: 15 days to notify registrar and update internal register. Does not apply in ADGM/DIFC.",
   "source": "https://www.middleeastbriefing.com/news/uae-ubo-reporting-requirements-15-day-update-rules-explained/"
  },
  {
   "id": "ae-cbc-report",
   "country": "AE",
   "cat": "filing",
   "ru": "Отчёт по странам (CbCR) для международных групп",
   "en": "Country-by-Country report (CbCR) for multinational groups",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 12,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "Отчёт по странам (CbCR): не позднее 12 месяцев после последнего дня отчётного года группы; подаёт только материнская компания-резидент ОАЭ.",
   "noteEn": "CbC report due no later than 12 months after the last day of the group's reporting year; only a UAE-resident ultimate parent files.",
   "source": "https://mof.gov.ae/wp-content/uploads/2022/08/CabinetDecisionno44of2020onMultinationalCompanies.pdf"
  },
  {
   "id": "ae-cbc-notify",
   "country": "AE",
   "cat": "filing",
   "ru": "Уведомление о статусе в CbCR",
   "en": "CbCR notification",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 0,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "2).",
   "noteEn": "Notification that the entity is the reporting entity: no later than the last day of the reporting year (Art. 2).",
   "source": "https://mof.gov.ae/wp-content/uploads/2022/08/CabinetDecisionno44of2020onMultinationalCompanies.pdf"
  },
  {
   "id": "ae-tp-files",
   "country": "AE",
   "cat": "filing",
   "ru": "Мастер-файл и локальный файл (трансфертное ценообразование)",
   "en": "Master file and local file (transfer pricing)",
   "rule": {
    "kind": "rolling",
    "whenRu": "в течение 30 дней после запроса налогового органа (FTA)",
    "whenEn": "within 30 days of an FTA request"
   },
   "status": "reference",
   "noteRu": "Мастер-файл и локальный файл обязательны при выручке от 200 млн AED или группе от 3,15 млрд AED (подтверждено на mof.gov.ae).",
   "noteEn": "Master and local file required at AED 200m revenue or AED 3.15bn group revenue (confirmed on mof.gov.ae).",
   "source": "https://assets.kpmg.com/content/dam/kpmgsites/ae/pdf/transfer-pricing-compliance-in-the-uae.pdf.coredownload.inline.pdf"
  },
  {
   "id": "ae-tpdf",
   "country": "AE",
   "cat": "filing",
   "ru": "Форма раскрытия по трансфертному ценообразованию (TPDF)",
   "en": "Transfer pricing disclosure form (TPDF)",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 9,
    "days": 0
   },
   "status": "reference",
   "noteRu": "Форма раскрытия по трансфертному ценообразованию (TPDF) подаётся вместе с декларацией по налогу на прибыль, срок как у ae-ct.",
   "noteEn": "Transfer pricing disclosure form (TPDF) is filed with the corporate tax return; same deadline as ae-ct.",
   "source": "https://assets.kpmg.com/content/dam/kpmgsites/ae/pdf/transfer-pricing-compliance-in-the-uae.pdf.coredownload.inline.pdf"
  },
  {
   "id": "ae-wps",
   "country": "AE",
   "cat": "payroll",
   "ru": "Выплата зарплаты через систему WPS",
   "en": "Salary payment through WPS",
   "requires": "staff",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 1
   },
   "status": "confirmed",
   "noteRu": "Зарплата за прошлый месяц выплачивается через WPS не позже 1-го числа следующего месяца (Постановление MOHRE 340/2026, с 1.06.2026); соблюдением считается выплата не менее 85%. С 5-го дня блок новых разрешений, с 11-го штраф.",
   "noteEn": "Prior-month wages must be paid via WPS by the 1st of the next month (MOHRE Resolution 340/2026, from 1 Jun 2026); compliance means at least 85% paid. Day 5: new permits suspended; day 11: fine.",
   "source": "https://u.ae/en/information-and-services/jobs/sector-of-employment/employment-in-the-private-sector/payment-of-wages"
  },
  {
   "id": "ae-gpssa",
   "country": "AE",
   "cat": "payroll",
   "ru": "Взносы GPSSA за граждан стран Залива",
   "en": "GPSSA contributions for GCC nationals",
   "requires": "staff",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 15
   },
   "status": "unconfirmed",
   "source": "https://www.gpssa.gov.ae/pages/en/services/registration-gcc-nationals"
  },
  {
   "id": "ae-dmcc-audit",
   "country": "AE",
   "cat": "filing",
   "ru": "DMCC: заверенная финансовая отчётность",
   "en": "DMCC: audited financial statements",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 6,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "DMCC: заверенную отчётность загрузить в портал в течение 6 месяцев после конца финансового года (все компании, включая филиалы). Старые документы называют 90 и 180 дней.",
   "noteEn": "DMCC: upload audited statements to the member portal within 6 months after financial year end (all companies incl. branches).",
   "source": "https://dmcc.ae/hubfs/website%20support%20documents/Guidelines-Audited%20Financial%20Statements%20Submission.pdf?hsLang=en"
  },
  {
   "id": "ae-adgm-accounts",
   "country": "AE",
   "cat": "filing",
   "ru": "ADGM: годовая финансовая отчётность",
   "en": "ADGM: annual accounts",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 9,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "ADGM: годовая отчётность частных компаний и LLP подаётся в течение 9 месяцев после отчётной даты (ARD); у публичных 6 месяцев; продление по заявке до срока.",
   "noteEn": "ADGM: private companies and LLPs file annual accounts within 9 months of the ARD; public companies 6 months; extension must be requested before the deadline.",
   "source": "https://www.adgm.com/operating-in-adgm/obligations-of-adgm-registered-entities/annual-accounts"
  },
  {
   "id": "ae-difc-accounts",
   "country": "AE",
   "cat": "filing",
   "ru": "DIFC: годовая отчётность",
   "en": "DIFC: annual accounts",
   "rule": {
    "kind": "rolling",
    "whenRu": "срок уточнить в DIFC Registrar",
    "whenEn": "check with DIFC Registrar"
   },
   "status": "unconfirmed",
   "source": "https://www.difc.ae"
  },
  {
   "id": "ae-licence",
   "country": "AE",
   "cat": "registry",
   "ru": "Продление лицензии",
   "en": "Licence renewal",
   "rule": {
    "kind": "rolling",
    "whenRu": "ежегодно к дате окончания лицензии",
    "whenEn": "annually by licence expiry date"
   },
   "status": "unconfirmed",
   "noteRu": "Единого срока нет: у каждой зоны и эмирата своя дата (годовщина лицензии).",
   "noteEn": "No single date: each zone/emirate renews on the licence anniversary.",
   "source": "https://www.adgm.com/operating-in-adgm/monitoring-and-enforcement/late-filings-to-the-registrar"
  },
  {
   "id": "am-wh",
   "country": "AM",
   "cat": "payroll",
   "ru": "Подоходный налог с выплат работникам",
   "en": "Income tax on employee payments",
   "requires": "staff",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 20
   },
   "status": "confirmed",
   "noteRu": "Налоговый агент подаёт расчёт подоходного налога с выплат работникам и перечисляет налог до 20-го числа следующего месяца (ст. 156, 158).",
   "noteEn": "The tax agent files the income tax calculation on payments to staff and pays the tax by the 20th of the following month (Art. 156, 158).",
   "source": "https://www.arlis.am/en/acts/224990"
  },
  {
   "id": "am-eaeu",
   "country": "AM",
   "cat": "vat",
   "ru": "НДС при импорте из стран ЕАЭС",
   "en": "VAT on imports from EAEU countries",
   "requires": "vat",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 20
   },
   "status": "confirmed",
   "noteRu": "При ввозе товаров из стран ЕАЭС документы и НДС подаются и уплачиваются до 20-го числа месяца, следующего за месяцем ввоза (ст. 77).",
   "noteEn": "For goods imported from EAEU countries the documents and VAT are due by the 20th of the month following the month of import (Art. 77).",
   "source": "https://www.arlis.am/en/acts/224990"
  },
  {
   "id": "am-fs",
   "country": "AM",
   "cat": "registry",
   "ru": "Годовая финансовая отчётность",
   "en": "Annual financial statements",
   "rule": {
    "kind": "rolling",
    "whenRu": "срок годовой финотчётности проверить у бухгалтера",
    "whenEn": "check the annual financial statements deadline with your accountant"
   },
   "status": "unconfirmed",
   "noteEn": "The deadline for annual financial statements should be checked with your accountant.",
   "source": "https://www.arlis.am/hy/acts/63247"
  },
  {
   "id": "cn-iit-wh",
   "country": "CN",
   "cat": "payroll",
   "ru": "Удержанный подоходный налог с сотрудников",
   "en": "Individual income tax withheld from employees",
   "requires": "staff",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 15
   },
   "status": "confirmed",
   "noteRu": "Налог на доходы физлиц, удержанный с выплат работникам, перечисляется, а декларация удержания подаётся в течение 15 дней следующего месяца.",
   "noteEn": "Individual income tax withheld from payments to staff is remitted and the withholding return filed by the 15th of the following month.",
   "source": "https://fgk.chinatax.gov.cn/zcfgk/c100012/c5194838/content.html"
  },
  {
   "id": "cn-iit-annual",
   "country": "CN",
   "cat": "tax",
   "ru": "Годовой расчёт подоходного налога физлиц",
   "en": "Annual individual income tax reconciliation",
   "rule": {
    "kind": "fixed",
    "months": [
     6
    ],
    "day": 30
   },
   "status": "confirmed",
   "noteRu": "Годовой расчёт НДФЛ по совокупному доходу физлица проводится с 1 марта по 30 июня следующего года.",
   "noteEn": "The individual's annual income tax reconciliation on comprehensive income runs from 1 March to 30 June of the following year.",
   "source": "https://fgk.chinatax.gov.cn/zcfgk/c100011/c5238560/content.html"
  },
  {
   "id": "cn-samr",
   "country": "CN",
   "cat": "registry",
   "ru": "Годовая отчётность в SAMR",
   "en": "Annual report to SAMR",
   "rule": {
    "kind": "fixed",
    "months": [
     6
    ],
    "day": 30
   },
   "status": "reference",
   "noteRu": "Годовой отчёт компании в рыночный регулятор через национальную систему раскрытия подаётся с 1 января по 30 июня следующего года.",
   "noteEn": "The company's annual report to the market regulator through the national disclosure system is filed from 1 January to 30 June of the following year.",
   "source": "https://www.samr.gov.cn/zt/ndzt/2025n/sqxzjcgs/jcbz/art/2025/art_671ac865c7a9410e832c3b95a1c786f7.html"
  },
  {
   "id": "cn-rpt",
   "country": "CN",
   "cat": "filing",
   "ru": "Отчёт о сделках со связанными сторонами",
   "en": "Related-party transactions report",
   "rule": {
    "kind": "fixed",
    "months": [
     5
    ],
    "day": 31
   },
   "status": "unconfirmed",
   "noteRu": "Отчёт о сделках со связанными сторонами подаётся до 31 мая после декларации по налогу на прибыль.",
   "noteEn": "The related-party transactions report is filed by 31 May, after the income tax return.",
   "source": "http://qingdao.chinatax.gov.cn/xxgk2019/tztg/202603/t20260325_103321.html"
  },
  {
   "id": "cy-final",
   "country": "CY",
   "cat": "tax",
   "ru": "Окончательная доплата налога по самооценке",
   "en": "Final self-assessment tax balance",
   "rule": {
    "kind": "rolling",
    "whenRu": "до 2025 года включительно 1 августа следующего года, с налогового года 2026 до 31 января второго года после налогового",
    "whenEn": "up to tax year 2025: 1 August of the next year; from tax year 2026: 31 January of the second year after"
   },
   "status": "reference",
   "noteRu": "Окончательная доплата налога по самооценке: с года 2026 до 31 января второго года после налогового; до года 2025 включительно 1 августа следующего года (за 2025 до 01.08.2026).",
   "noteEn": "Final self-assessment balance: from tax year 2026 by 31 January of the second year after; up to tax year 2025 by 1 August of the following year (2025 balance by 1 Aug 2026).",
   "source": "https://taxsummaries.pwc.com/cyprus/corporate/tax-administration"
  },
  {
   "id": "cy-sdc-div",
   "country": "CY",
   "cat": "tax",
   "ru": "Специальный оборонный взнос с дивидендов",
   "en": "Special defence contribution on dividends",
   "rule": {
    "kind": "rolling",
    "whenRu": "до конца месяца, следующего за месяцем удержания",
    "whenEn": "by the end of the month after the month of withholding"
   },
   "status": "reference",
   "noteEn": "Official source not read.",
   "source": "https://cy.andersen.com/wp-content/uploads/2026/04/Tax-Calendar-2026.pdf"
  },
  {
   "id": "cy-sdc-foreign",
   "country": "CY",
   "cat": "tax",
   "ru": "Оборонный взнос и взнос ОМС с зарубежных дивидендов и процентов",
   "en": "Special defence and GHS contributions on foreign dividends and interest",
   "rule": {
    "kind": "fixed",
    "months": [
     6
    ],
    "day": 30
   },
   "status": "reference",
   "noteEn": "H2 date not stated in sources read.",
   "source": "https://cy.andersen.com/wp-content/uploads/2026/04/Tax-Calendar-2026.pdf"
  },
  {
   "id": "cy-paye",
   "country": "CY",
   "cat": "payroll",
   "ru": "Удержания с зарплаты (PAYE): отчёт и оплата",
   "en": "Payroll withholding (PAYE): return and payment",
   "requires": "staff",
   "rule": {
    "kind": "after",
    "base": "month",
    "months": 1,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "Работодатель подаёт ежемесячный отчёт об удержаниях и платит удержанный налог до конца месяца после месяца удержания.",
   "noteEn": "Employer files the monthly statement of deductions and pays withheld tax by the end of the month following the month of withholding.",
   "source": "https://www.businessincyprus.gov.cy/doing-business-in-cyprus/start-your-business/registering-for-income-tax-and-value-added-tax/"
  },
  {
   "id": "cy-si",
   "country": "CY",
   "cat": "payroll",
   "ru": "Взносы работодателя в соцстрахование",
   "en": "Employer social insurance contributions",
   "requires": "staff",
   "rule": {
    "kind": "after",
    "base": "month",
    "months": 1,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "Взносы работодателя в соцстрахование и фонды: до конца календарного месяца, следующего за месяцем взносов.",
   "noteEn": "Employer social insurance and fund contributions are due by the end of the calendar month following the month they relate to.",
   "source": "https://www.businessincyprus.gov.cy/social-insurance-registration-and-contributions/"
  },
  {
   "id": "cy-gesy",
   "country": "CY",
   "cat": "payroll",
   "ru": "Взносы в систему здравоохранения (ГЕСВ)",
   "en": "Health system (GESY) contributions",
   "requires": "staff",
   "rule": {
    "kind": "rolling",
    "whenRu": "срок проверить у бухгалтера (обычно вместе с соцстрахованием, конец следующего месяца)",
    "whenEn": "ask your accountant (usually paid with social insurance, end of the following month)"
   },
   "status": "unconfirmed",
   "noteEn": "Joint payment with social insurance on the same date appears only in secondary sources (accounts-os.com, IBCCS), not an official one.",
   "source": "https://www.businessincyprus.gov.cy/social-insurance-registration-and-contributions/"
  },
  {
   "id": "cy-td59",
   "country": "CY",
   "cat": "payroll",
   "ru": "Форма TD59 (зарплатные данные на новый год)",
   "en": "Form TD59 (payroll details for the new year)",
   "requires": "staff",
   "rule": {
    "kind": "rolling",
    "whenRu": "в начале налогового года работодатель собирает заполненные формы TD59 (1 января, срок не установлен)",
    "whenEn": "employer collects completed TD59 forms at the start of the tax year (from 1 January, no fixed date found)"
   },
   "status": "unconfirmed",
   "noteEn": "TD59 for tax year 2026 effective 1 January 2026, Greek only; the source gives no submission deadline.",
   "source": "https://eurofast.eu/cyprus-tax-year-2026-td59-form-now-available-for-payroll-updates/"
  },
  {
   "id": "cy-ir7",
   "country": "CY",
   "cat": "payroll",
   "ru": "Годовая декларация работодателя (IR7)",
   "en": "Employer annual return (IR7)",
   "requires": "staff",
   "rule": {
    "kind": "fixed",
    "months": [
     4
    ],
    "day": 30
   },
   "status": "confirmed",
   "noteRu": "Годовая декларация работодателя (IR7) до 30 апреля следующего года или в срок, назначенный комиссаром. Проверять текущее продление.",
   "noteEn": "Annual employer return (IR7) due 30 April of the following year or a date set by the Commissioner. Check the current extension.",
   "source": "https://www.businessincyprus.gov.cy/doing-business-in-cyprus/start-your-business/registering-for-income-tax-and-value-added-tax/"
  },
  {
   "id": "cy-fs",
   "country": "CY",
   "cat": "filing",
   "ru": "Годовая финансовая отчётность",
   "en": "Annual financial statements",
   "rule": {
    "kind": "rolling",
    "whenRu": "вместе с годовым отчётом регистратору: первая отчётность не позже 18 месяцев после регистрации, далее каждый календарный год",
    "whenEn": "filed with the annual return: first statements at most 18 months after incorporation, then at least once every calendar year"
   },
   "status": "confirmed",
   "noteRu": "К годовому отчёту прилагается финотчётность за прошлый год: отчёт о прибылях и убытках, баланс с подписью минимум двух директоров, примечания, при необходимости отчёт аудитора; по МСФО. Утверждается советом и общим собранием.",
   "noteEn": "Financial statements accompany the annual return: P&L, balance sheet signed by at least two directors, notes, auditor's report where required; IFRS. Approved by the board and AGM.",
   "source": "https://www.companies.gov.cy/en/business-entities/2-company/5-lifecycle/1-running-a-company/5-guidance/filing-annual-returns-and-accounts/how-do-i-file-an-annual-return"
  },
  {
   "id": "cy-ubo-confirm",
   "country": "CY",
   "cat": "registry",
   "ru": "Ежегодное подтверждение данных бенефициаров",
   "en": "Annual confirmation of beneficial owners",
   "rule": {
    "kind": "fixed",
    "months": [
     12
    ],
    "day": 31
   },
   "status": "reference",
   "noteRu": "Ежегодное подтверждение данных бенефициаров в реестре: окно с 1 октября по 31 декабря 2026 включительно, для всех компаний Cap. 113, SE и партнёрств, даже без изменений.",
   "noteEn": "Annual confirmation of beneficial owner data: window 1 October to 31 December 2026 inclusive, for all Cap. 113 companies, SEs and partnerships, even with no changes.",
   "source": "https://kpmg.com/cy/en/insights/tax-alerts/confirmation-of-beneficial-owners-details-in-the-beneficial-owners-register-system-for-the-year-2026.html"
  },
  {
   "id": "cy-ubo-init",
   "country": "CY",
   "cat": "registry",
   "ru": "Первичные сведения о бенефициарах",
   "en": "Initial beneficial owner filing",
   "rule": {
    "kind": "rolling",
    "whenRu": "первичные сведения о бенефициарах: в течение 90 дней с регистрации компании",
    "whenEn": "initial beneficial owner filing within 90 days of incorporation"
   },
   "status": "reference",
   "source": "https://kpmg.com/cy/en/insights/tax-alerts/confirmation-of-beneficial-owners-details-in-the-beneficial-owners-register-system-for-the-year-2026.html"
  },
  {
   "id": "cz-sh",
   "country": "CZ",
   "cat": "vat",
   "ru": "Сводное сообщение о поставках в ЕС (souhrnné hlášení)",
   "en": "EC Sales List (souhrnné hlášení)",
   "requires": "vat",
   "rule": {
    "kind": "after",
    "base": "month",
    "months": 0,
    "days": 25
   },
   "status": "confirmed",
   "noteRu": "Сводное сообщение (souhrnné hlášení) о поставках в страны ЕС подаётся в течение 25 дней после месяца; при поставках товаров всегда ежемесячно, только услуги можно в срок декларации (ежемесячно или ежеквартально).",
   "noteEn": "Summary report (souhrnné hlášení) on EU supplies is filed within 25 days after the month; always monthly if goods are supplied, services only may follow the VAT return period (monthly or quarterly).",
   "source": "https://financnisprava.gov.cz/cs/dane/dane/dan-z-pridane-hodnoty/informace-stanoviska-a-sdeleni/souhrnna-hlaseni/podavani-souhrnneho-hlaseni-od-roku-2010-a-dale"
  },
  {
   "id": "cz-citadv",
   "country": "CZ",
   "cat": "tax",
   "ru": "Авансы по налогу на прибыль",
   "en": "Corporate income tax advances",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": [
     -9,
     -6,
     -3,
     0
    ],
    "day": 15
   },
   "status": "confirmed",
   "noteRu": "Авансы по налогу на прибыль от последнего известного налога: до 30 000 крон не платятся; 30 000 - 150 000 крон 40% до 15-го числа 6-го и 12-го месяцев; свыше 150 000 крон по четверти до 15-го числа 3-го, 6-го, 9-го и 12-го месяцев периода.",
   "noteEn": "Corporate income tax advances based on the last known tax: none up to CZK 30,000; CZK 30,000 to 150,000: 40% by the 15th of the 6th and 12th months; above CZK 150,000: a quarter by the 15th of the 3rd, 6th, 9th and 12th months of the period.",
   "source": "https://financnisprava.gov.cz/cs/dane/dane/dan-z-prijmu/pravnicke-osoby/obecne-informace"
  },
  {
   "id": "cz-wht",
   "country": "CZ",
   "cat": "payroll",
   "ru": "Налог с зарплаты: перечисление",
   "en": "Payroll tax: remittance",
   "requires": "staff",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 20
   },
   "status": "unconfirmed",
   "source": "https://financnisprava.gov.cz/cs/dane/dane/dan-z-prijmu/fyzicke-osoby/obecne-informace/danovy-kalendar"
  },
  {
   "id": "cz-ssp",
   "country": "CZ",
   "cat": "payroll",
   "ru": "Взносы работодателя на соцстрахование",
   "en": "Employer social security contributions",
   "requires": "staff",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 20
   },
   "status": "reference",
   "noteRu": "Взносы работодателя на социальное страхование платятся до 20-го числа следующего месяца; отчёт о размере взносов подаётся в тот же срок.",
   "noteEn": "Employer social security contributions are due by the 20th of the following month; the contribution overview is filed by the same date.",
   "source": "https://mpsv.gov.cz/web/cz/socialni-pojisteni-v-roce-2023"
  },
  {
   "id": "cz-sbirka",
   "country": "CZ",
   "cat": "registry",
   "ru": "Сдача отчётности в сборник документов (sbírka listin)",
   "en": "Filing accounts in the Collection of Documents (sbírka listin)",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 12,
    "days": 0
   },
   "status": "reference",
   "noteRu": "Отчётность (и годовой отчёт) сдаётся в сборник документов (sbírka listin) в течение 30 дней после аудита и утверждения, но не позднее 12 месяцев после отчётной даты (для календарного года до 31 декабря следующего года).",
   "noteEn": "Financial statements (and annual report) are filed in the collection of documents (sbírka listin) within 30 days of audit and approval, and no later than 12 months after the balance sheet date (31 December of the following year for a calendar year).",
   "source": "https://www.zakonyprolidi.cz/cs/1991-563"
  },
  {
   "id": "de-zm",
   "country": "DE",
   "cat": "vat",
   "ru": "Сводная декларация по поставкам в ЕС (Zusammenfassende Meldung)",
   "en": "EC Sales List (Zusammenfassende Meldung)",
   "requires": "vat",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 25
   },
   "status": "confirmed",
   "noteRu": "Сводная декларация (Zusammenfassende Meldung) по поставкам в ЕС: до 25-го числа после месяца; поквартально, если база за текущий и четыре прошлых квартала не более 50 000 евро (тогда 25-е после квартала).",
   "noteEn": "NEW. The Zusammenfassende Meldung for EU supplies is due by the 25th after the month; quarterly (25th after the quarter) if the base in the current and four prior quarters is at most EUR 50,000.",
   "source": "https://www.gesetze-im-internet.de/ustg_1980/__18a.html"
  },
  {
   "id": "de-erkl-adv",
   "country": "DE",
   "cat": "filing",
   "ru": "Годовые декларации через налогового консультанта",
   "en": "Annual returns prepared by a tax adviser",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 14,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "Если декларации готовит налоговый консультант: до конца февраля второго года после налогового периода (14 месяцев после конца календарного года).",
   "noteEn": "NEW. If a tax adviser prepares the returns: by the end of February of the second year after the tax year (14 months after calendar year end).",
   "source": "https://www.gesetze-im-internet.de/ao_1977/__149.html"
  },
  {
   "id": "de-sv",
   "country": "DE",
   "cat": "payroll",
   "ru": "Взносы на социальное страхование за сотрудников",
   "en": "Social insurance contributions for employees",
   "requires": "staff",
   "rule": {
    "kind": "rolling",
    "whenRu": "третий с конца банковский рабочий день месяца",
    "whenEn": "third-to-last bank working day of the month"
   },
   "status": "confirmed",
   "noteRu": "Взносы на социальное страхование за сотрудников: в ожидаемом размере в третий с конца банковский рабочий день месяца; остаток в тот же день следующего месяца.",
   "noteEn": "NEW. Social insurance contributions for employees are due in the expected amount on the third-to-last bank working day of the month; any remainder on the same day of the next month.",
   "source": "https://www.gesetze-im-internet.de/sgb_4/__23.html"
  },
  {
   "id": "de-oss",
   "country": "DE",
   "cat": "vat",
   "ru": "НДС: декларация OSS (Union)",
   "en": "VAT: OSS return (Union scheme)",
   "requires": "vat",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": 1,
    "day": 31
   },
   "status": "confirmed",
   "noteRu": "Декларация OSS (Union) и уплата: в течение месяца после окончания квартала, налог до последнего дня следующего месяца.",
   "noteEn": "NEW. The OSS (Union scheme) return and payment are due within one month after the quarter, tax by the last day of the following month.",
   "source": "https://www.gesetze-im-internet.de/ustg_1980/__18j.html"
  },
  {
   "id": "de-ebilanz",
   "country": "DE",
   "cat": "filing",
   "ru": "E-Bilanz: электронный баланс для налоговой",
   "en": "E-Bilanz: electronic balance sheet for the tax office",
   "rule": {
    "kind": "rolling",
    "whenRu": "вместе с годовой налоговой декларацией",
    "whenEn": "together with the annual tax return"
   },
   "status": "unconfirmed",
   "noteEn": "NEW. The E-Bilanz (balance sheet and P&L in electronic format, section 5b EStG) is submitted electronically via ELSTER; no separate deadline in the texts read, the link to the return deadline is not confirmed.",
   "source": "https://www.gesetze-im-internet.de/estg/__5b.html"
  },
  {
   "id": "ee-oss",
   "country": "EE",
   "cat": "vat",
   "ru": "НДС: декларация OSS (продажи частным лицам в ЕС)",
   "en": "VAT: OSS return (sales to consumers in the EU)",
   "requires": "vat",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": 1,
    "day": 31
   },
   "status": "confirmed",
   "noteRu": "Декларация OSS по НДС при продажах частным лицам в ЕС и оплата: до последнего дня месяца после квартала (30 апреля, 31 июля, 31 октября, 31 января).",
   "noteEn": "NEW. The OSS VAT return and payment for B2C sales in the EU are due by the last day of the month after the quarter (30 April, 31 July, 31 October, 31 January).",
   "source": "https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/special-schemes-e-commerce-and-services"
  },
  {
   "id": "ee-vatreg",
   "country": "EE",
   "cat": "registry",
   "ru": "Регистрация плательщиком НДС после превышения порога",
   "en": "VAT registration after the threshold is exceeded",
   "requires": "vat",
   "rule": {
    "kind": "rolling",
    "whenRu": "в течение 3 рабочих дней после превышения оборота 40 000 евро",
    "whenEn": "within 3 working days after turnover exceeds EUR 40,000"
   },
   "status": "confirmed",
   "noteRu": "Регистрация плательщиком НДС обязательна при обороте с местом поставки в Эстонии свыше 40 000 евро за календарный год; заявление подаётся в течение 3 рабочих дней.",
   "noteEn": "NEW. VAT registration is mandatory once turnover with Estonia as place of supply exceeds EUR 40,000 in a calendar year; apply within 3 working days.",
   "source": "https://emta.ee/en/business-client/taxes-and-payment/value-added-tax/registration-vat-payer/obligation-register-taxable-person"
  },
  {
   "id": "gb-ct-inst",
   "country": "GB",
   "cat": "tax",
   "ru": "Квартальные авансы по корпоративному налогу (крупные компании)",
   "en": "Corporation Tax quarterly instalments (large companies)",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": [
     -5,
     -2,
     1,
     4
    ],
    "day": 14
   },
   "status": "confirmed",
   "noteRu": "Крупные компании (прибыль в годовом выражении от 1,5 до 20 млн фунтов) платят 4 равными взносами: 6 мес. 13 дн.",
   "noteEn": "Large companies (annualised profits GBP 1.5m to 20m) pay 4 equal instalments: 6 months 13 days after period start, then every 3 months (last 3 months 14 days after period end). 2026 example: 14 July, 14 October, 14 January, 14 April.",
   "source": "https://www.gov.uk/guidance/corporation-tax-paying-in-instalments"
  },
  {
   "id": "gb-ct-inst-vl",
   "country": "GB",
   "cat": "tax",
   "ru": "Квартальные авансы по корпоративному налогу (очень крупные компании)",
   "en": "Corporation Tax quarterly instalments (very large companies)",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": [
     -9,
     -6,
     -3,
     0
    ],
    "day": 14
   },
   "status": "confirmed",
   "noteRu": "Очень крупные компании (прибыль свыше 20 млн фунтов): 4 взноса, первый через 2 мес. 13 дн.",
   "noteEn": "Very large companies (profits over GBP 20m): 4 instalments, first 2 months 13 days after period start, then every 3 months. Calendar-year example: 14 March, 14 June, 14 September, 14 December (all inside the year).",
   "source": "https://www.gov.uk/guidance/pay-corporation-tax-if-youre-a-very-large-company"
  },
  {
   "id": "gb-p11d",
   "country": "GB",
   "cat": "payroll",
   "ru": "Форма P11D: льготы сотрудникам",
   "en": "Form P11D: employee benefits",
   "requires": "staff",
   "rule": {
    "kind": "fixed",
    "months": [
     7
    ],
    "day": 6
   },
   "status": "confirmed",
   "noteRu": "Формы P11D и P11D(b) по расходам и льготам за налоговый год (до 5 апреля) подаются до 6 июля.",
   "noteEn": "Forms P11D and P11D(b) for benefits and expenses of the tax year (ending 5 April) are due by 6 July.",
   "source": "https://www.gov.uk/guidance/how-to-complete-forms-p11d-and-p11db"
  },
  {
   "id": "gb-class1a",
   "country": "GB",
   "cat": "payroll",
   "ru": "Взнос Class 1A NICs за льготы",
   "en": "Class 1A NICs on benefits",
   "requires": "staff",
   "rule": {
    "kind": "fixed",
    "months": [
     7
    ],
    "day": 22
   },
   "status": "confirmed",
   "noteRu": "Взнос Class 1A NIC с льгот: электронно до 22 июля (деньги должны дойти), чеком до 19 июля. Просрочка: проценты и штраф 5% при неуплате 30 дней.",
   "noteEn": "Class 1A NICs on benefits: 22 July if paid electronically (cleared funds), 19 July by cheque. Late payment: interest and a 5% penalty if unpaid 30 days.",
   "source": "https://www.gov.uk/government/publications/cwg5-class-1a-national-insurance-contributions-on-benefits-in-kind/2026-class-1a-national-insurance-contributions-on-benefits-in-kind-termination-payments-and-sporting-testimonial-payments"
  },
  {
   "id": "gb-p60",
   "country": "GB",
   "cat": "payroll",
   "ru": "Выдача форм P60 сотрудникам",
   "en": "Issue P60 forms to employees",
   "requires": "staff",
   "rule": {
    "kind": "fixed",
    "months": [
     5
    ],
    "day": 31
   },
   "status": "confirmed",
   "noteRu": "P60 выдаётся работникам, работающим на 5 апреля, до 31 мая.",
   "noteEn": "P60 must be given to employees by 31 May.",
   "source": "https://www.gov.uk/payroll-annual-reporting/give-employees-p60-form"
  },
  {
   "id": "gb-rti-final",
   "country": "GB",
   "cat": "payroll",
   "ru": "Итоговый отчёт RTI за год",
   "en": "Final RTI submission for the year",
   "requires": "staff",
   "rule": {
    "kind": "rolling",
    "whenRu": "итоговый отчёт года (FPS с отметкой) не позже дня последней выплаты зарплаты за налоговый год; крайний срок 19 апреля",
    "whenEn": "final payroll report (FPS with the final-submission indicator) on or before the last payday of the tax year; backstop 19 April"
   },
   "status": "unconfirmed",
   "noteEn": "No separate annual RTI date beyond the last payday was read.",
   "source": "https://www.gov.uk/payroll-annual-reporting/send-final-payroll-report"
  },
  {
   "id": "gb-vat-mtd",
   "country": "GB",
   "cat": "vat",
   "ru": "НДС: цифровой учёт (Making Tax Digital)",
   "en": "VAT: Making Tax Digital",
   "requires": "vat",
   "rule": {
    "kind": "rolling",
    "whenRu": "все плательщики НДС ведут записи и подают декларации через совместимое ПО (MTD), срок как у gb-vat",
    "whenEn": "all VAT-registered businesses keep digital records and file via compatible software (MTD), same deadline as gb-vat"
   },
   "status": "confirmed",
   "noteRu": "Самостоятельная регистрация закрыта, HMRC подключает автоматически.",
   "noteEn": "Self sign-up is closed; HMRC enrols automatically.",
   "source": "https://www.gov.uk/government/collections/making-tax-digital-for-vat"
  },
  {
   "id": "gr-efka",
   "country": "GR",
   "cat": "payroll",
   "ru": "Ведомость APD и взносы e-EFKA",
   "en": "APD statement and e-EFKA contributions",
   "requires": "staff",
   "rule": {
    "kind": "after",
    "base": "month",
    "months": 1,
    "days": 0
   },
   "status": "reference",
   "noteRu": "Ведомость APD по работникам и взносам e-EFKA: до последнего дня месяца после месяца работы.",
   "noteEn": "Employer APD statement for e-EFKA: by the last day of the month after the month of employment.",
   "source": "https://ypergasias.gov.gr/en/social-security/insured-persons/insurance-contributions/"
  },
  {
   "id": "gr-adv",
   "country": "GR",
   "cat": "tax",
   "ru": "Аванс по налогу на прибыль",
   "en": "Corporate income tax advance",
   "rule": {
    "kind": "rolling",
    "whenRu": "аванс по налогу на прибыль вместе с первым платежом по декларации, размер проверить у бухгалтера",
    "whenEn": "advance corporate tax with the return payment, check the amount with your accountant"
   },
   "status": "unconfirmed",
   "noteRu": "Аванс по налогу на прибыль: размер и срок уточнять у бухгалтера.",
   "noteEn": "Advance corporate tax: check the amount and date with your accountant.",
   "source": "https://www.aade.gr/en/income-tax-return-legal-persons-entities"
  },
  {
   "id": "gr-cit-pay",
   "country": "GR",
   "cat": "tax",
   "ru": "Оплата налога по декларации",
   "en": "Payment of tax per return",
   "rule": {
    "kind": "rolling",
    "whenRu": "оплата налога по декларации рассрочкой, график уточнить у бухгалтера",
    "whenEn": "tax per the return is paid in instalments, check the schedule with your accountant"
   },
   "status": "unconfirmed",
   "noteEn": "Payment of tax per the return: check the schedule with your accountant.",
   "source": "https://www.aade.gr/en/income-tax-return-legal-persons-entities"
  },
  {
   "id": "hk-bes-N",
   "country": "HK",
   "cat": "filing",
   "ru": "Декларация по налогу на прибыль: код N (год заканчивается с 1 апреля по 30 ноября)",
   "en": "Profits Tax Return: code N (year end 1 April to 30 November)",
   "rule": {
    "kind": "rolling",
    "whenRu": "код N (конец года с 1 апреля по 30 ноября): без продления, срок один месяц с даты выдачи",
    "whenEn": "code N (year end 1 April to 30 November): no extension, one month from issue"
   },
   "status": "unconfirmed",
   "source": "https://www.ird.gov.hk/eng/ese/bes.htm"
  },
  {
   "id": "hk-bes-DM",
   "country": "HK",
   "cat": "filing",
   "ru": "Декларация по налогу на прибыль: коды D и M (год заканчивается с 1 декабря по 31 марта)",
   "en": "Profits Tax Return: codes D and M (year end 1 December to 31 March)",
   "rule": {
    "kind": "rolling",
    "whenRu": "коды D (конец года в декабре) и M (с января по март): срок продлевается циркуляром IRD каждый год, при электронной подаче и представителе; даты менялись по годам (D: около середины августа, дальше переносилась)",
    "whenEn": "codes D (December year end) and M (January to March): extended each year by IRD circular for represented e-filers; dates vary by year (D: around mid-August, later moved)"
   },
   "status": "unconfirmed",
   "source": "https://www.ird.gov.hk/eng/ese/bes.htm"
  },
  {
   "id": "hk-efile",
   "country": "HK",
   "cat": "filing",
   "ru": "Электронная подача декларации",
   "en": "Electronic filing of the return",
   "rule": {
    "kind": "rolling",
    "whenRu": "электронная подача декларации добровольна с 1 апреля 2023; с 2025/26 обязательна для отдельных компаний групп MNE (GloBE, HKMTT); дополнительные формы только электронно",
    "whenEn": "e-filing voluntary since 1 April 2023; from 2025/26 mandatory for applicable MNE group entities (GloBE, HKMTT); supplementary forms filed electronically"
   },
   "status": "reference",
   "noteEn": "New item.",
   "source": "https://taxsummaries.pwc.com/hong-kong-sar/corporate/tax-administration"
  },
  {
   "id": "hk-ret",
   "country": "HK",
   "cat": "payroll",
   "ru": "Отчёт работодателя (Employer's Return, BIR56A)",
   "en": "Employer's Return (BIR56A)",
   "requires": "staff",
   "rule": {
    "kind": "rolling",
    "whenRu": "бланк BIR56A выдаётся в первый рабочий день апреля, подать вместе с IR56B в течение 1 месяца со дня выдачи (обычно до начала мая)",
    "whenEn": "Form BIR56A is issued on the first working day of April; file it with the IR56B forms within 1 month of the issue date (usually early May)"
   },
   "status": "confirmed",
   "noteEn": "A fixed date does not fit, the due date floats with the issue date.",
   "source": "https://www.ird.gov.hk/eng/tax/ere.htm"
  },
  {
   "id": "hk-mpf",
   "country": "HK",
   "cat": "payroll",
   "ru": "Взносы в пенсионный фонд MPF",
   "en": "MPF contributions",
   "requires": "staff",
   "rule": {
    "kind": "rolling",
    "whenRu": "взносы за месяц платятся не позже «дня взноса» (contribution day), около 10-го числа следующего месяца; точный календарь публикует MPFA",
    "whenEn": "monthly contributions are due by the contribution day, around the 10th of the following month; MPFA publishes the exact calendar"
   },
   "status": "confirmed",
   "source": "https://www.mpfa.org.hk/en/info-centre/press-releases/20010719"
  },
  {
   "id": "hk-ar",
   "country": "HK",
   "cat": "registry",
   "ru": "Годовой отчёт компании (Annual Return)",
   "en": "Company Annual Return",
   "rule": {
    "kind": "rolling",
    "whenRu": "в течение 42 дней после годовщины создания компании",
    "whenEn": "within 42 days after the company's incorporation anniversary"
   },
   "status": "confirmed",
   "noteRu": "Частная компания подаёт NAR1 в течение 42 дней после годовщины регистрации, не после конца финансового года; продлить нельзя. Сбор 105 HKD, при опоздании 870 и выше.",
   "noteEn": "A private company files NAR1 within 42 days after the incorporation anniversary, not the fiscal year end; no extension. Fee HKD 105, late HKD 870 and up.",
   "source": "https://www.cr.gov.hk/en/compliance/annual-return/private-company.htm"
  },
  {
   "id": "hk-br",
   "country": "HK",
   "cat": "registry",
   "ru": "Продление Business Registration",
   "en": "Business Registration renewal",
   "rule": {
    "kind": "rolling",
    "whenRu": "продлевается ежегодно или раз в три года, уведомление приходит в середине месяца перед началом нового срока",
    "whenEn": "renewed every year or every 3 years, the demand note arrives mid-month before the new certificate starts"
   },
   "status": "unconfirmed",
   "noteEn": "Read: the demand note arrives about mid-month before the new certificate starts; if missing, notify in writing within 1 month of expiry.",
   "source": "https://www.ird.gov.hk/eng/tax/bre_rbr.htm"
  },
  {
   "id": "hk-scr",
   "country": "HK",
   "cat": "registry",
   "ru": "Реестр значимых контролёров (SCR)",
   "en": "Significant Controllers Register (SCR)",
   "rule": {
    "kind": "rolling",
    "whenRu": "запись в реестр в течение 7 дней после того, как компании стало известно о значимом контролёре; изменения вносятся в течение 7 дней; место ведения реестра: уведомление NR2 в течение 15 дней",
    "whenEn": "enter particulars within 7 days of the company learning of a significant controller; changes within 7 days; NR2 within 15 days of first keeping or changing the register location"
   },
   "status": "confirmed",
   "noteRu": "Годовой срок не найден. Реестр ведут компании, кроме листинговых; подавать в Registry не нужно.",
   "noteEn": "From the Companies Registry guideline (PDF text extracted): 7 days to enter and to update, 15 days for NR2 on a change of register location (also on cr.gov.hk/en/legislation/scr/faq.htm). No annual deadline found.",
   "source": "https://www.cr.gov.hk/en/publications/docs/Guidelines_scr_e.pdf"
  },
  {
   "id": "hk-scr-notice",
   "country": "HK",
   "cat": "registry",
   "ru": "Уведомление лицу о подозрении на значимого контролёра",
   "en": "Notice to a suspected significant controller",
   "rule": {
    "kind": "rolling",
    "whenRu": "уведомление лицу о подозрении на значимого контролёра в течение 7 дней после появления сведений; адресат отвечает в течение 1 месяца",
    "whenEn": "notice to a suspected significant controller within 7 days of the company learning; the recipient replies within 1 month"
   },
   "status": "confirmed",
   "noteEn": "New item.",
   "source": "https://www.cr.gov.hk/en/legislation/scr/faq.htm"
  },
  {
   "id": "kz-adv",
   "country": "KZ",
   "cat": "tax",
   "ru": "Авансовые платежи по КПН",
   "en": "Corporate income tax advance payments",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 25
   },
   "status": "confirmed",
   "noteRu": "Авансовые платежи по КПН уплачиваются не позднее 25-го числа каждого месяца (п. 5 ст.",
   "noteEn": "NEW. Corporate income tax advance payments are due by the 25th of each month (art.",
   "source": "https://www.gov.kz/memleket/entities/minfin/documents/details/998922?lang=ru"
  },
  {
   "id": "kz-cit-pay",
   "country": "KZ",
   "cat": "tax",
   "ru": "Доплата КПН по итогам года",
   "en": "Corporate income tax year-end balance",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 3,
    "days": 10
   },
   "status": "confirmed",
   "noteRu": "Доплата КПН по итогам года: через 10 календарных дней после срока подачи декларации, то есть до 10 апреля.",
   "noteEn": "NEW. Year-end corporate income tax is paid 10 calendar days after the return deadline, that is by 10 April.",
   "source": "https://www.gov.kz/memleket/entities/minfin/documents/details/998922?lang=ru"
  },
  {
   "id": "kz-vat-pay",
   "country": "KZ",
   "cat": "vat",
   "ru": "Уплата НДС",
   "en": "VAT payment",
   "requires": "vat",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": 2,
    "day": 25
   },
   "status": "confirmed",
   "noteRu": "Уплата НДС: не позднее 25-го числа второго месяца после квартала (ст. 506 НК).",
   "noteEn": "NEW. VAT is paid by the 25th of the second month after the quarter (art.",
   "source": "https://www.gov.kz/memleket/entities/minfin/documents/details/998922?lang=ru"
  },
  {
   "id": "kz-910",
   "country": "KZ",
   "cat": "filing",
   "ru": "Декларация 910.00 (упрощённая)",
   "en": "Simplified return 910.00",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": 2,
    "day": 15
   },
   "status": "confirmed",
   "noteRu": "Декларация 910.00 при упрощённой декларации: до 15-го числа второго месяца после полугодия (ст. 727 НК), налог до 25-го числа.",
   "noteEn": "NEW. Form 910.00 for the simplified regime: due by the 15th of the second month after the half-year (art.",
   "source": "https://www.gov.kz/memleket/entities/minfin/documents/details/998922?lang=ru"
  },
  {
   "id": "kz-700",
   "country": "KZ",
   "cat": "filing",
   "ru": "Декларация 700.00: транспорт, земля, имущество",
   "en": "Return 700.00: vehicles, land, property",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 3,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "Декларация 700.00 по транспорту, земле и имуществу: до 31 марта года после отчётного; уплата через 10 календарных дней.",
   "noteEn": "NEW. Form 700.00 for vehicle, land and property tax: due by 31 March of the following year; payment 10 calendar days later.",
   "source": "https://www.gov.kz/memleket/entities/minfin/documents/details/998922?lang=ru"
  },
  {
   "id": "nl-vat-m",
   "country": "NL",
   "cat": "vat",
   "ru": "НДС (BTW): месячная декларация и оплата",
   "en": "VAT (BTW): monthly return and payment",
   "requires": "vat",
   "rule": {
    "kind": "after",
    "base": "month",
    "months": 1,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "Месячная декларация по НДС и оплата: до последнего дня следующего месяца.",
   "noteEn": "Monthly BTW return and payment: by the last day of the following month.",
   "source": "https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/uiterste-aangifte-en-betaaldatums"
  },
  {
   "id": "nl-vat-y",
   "country": "NL",
   "cat": "vat",
   "ru": "НДС: годовая декларация",
   "en": "VAT: annual return",
   "requires": "vat",
   "rule": {
    "kind": "fixed",
    "months": [
     3
    ],
    "day": 31
   },
   "status": "confirmed",
   "noteRu": "Годовая декларация по НДС за прошлый год: до 31 марта.",
   "noteEn": "Annual BTW return for the previous year: by 31 March.",
   "source": "https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/uiterste-aangifte-en-betaaldatums"
  },
  {
   "id": "nl-kvk",
   "country": "NL",
   "cat": "registry",
   "ru": "Публикация годовой отчётности в KvK",
   "en": "Filing annual accounts with the KvK",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 7,
    "days": 8
   },
   "status": "reference",
   "noteRu": "Публикация годовой отчётности BV в KvK: 5 месяцев на составление, 2 месяца на утверждение, затем 8 дней на подачу (8 августа при календарном годе). Не позднее 12 месяцев после конца года; отсрочки подачи нет.",
   "noteEn": "BV annual accounts filing with KvK: 5 months to draw up, 2 months to adopt, then 8 days to file (8 August for a calendar year). At most 12 months after year end; no extension for filing.",
   "source": "https://www.kvk.nl/en/filing/when-do-i-have-to-file-my-annual-accounts/"
  },
  {
   "id": "nl-payroll",
   "country": "NL",
   "cat": "payroll",
   "ru": "Удержания с зарплаты (loonheffingen)",
   "en": "Payroll tax (loonheffingen)",
   "requires": "staff",
   "rule": {
    "kind": "rolling",
    "whenRu": "по дате в письме налоговой (aangiftebrief loonheffingen), отдельно на каждый период",
    "whenEn": "by the date in the tax office payroll letter (aangiftebrief loonheffingen), per period"
   },
   "status": "confirmed",
   "noteRu": "Декларация и оплата удержаний с зарплаты (loonheffingen): периоды месяц или 4 недели, срок указан в письме налоговой на год. Нулевая декларация подаётся и без выплат.",
   "noteEn": "Payroll tax return and payment (loonheffingen): monthly or four-weekly periods, the date is in the annual tax office letter. A nil return is filed even with no wages.",
   "source": "https://stichtingenvereniging.belastingdienst.nl/aangifte/aangifte-loonheffingen/loonheffingen-aangeven-en-betalen/"
  },
  {
   "id": "nl-icp",
   "country": "NL",
   "cat": "vat",
   "ru": "Отчёт ICP о поставках в ЕС",
   "en": "ICP return on EU supplies",
   "requires": "vat",
   "rule": {
    "kind": "rolling",
    "whenRu": "срок указан вверху формы ICP: ежемесячно или поквартально",
    "whenEn": "the date is shown at the top of the ICP form: monthly or quarterly"
   },
   "status": "unconfirmed",
   "noteRu": "Отчёт ICP о поставках товаров в ЕС: ежемесячно, поквартально при поставках до 50 000 евро в квартал; точный срок указан в форме.",
   "noteEn": "ICP return for goods supplied to the EU: monthly, or quarterly if supplies stay under EUR 50,000 per quarter; the exact date is on the form.",
   "source": "https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/internationaal/btw_voor_buitenlandse_ondernemers/btw_aangifte_doen_en_betalen/aangifte_doen/opgaaf_icp/opgaaf_intracommunautaire_prestaties"
  },
  {
   "id": "pl-zus",
   "country": "PL",
   "cat": "payroll",
   "ru": "Взносы ZUS и расчётные документы",
   "en": "ZUS contributions and settlement documents",
   "requires": "staff",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 15
   },
   "status": "confirmed",
   "noteRu": "Страховые взносы ZUS и расчётные документы: юридические лица (в том числе sp.",
   "noteEn": "ZUS contributions and settlement documents: legal entities (including sp. z o.o.) by the 15th of the following month; sole traders and partnerships without legal personality by the 20th; budget units by the 5th.",
   "source": "https://www.zus.pl/en/firmy/rozliczenia-z-zus/dokumenty-rozliczeniowe/termin-skladania-dokumentow-i-oplacania-skladek"
  },
  {
   "id": "pl-pit4r",
   "country": "PL",
   "cat": "payroll",
   "ru": "PIT-4R и PIT-11: годовые данные работодателя",
   "en": "PIT-4R and PIT-11: employer annual data",
   "requires": "staff",
   "rule": {
    "kind": "fixed",
    "months": [
     1
    ],
    "day": 31
   },
   "status": "confirmed",
   "noteRu": "Годовая декларация работодателя PIT-4R и справки PIT-11 в налоговую инспекцию до конца января; сотрудникам PIT-11 до конца февраля. Подача только электронно.",
   "noteEn": "Employer annual return PIT-4R and PIT-11 statements go to the tax office by the end of January; PIT-11 goes to employees by the end of February. Electronic filing only.",
   "source": "https://podatki.gov.pl/podatki-osobiste/pit/platnik"
  },
  {
   "id": "pl-fsapprove",
   "country": "PL",
   "cat": "filing",
   "ru": "Утверждение годовой отчётности",
   "en": "Approval of annual financial statements",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 6,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "Годовую финансовую отчётность нужно утвердить в течение 6 месяцев после отчётной даты (для календарного года до 30 июня).",
   "noteEn": "Annual financial statements must be approved within 6 months of the balance sheet date (30 June for a calendar year).",
   "source": "https://www.biznes.gov.pl/pl/portal/ou643"
  },
  {
   "id": "pl-krs",
   "country": "PL",
   "cat": "registry",
   "ru": "Подача отчётности в реестр KRS",
   "en": "Filing accounts with the KRS register",
   "rule": {
    "kind": "after",
    "base": "fy",
    "months": 6,
    "days": 15
   },
   "status": "confirmed",
   "noteRu": "Отчётность подаётся в реестр KRS электронно в течение 15 дней после утверждения (при утверждении 30 июня до 15 июля). Не утвердили вовремя: подать в 15 дней после 6 месяцев и повторно в 15 дней после утверждения.",
   "noteEn": "Financial statements are filed electronically with the KRS register within 15 days of approval (15 July if approved on 30 June). If approval is late, file within 15 days after the 6-month mark and again within 15 days of approval.",
   "source": "https://www.biznes.gov.pl/pl/portal/ou643"
  },
  {
   "id": "pl-ksef",
   "country": "PL",
   "cat": "vat",
   "ru": "Электронные счета KSeF",
   "en": "e-Invoicing through KSeF",
   "rule": {
    "kind": "rolling",
    "whenRu": "счета через KSeF: с 1 апреля 2026 для всех, с 1 января 2027 для мелких (до 10 тыс. злотых в месяц)",
    "whenEn": "invoices via KSeF: from 1 April 2026 for all, from 1 January 2027 for the smallest (up to 10,000 PLN a month)"
   },
   "status": "confirmed",
   "noteRu": "Национальная система электронных счетов KSeF 2.0 запущена с 1 февраля 2026; выставление счетов через неё обязательно для всех предпринимателей с 1 апреля 2026, для тех, у кого продажи по счетам не больше 10 тыс. злотых в месяц, с 1 января 2027.",
   "noteEn": "The national e-invoice system KSeF 2.0 launched on 1 February 2026; issuing invoices through it is mandatory for all businesses from 1 April 2026, and from 1 January 2027 for those invoicing up to 10,000 PLN a month.",
   "source": "https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/"
  },
  {
   "id": "rs-vat-q",
   "country": "RS",
   "cat": "vat",
   "ru": "НДС: квартальная декларация и оплата",
   "en": "VAT: quarterly return and payment",
   "requires": "vat",
   "rule": {
    "kind": "after",
    "base": "quarter",
    "months": 0,
    "days": 15
   },
   "status": "confirmed",
   "noteRu": "Декларация и оплата НДС при квартальном периоде: в течение 15 дней после конца квартала.",
   "noteEn": "VAT return and payment for a quarterly period: within 15 days after the end of the quarter.",
   "source": "https://purs.gov.rs/pravna-lica/pdv/opste-o-pdv.html"
  },
  {
   "id": "rs-vat-period",
   "country": "RS",
   "cat": "vat",
   "ru": "НДС: переход между квартальным и месячным периодом",
   "en": "VAT: switching between quarterly and monthly period",
   "requires": "vat",
   "rule": {
    "kind": "fixed",
    "months": [
     12
    ],
    "day": 31
   },
   "status": "confirmed",
   "noteRu": "Переход с квартального НДС на месячный: заявление подаётся с 20 по 31 декабря, действует со следующего года.",
   "noteEn": "Switch from quarterly to monthly VAT: apply from 20 to 31 December, effective the following year.",
   "source": "https://purs.gov.rs/pravna-lica/pdv/opste-o-pdv.html"
  },
  {
   "id": "rs-payroll",
   "country": "RS",
   "cat": "payroll",
   "ru": "Налог и взносы с зарплаты (ППП-ПД)",
   "en": "Payroll tax and contributions (PPP-PD)",
   "requires": "staff",
   "rule": {
    "kind": "rolling",
    "whenRu": "заявка ППП-ПД подаётся до каждой выплаты зарплаты",
    "whenEn": "the PPP-PD return is filed before each salary payment"
   },
   "status": "confirmed",
   "noteRu": "Налог и взносы с зарплаты: заявка ППП-ПД через ePorezi подаётся перед каждой выплатой дохода.",
   "noteEn": "Payroll tax and contributions: the PPP-PD return is filed on ePorezi before each income payment.",
   "source": "https://purs.gov.rs/kontakt/kontakt-centar/pitanja-i-odgovori.html"
  },
  {
   "id": "rs-apr",
   "country": "RS",
   "cat": "registry",
   "ru": "Годовая финансовая отчётность в АПР",
   "en": "Annual financial statements to the APR",
   "rule": {
    "kind": "fixed",
    "months": [
     3
    ],
    "day": 31
   },
   "status": "unconfirmed",
   "noteRu": "Годовая финансовая отчётность в АПР: срок проверить на сайте АПР.",
   "noteEn": "Annual financial statements to APR: check the deadline on the APR site.",
   "source": "https://www.apr.gov.rs/registri/finansijski-izvestaji/uputstva-za-sastavl%D1%98anje-i-dostavl%D1%98anje-finansijskih-izvestaja-odnosno-dokumentacije-za-2021-godinu/rokovi-za-dostavl%D1%98anje-finansijskih-izvestaja-odnosno-dokumentacije.2124.html"
  },
  {
   "id": "ru-vat-pay",
   "country": "RU",
   "cat": "vat",
   "ru": "НДС: уплата тремя частями",
   "en": "VAT: payment in three parts",
   "requires": "vat",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": [
     1,
     2,
     3
    ],
    "day": 28
   },
   "status": "reference",
   "noteRu": "1 ст. Выходной переносит срок на рабочий день (ст.",
   "noteEn": "174(1): quarterly VAT in three equal parts by the 28th of each of the next three months, via the unified payment. Weekend deadlines roll to the next business day.",
   "source": "https://www.consultant.ru/document/cons_doc_LAW_28165/cf8ce1f96c094ce8316b91e3ee5831f20a57a4a8/"
  },
  {
   "id": "ru-profit-pay",
   "country": "RU",
   "cat": "tax",
   "ru": "Налог на прибыль: годовая уплата",
   "en": "Profit tax: annual payment",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": 3,
    "day": 28
   },
   "status": "reference",
   "noteRu": "1 ст. 287: налог на прибыль за год не позднее 28 марта следующего года (за 2026 год: 29.03.2027, так как 28.03 воскресенье).",
   "noteEn": "287(1): annual profit tax by 28 March of the next year (for 2026: 29 Mar 2027, since 28 Mar is a Sunday).",
   "source": "https://www.consultant.ru/document/cons_doc_LAW_28165/17f089448303baae2053c544b5f1423572c91bda/"
  },
  {
   "id": "ru-profit-adv",
   "country": "RU",
   "cat": "tax",
   "ru": "Налог на прибыль: квартальные авансы",
   "en": "Profit tax: quarterly advances",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": 1,
    "day": 28
   },
   "status": "reference",
   "noteRu": "1 ст. 287: квартальные авансы не позднее 28-го числа месяца после отчётного периода (28.04, 28.07, 28.10); ежемесячные авансы внутри квартала тоже до 28-го.",
   "noteEn": "287(1): quarterly advances by the 28th of the month after the reporting period (28 Apr, 28 Jul, 28 Oct); in-quarter monthly advances also by the 28th.",
   "source": "https://www.consultant.ru/document/cons_doc_LAW_28165/17f089448303baae2053c544b5f1423572c91bda/"
  },
  {
   "id": "ru-profit-monthly",
   "country": "RU",
   "cat": "tax",
   "ru": "Налог на прибыль: ежемесячные авансы",
   "en": "Profit tax: monthly advances",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 28
   },
   "status": "reference",
   "noteRu": "1 ст. 287: при авансах от фактической прибыли платёж до 28-го числа месяца после месяца расчёта (декларация до 25-го, п.",
   "noteEn": "287(1): advances on actual profit by the 28th of the month after the calculation month (return by the 25th, art. 289(3)).",
   "source": "https://www.consultant.ru/document/cons_doc_LAW_28165/17f089448303baae2053c544b5f1423572c91bda/"
  },
  {
   "id": "ru-profit-q-decl",
   "country": "RU",
   "cat": "filing",
   "ru": "Налог на прибыль: декларация за квартал",
   "en": "Profit tax: quarterly return",
   "rule": {
    "kind": "after",
    "base": "quarter",
    "months": 0,
    "days": 25
   },
   "status": "reference",
   "noteRu": "ru прочитать не удалось). П.",
   "noteEn": "ru not readable). Art.",
   "source": "https://www.audit-it.ru/nk/289.html"
  },
  {
   "id": "ru-usn-ip-pay",
   "country": "RU",
   "cat": "tax",
   "ru": "УСН предпринимателя: уплата за год",
   "en": "Simplified tax (sole trader): annual payment",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": 4,
    "day": 28
   },
   "status": "reference",
   "noteRu": "7 ст. 346.21: ИП на УСН платит налог за год не позднее 28 апреля.",
   "noteEn": "346.21(7): sole proprietors on the simplified regime pay annual tax by 28 April.",
   "source": "https://www.consultant.ru/law/podborki/p._7_st._346.21/"
  },
  {
   "id": "ru-usn-org-decl",
   "country": "RU",
   "cat": "filing",
   "ru": "УСН организации: декларация за год",
   "en": "Simplified tax (company): annual return",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": 3,
    "day": 25
   },
   "status": "unconfirmed",
   "noteRu": "346.23).",
   "noteEn": "346.23).",
   "source": "https://www.consultant.ru/law/podborki/p._2_st._346.23/"
  },
  {
   "id": "ru-usn-org-pay",
   "country": "RU",
   "cat": "tax",
   "ru": "УСН организации: уплата за год",
   "en": "Simplified tax (company): annual payment",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": 3,
    "day": 28
   },
   "status": "unconfirmed",
   "noteRu": "7 ст.",
   "source": "https://www.consultant.ru/law/podborki/p._7_st._346.21/"
  },
  {
   "id": "ru-usn-adv",
   "country": "RU",
   "cat": "tax",
   "ru": "УСН: квартальные авансы",
   "en": "Simplified tax: quarterly advances",
   "rule": {
    "kind": "dayof",
    "base": "quarter",
    "months": 1,
    "day": 28
   },
   "status": "unconfirmed",
   "noteRu": "Старый срок 25-го на сайте ФНС 2023 года устарел.",
   "source": "https://www.consultant.ru/law/podborki/p._7_st._346.21/"
  },
  {
   "id": "ru-usn-vat",
   "country": "RU",
   "cat": "vat",
   "ru": "УСН и НДС: освобождение и порог",
   "en": "Simplified tax and VAT: exemption and threshold",
   "rule": {
    "kind": "rolling",
    "whenRu": "УСН и НДС с 2025: освобождение при доходах за прошлый год до 60 млн (2025), 20 млн (на 2026), 15 млн (на 2027), 10 млн (с 2028); декларация до 25-го и уплата до 28-го числа месяца после квартала",
    "whenEn": "Simplified regime and VAT from 2025: exemption if prior-year income is up to RUB 60m (2025), 20m (for 2026), 15m (for 2027), 10m (from 2028); return by the 25th, payment by the 28th after the quarter"
   },
   "status": "unconfirmed",
   "noteRu": "Пороги 20/15/10 млн (закон 425-ФЗ, ст.",
   "noteEn": "The 20/15/10m thresholds (Law 425-FZ, art.",
   "source": "https://www.consultant.ru/news/398/"
  },
  {
   "id": "ru-property-decl",
   "country": "RU",
   "cat": "filing",
   "ru": "Налог на имущество организаций: декларация",
   "en": "Corporate property tax: return",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": 2,
    "day": 25
   },
   "status": "unconfirmed",
   "noteRu": "3 ст. Объекты по кадастровой стоимости в декларацию не включаются.",
   "noteEn": "Cadastral-value objects are not in the return.",
   "source": "https://www.nalog.gov.ru/rn50/news/activities_fts/15523916/"
  },
  {
   "id": "ru-property-pay",
   "country": "RU",
   "cat": "tax",
   "ru": "Налог на имущество организаций: уплата",
   "en": "Corporate property tax: payment",
   "rule": {
    "kind": "fixed",
    "months": [
     2
    ],
    "day": 28
   },
   "status": "unconfirmed",
   "noteRu": "1 ст. За 2026 год срок 01.03.2027 (28.02 воскресенье).",
   "noteEn": "For 2026 the date is 1 Mar 2027 (28 Feb is a Sunday).",
   "source": "https://www.consultant.ru/legalnews/31127/"
  },
  {
   "id": "ru-transport-land-pay",
   "country": "RU",
   "cat": "tax",
   "ru": "Транспортный и земельный налог: уплата",
   "en": "Vehicle and land tax: payment",
   "rule": {
    "kind": "fixed",
    "months": [
     2
    ],
    "day": 28
   },
   "status": "reference",
   "noteRu": "Транспортный и земельный налоги организаций за 2026 год: до 28 февраля 2027, фактически 01.03.2027. Декларации для организаций по этим налогам не нужны, не проверено.",
   "noteEn": "Transport and land tax of companies for 2026: by 28 Feb 2027, effectively 1 Mar 2027. Transport advances in 2026 by the 28th after the quarter (28 Apr, 28 Jul, 28 Oct).",
   "source": "https://www.consultant.ru/legalnews/31127/"
  },
  {
   "id": "ru-property-2027",
   "country": "RU",
   "cat": "tax",
   "ru": "Транспортный и земельный налог с 2027 года",
   "en": "Vehicle and land tax from 2027",
   "rule": {
    "kind": "rolling",
    "whenRu": "С 2027 года (закон 425-ФЗ): ФНС сама считает транспортный, земельный налог и налог на имущество по кадастровой стоимости; налог за год до 28 марта, авансы до 28-го числа второго месяца после квартала (28.05, 28.08, 28.11); уведомления по ним не подаются",
    "whenEn": "From 2027 (Law 425-FZ): the FNS computes transport, land and cadastral-value property tax; annual tax by 28 March, advances by the 28th of the second month after the quarter (28 May, 28 Aug, 28 Nov); no notices needed"
   },
   "status": "unconfirmed",
   "source": "https://www.consultant.ru/legalnews/31127/"
  },
  {
   "id": "ru-kik-org",
   "country": "RU",
   "cat": "registry",
   "ru": "Уведомление о КИК (организации)",
   "en": "CFC notification (companies)",
   "rule": {
    "kind": "fixed",
    "months": [
     3
    ],
    "day": 20
   },
   "status": "unconfirmed",
   "noteEn": "NEW.",
   "source": "https://www.nalog.gov.ru/rn03/news/activities_fts/16609860/"
  },
  {
   "id": "ru-kik-person",
   "country": "RU",
   "cat": "registry",
   "ru": "Уведомление о КИК (физические лица)",
   "en": "CFC notification (individuals)",
   "rule": {
    "kind": "fixed",
    "months": [
     4
    ],
    "day": 30
   },
   "status": "reference",
   "noteEn": "NEW, replaces \"1 April\".",
   "source": "https://www.consultant.ru/law/hotdocs/93505.html"
  },
  {
   "id": "ru-6ndfl-year",
   "country": "RU",
   "cat": "payroll",
   "ru": "6-НДФЛ за год",
   "en": "Form 6-NDFL, annual",
   "requires": "staff",
   "rule": {
    "kind": "fixed",
    "months": [
     2
    ],
    "day": 25
   },
   "status": "unconfirmed",
   "noteRu": "Годовой расчёт 6-НДФЛ до 25 февраля (п.2 ст.230 НК).",
   "noteEn": "NEW. Annual 6-NDFL by 25 February (art.",
   "source": "https://its.1c.ru/db/answersrep/content/5077/hdoc"
  },
  {
   "id": "ru-rsv-year",
   "country": "RU",
   "cat": "payroll",
   "ru": "РСВ за год",
   "en": "Insurance contributions return (RSV), annual",
   "requires": "staff",
   "rule": {
    "kind": "fixed",
    "months": [
     1
    ],
    "day": 25
   },
   "status": "unconfirmed",
   "noteRu": "Годовой РСВ (в ФНС) и ЕФС-1 (подр.",
   "noteEn": "NEW.",
   "source": "https://sfr.gov.ru/files/branches/volgograd/2026/EFS-12026.doc"
  },
  {
   "id": "ru-ndfl-div",
   "country": "RU",
   "cat": "tax",
   "ru": "НДФЛ с дивидендов: уплата налоговым агентом",
   "en": "Personal income tax on dividends: payment by tax agent",
   "requires": "dividends",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 28
   },
   "status": "unconfirmed",
   "noteEn": "NEW. Dividend PIT withheld by agent: art.",
   "source": "https://www.nalog.gov.ru/html/sites/www.rn70.nalog.ru/news/20230217_otvet.pdf"
  },
  {
   "id": "us-941",
   "country": "US",
   "cat": "payroll",
   "ru": "Форма 941: квартальные налоги с зарплаты",
   "en": "Form 941: quarterly payroll taxes",
   "requires": "staff",
   "rule": {
    "kind": "after",
    "base": "quarter",
    "months": 1,
    "days": 0
   },
   "status": "confirmed",
   "noteRu": "Квартальная декларация по налогам с зарплаты (форма 941) до последнего дня месяца после квартала: 30 апреля, 31 июля, 31 октября, 31 января. Если все взносы внесены вовремя, даётся ещё 10 дней.",
   "noteEn": "Quarterly payroll tax return (Form 941) is due on the last day of the month after the quarter: 30 April, 31 July, 31 October, 31 January. If all deposits were made on time, 10 extra days apply.",
   "source": "https://www.irs.gov/businesses/small-businesses-self-employed/employment-tax-due-dates"
  },
  {
   "id": "us-fedep",
   "country": "US",
   "cat": "payroll",
   "ru": "Налоги с зарплаты: ежемесячный взнос",
   "en": "Payroll tax deposit (monthly depositor)",
   "requires": "staff",
   "rule": {
    "kind": "dayof",
    "base": "month",
    "months": 1,
    "day": 15
   },
   "status": "confirmed",
   "noteRu": "Ежемесячный вкладчик вносит налоги с зарплаты электронно до 15-го числа следующего месяца. Еженедельные вкладчики платят по средам или пятницам, при накоплении от 100 000 долларов за день платёж на следующий рабочий день.",
   "noteEn": "A monthly depositor deposits payroll taxes electronically by the 15th of the following month. Semi-weekly depositors pay on Wednesday or Friday; $100,000 or more in a day is due the next business day.",
   "source": "https://www.irs.gov/businesses/small-businesses-self-employed/employment-tax-due-dates"
  },
  {
   "id": "us-940",
   "country": "US",
   "cat": "payroll",
   "ru": "Форма 940: налог по безработице",
   "en": "Form 940: unemployment tax",
   "requires": "staff",
   "rule": {
    "kind": "fixed",
    "months": [
     1
    ],
    "day": 31
   },
   "status": "confirmed",
   "noteRu": "Годовая декларация по федеральному налогу по безработице (форма 940) до 31 января. Если весь налог внесён вовремя, даётся ещё 10 дней.",
   "noteEn": "Annual federal unemployment tax return (Form 940) is due 31 January. If all FUTA tax was deposited on time, 10 extra days apply.",
   "source": "https://www.irs.gov/businesses/small-businesses-self-employed/employment-tax-due-dates"
  },
  {
   "id": "us-1099nec",
   "country": "US",
   "cat": "payroll",
   "ru": "Форма 1099-NEC: оплата подрядчикам",
   "en": "Form 1099-NEC: payments to contractors",
   "requires": "staff",
   "rule": {
    "kind": "fixed",
    "months": [
     1
    ],
    "day": 31
   },
   "status": "confirmed",
   "noteRu": "Форма 1099-NEC (оплата подрядчикам без трудового договора) подаётся в IRS с формой 1096 и выдаётся получателю до 31 января.",
   "noteEn": "Form 1099-NEC (payments to non-employee contractors) is filed with the IRS with Form 1096 and given to the recipient by 31 January.",
   "source": "https://www.irs.gov/businesses/small-businesses-self-employed/employment-tax-due-dates"
  },
  {
   "id": "us-5472",
   "country": "US",
   "cat": "filing",
   "ru": "Форма 5472: сделки со связанными сторонами",
   "en": "Form 5472: related-party transactions",
   "rule": {
    "kind": "dayof",
    "base": "fy",
    "months": 4,
    "day": 15
   },
   "status": "confirmed",
   "noteRu": "Форма 5472 о сделках со связанными сторонами: компания, на 25% и более принадлежащая иностранцам, или американское ООО с единственным иностранным владельцем подаёт её с декларацией 1120 в её срок (15 апреля, с продлением по 7004 до 15 октября). Штраф за непода",
   "noteEn": "Form 5472 (related-party transactions) is filed with Form 1120 by its due date (15 April, extendable to 15 October with Form 7004) by a 25% foreign-owned US corporation or a US LLC wholly owned by a foreign person. Penalty for failure to file is $25,000.",
   "source": "https://www.irs.gov/instructions/i5472"
  },
  {
   "id": "us-boi",
   "country": "US",
   "cat": "registry",
   "ru": "Отчёт о бенефициарах (FinCEN BOI)",
   "en": "Beneficial ownership report (FinCEN BOI)",
   "rule": {
    "kind": "rolling",
    "whenRu": "американские компании от отчёта о бенефициарах освобождены",
    "whenEn": "US companies are exempt from beneficial ownership reporting"
   },
   "status": "reference",
   "noteRu": "По окончательному правилу FinCEN от 11 августа 2026 американские компании освобождены от отчётности о бенефициарных владельцах (BOI). Отчитываются только отдельные иностранные компании, зарегистрированные для работы в США.",
   "noteEn": "Under the FinCEN final rule of 11 August 2026, US companies are exempt from beneficial ownership information (BOI) reporting. Only certain foreign companies registered to do business in the US must report.",
   "source": "https://www.fincen.gov/boi-faqs"
  },
  {
   "id": "us-defranchise",
   "country": "US",
   "cat": "registry",
   "ru": "Delaware: годовой отчёт и франшизный налог",
   "en": "Delaware annual report and franchise tax",
   "rule": {
    "kind": "fixed",
    "months": [
     3
    ],
    "day": 1
   },
   "status": "unconfirmed",
   "noteEn": "corp.delaware.gov did not load (no response in 30 seconds, also on retry).",
   "source": "https://corp.delaware.gov/paytaxes/"
  }
 ]
};

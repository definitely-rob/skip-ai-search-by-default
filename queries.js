const UNIT_LIST = [
  "c", "°c", "celsius", "centigrade", "f", "°f", "fahrenheit", "k", "kelvin", "rankine",
  "nm", "nanometer", "nanometre", "micrometer", "micrometre", "micron", "µm", "um",
  "mm", "millimeter", "millimetre", "cm", "centimeter", "centimetre", "m", "meter", "metre",
  "km", "kilometer", "kilometre", "in", "inch", "\"", "ft", "foot", "feet", "'", "yd", "yard",
  "mi", "mile", "nautical mile", "nmi", "light year", "ly",
  "mg", "milligram", "µg", "ug", "microgram", "g", "gram", "kg", "kilogram",
  "t", "tonne", "ton", "lb", "lbs", "pound", "oz", "ounce", "st", "stone", "carat",
  "mph", "kph", "kmh", "km/h", "kmph", "m/s", "ft/s", "knot", "kn", "kt", "mach",
  "miles per hour", "kilometers per hour", "kilometres per hour", "meters per second",
  "metres per second", "feet per second",
  "ml", "milliliter", "millilitre", "cl", "centiliter", "centilitre", "dl", "deciliter",
  "l", "liter", "litre", "gal", "gallon", "qt", "quart", "pt", "pint", "cup",
  "fl oz", "fluid ounce", "tbsp", "tablespoon", "tsp", "teaspoon", "cc",
  "m3", "m³", "cubic meter", "cubic metre", "ft3", "ft³", "cubic foot", "cubic feet",
  "in3", "in³", "cubic inch", "cubic yard",
  "sq ft", "ft2", "ft²", "square foot", "square feet", "sq m", "m2", "m²", "square meter",
  "square metre", "sq km", "km2", "km²", "square kilometer", "square kilometre",
  "sq mi", "mi2", "mi²", "square mile", "sq in", "in2", "in²", "square inch",
  "sq yd", "square yard", "acre", "hectare", "ha",
  "mpg", "miles per gallon", "l/100km", "l/100 km", "km/l", "kilometers per liter",
  "kilometres per litre",
  "ns", "nanosecond", "µs", "us", "microsecond", "ms", "millisecond", "s", "sec", "second",
  "min", "minute", "h", "hr", "hour", "day", "week", "month", "year", "decade", "century",
  "bit", "byte", "kb", "kilobyte", "mb", "megabyte", "gb", "gigabyte", "tb", "terabyte",
  "pb", "petabyte", "kib", "kibibyte", "mib", "mebibyte", "gib", "gibibyte", "tib", "tebibyte",
  "kbit", "kilobit", "mbit", "megabit", "gbit", "gigabit",
  "bps", "kbps", "mbps", "gbps", "kb/s", "mb/s", "gb/s",
  "j", "joule", "kj", "kilojoule", "cal", "calorie", "kcal", "kilocalorie", "wh", "kwh",
  "watt hour", "kilowatt hour", "btu", "ev", "electronvolt",
  "pa", "pascal", "kpa", "kilopascal", "bar", "psi", "atm", "atmosphere", "torr", "mmhg",
  "hz", "hertz", "khz", "kilohertz", "mhz", "megahertz", "ghz", "gigahertz",
  "degree", "deg", "radian", "rad", "gradian", "grad", "arcminute", "arcsecond",
];

const CURRENCY_CODES = [
  "usd", "eur", "gbp", "jpy", "cny", "rmb", "cad", "aud", "nzd", "chf", "inr", "krw", "mxn",
  "brl", "rub", "sek", "nok", "dkk", "pln", "czk", "huf", "try", "zar", "sgd", "hkd", "thb",
  "php", "idr", "myr", "vnd", "ils", "aed", "sar", "qar", "kwd", "egp", "ngn", "kes", "ghs",
  "mad", "ars", "clp", "cop", "pen", "twd", "uah", "ron", "bgn", "isk", "pkr", "bdt", "lkr",
  "btc", "eth",
];

const CURRENCY_SYMBOLS = ["$", "€", "£", "¥", "₹", "₩", "₽", "₺", "₪", "₱", "฿", "₫", "₦", "₴", "₿"];

const CURRENCY_NAMES = [
  "dollar", "euro", "pound", "sterling", "yen", "yuan", "renminbi", "rupee", "won", "peso",
  "franc", "rand", "real", "reais", "ruble", "rouble", "lira", "krona", "kronor", "krone",
  "kroner", "zloty", "forint", "koruna", "baht", "shekel", "dirham", "riyal", "ringgit",
  "rupiah", "dong", "naira", "shilling", "hryvnia", "leu", "lev", "bitcoin", "ether",
];

const UNITS = new Set(UNIT_LIST);
const CODES = new Set(CURRENCY_CODES);
const SYMBOLS = new Set(CURRENCY_SYMBOLS);
const NAMES = new Set(CURRENCY_NAMES);

const SYMBOL_PREFIX = /^([$€£¥₹₩₽₺₪₱฿₫₦₴₿]|[a-z]{1,2}\$)\s*(.*)$/;
const NUMBER_PREFIX = /^(-?\d[\d.,]*)\s*(.*)$/;
const CONNECTOR = /\s(?:to|in|into|=|->|→)\s/g;
const HOW_MANY = /^how many (.+?) (?:are )?in (?:a |an |one |[\d.,]+ )?(.+)$/;
const MATH_WORDS = /\b(?:sqrt|cbrt|sin|cos|tan|asin|acos|atan|sinh|cosh|tanh|log|ln|exp|abs|pi|mod|of|factorial)\b/g;
const MATH_CHARS = /^[\d\s.,+\-*/^%()!=π]+$/;
const MATH_OPERATER = /[+\-*/^%!]/;

const COUNT = "(?:a|an|the|one|two|three|four|five|six|seven|eight|nine|ten|\\d+)";
const DIE = "(?:\\d*d(?:[2-9]|\\d{2,3})|(?:\\d+|four|six|eight|ten|twelve|twenty)[- ]?sided (?:dice|die)|dice|die)";
const MODIFIER = "(?: ?[+-] ?\\d+)?";
const COIN = /^(?:(?:flip|toss)(?: (?:a|one|the|\d+|two|three))? coins?|coin (?:flip|toss)(?:er)?|heads or tails)$/;
const DICE = new RegExp(
  `^(?:roll(?: ${COUNT})? ${DIE}${MODIFIER}|\\d*d(?:[2-9]|\\d{2,3})${MODIFIER}|dice|dice roll(?:er)?|roll (?:of )?(?:the )?dice)$`
);

function normalize(query) {
  return query.toLowerCase().trim().replace(/\s+/g, " ").replace(/[?]+$/, "").trim();
}

function plainUnit(text) {
  return text
    .trim()
    .replace(/\.$/, "")
    .replace(/^(?:a|an|one)\s+/, "")
    .replace(/^(?:us|u\.s\.|imperial|uk|metric)\s+/, "")
    .replace(/^(?:degrees?|deg)\s+(?=\S)/, "");
}

function isUnit(text) {
  const unit = plainUnit(text);
  return [unit, unit.replace(/es$/, ""), unit.replace(/s$/, "")].some((u) => UNITS.has(u));
}

function isCurrency(text) {
  const value = text.trim();
  if (SYMBOLS.has(value) || CODES.has(value) || /^[a-z]{1,2}\$$/.test(value)) return true;
  const last = value.split(" ").pop();
  return [last, last.replace(/es$/, ""), last.replace(/s$/, "")].some((w) => NAMES.has(w));
}

function splitAmount(text) {
  let rest = text.trim();
  let symbol = "";
  const s = rest.match(SYMBOL_PREFIX);
  if (s) {
    symbol = s[1];
    rest = s[2];
  }
  const n = rest.match(NUMBER_PREFIX);
  const unit = (n ? n[2] : rest).trim();
  return { hasNumber: Boolean(n), source: unit || symbol };
}

function isArithmetic(query) {
  let text = query
    .replace(/[×]/g, "*")
    .replace(/[÷]/g, "/")
    .replace(/(\d)\s*x\s*(?=\d)/g, "$1*");
  const hasFunction = MATH_WORDS.test(text);
  MATH_WORDS.lastIndex = 0;
  text = text.replace(MATH_WORDS, " ");
  if (!/\d/.test(query) || !MATH_CHARS.test(text)) return false;
  return hasFunction || MATH_OPERATER.test(text);
}

function isConversion(query) {
  const howMany = query.match(HOW_MANY);
  if (howMany && isUnit(howMany[1]) && isUnit(howMany[2])) return true;

  const text = query.replace(/^convert\s+/, "");

  for (const match of text.matchAll(CONNECTOR)) {
    const { hasNumber, source } = splitAmount(text.slice(0, match.index));
    const target = text.slice(match.index + match[0].length).trim();
    if (!source || !target) continue;
    if (!hasNumber && (source.length < 2 || target.length < 2)) continue;
    if (isUnit(source) && isUnit(target)) return true;
    if (isCurrency(source) && isCurrency(target)) return true;
  }

  const whole = splitAmount(text);
  return whole.hasNumber && Boolean(whole.source) && isCurrency(whole.source);
}

function isChance(query) {
  return COIN.test(query) || DICE.test(query);
}

function isToolQuery(query) {
  if (!query) return false;
  const text = normalize(query);
  return text.length > 0 && (isArithmetic(text) || isConversion(text) || isChance(text));
}

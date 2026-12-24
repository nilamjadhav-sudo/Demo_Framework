/**
 * stringUtils - reusable string/number helpers used across tests
 * (parsing prices, capitalizing, trimming, slugifying).
 */

/**
 * Extract a number from a currency/price string, e.g. "$29.99" -> 29.99.
 * @param {string} priceString
 * @returns {number}
 */
//parsePrice() – Extract number from price
//parsePrice()  convert text into a number.
/*
 /  /  = Defines a regular expression
[]  = Matches any character inside the brackets
^   = Negates the character class, meaning it matches any character NOT in the brackets
\d  = Matches any digit (0-9)
.   = Matches a literal dot (decimal point)
-   = Matches a literal hyphen (negative sign)
g   = Global flag; finds all matching occurrences
*/
export function parsePrice(priceString) {
        return parseFloat(String(priceString).replace(/[^\d.-]/g, ""));
        //parseFloat() – Convert string into a floating-point number.
}

/**
 * Format a number as a currency string, e.g. 29.99 -> "$29.99".
 * @param {number} amount
 * @param {string} [symbol='$']
 */
//toCurrency() – convert number into a currency format
export function toCurrency(amount, symbol = "$") {
        return `${symbol}${Number(amount).toFixed(2)}`;
        //Number(amount) – Convert the amount into a number.
}

/** Capitalize the first letter of a string. */
export function capitalize(text) {
        if (!text) return "";
        return text.charAt(0).toUpperCase() + text.slice(1);
        //charAt(0) – Get the first character of the string.      text = "nilam"     n
        //toUpperCase() – Convert the character to uppercase.                        n.toUpperCase() → N
        //slice(1) – Get the rest of the string starting from index 1.               nilam.slice(1) → ilam    N+ilam = Nilam.
}

/** Convert text to a URL/data-test friendly slug, e.g. "Sauce Labs Backpack" -> "sauce-labs-backpack". */
export function slugify(text) {
        return String(text)
                .toLowerCase()
                .trim()
                .replace(/[()]/g, "")
                .replace(/\s+/g, "-");
        //The g means global, so remove all occurrences.
        // \s+ means one or more whitespace characters.
        //slugify("Sauce Labs Backpack")
        ("Sauce Labs Backpack");
        /*       ↓
                                             String(text)
                                                     ↓
                                             "Sauce Labs Backpack"
                                                     ↓
                                             .toLowerCase()
                                                     ↓
                                             "sauce labs backpack"
                                                     ↓
                                             .trim()
                                                     ↓
                                             "sauce labs backpack"
                                                     ↓
                                             .replace(/[()]/g, '')
                                                     ↓
                                             "sauce labs backpack"
                                                     ↓
                                             .replace(/\s+/g, '-')
                                                     ↓
                                             "sauce-labs-backpack"
                                             
                                             */
}

/** Remove all extra whitespace and trim. */
export function normalizeSpaces(text) {
        return String(text).replace(/\s+/g, " ").trim();
}

/*
2. .replace(/\s+/g, " ")
Replaces multiple whitespace characters with a single space.

Understanding the Regular Expression:
- / / – Defines a regular expression.
- \s – Matches whitespace characters (space, tab, newline).
- + – Matches one or more occurrences.
- g – Global flag; finds all matching occurrences.
- " " – Replaces matched whitespace with one space.
*/

/** Check if a string contains a substring (case-insensitive). */
export function containsIgnoreCase(haystack, needle) {
        return String(haystack).toLowerCase().includes(String(needle).toLowerCase());
}

export default {
        parsePrice,
        toCurrency,
        capitalize,
        slugify,
        normalizeSpaces,
        containsIgnoreCase,
};

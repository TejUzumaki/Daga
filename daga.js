function runDaga(code) {                                                                                                                let memory = {};
    let output = [];

    function cleanLine(line) {
        return line.replace(/["'(){};]/g, '').trim();
    }

    function evaluateExpr(expr) {
        if (expr === undefined || expr === null) return expr;
        expr = expr.trim();

        // Boolean Logic (Sach/Galat)
        if (expr.toLowerCase() === 'sach' || expr.toLowerCase() === 'true') return true;
        if (expr.toLowerCase() === 'galat' || expr.toLowerCase() === 'false') return false;

        // Type Casting Prefixes
        let lowerExpr = expr.toLowerCase();
        if (lowerExpr.startsWith('integer ')) { return parseInt(evaluateExpr(expr.substring(8))) || 0; }
        if (lowerExpr.startsWith('float ')) { return parseFloat(evaluateExpr(expr.substring(6))) || 0.0; }
        if (lowerExpr.startsWith('boolean ')) { return evaluateExpr(expr.substring(8)); }

        // Variable lookup
        if (memory[expr] !== undefined) return memory[expr];

        // Math evaluation
        let tokens = expr.split(/\s+/);
        let mathStr = tokens.map(t => memory[t] !== undefined ? memory[t] : t).join(' ');

        try {
            if (/^[0-9\s\+\-\*\/\<\>\=\.truefalse]+$/.test(mathStr)) {
                return Function('"use strict";return (' + mathStr + ')')();
            }
        } catch(e) {}
        return expr;
    }

    let lines = code.split('\n');
    let i = 0;

    while (i < lines.length) {
        let line = cleanLine(lines[i]);
        if (!line) { i++; continue; }
        let words = line.split(/\s+/);
        let command = words[0].toLowerCase();

        if (command === 'yaar') {
            // Comment
        } else if (command === 'pucho' || command === 'input') {
            // Input: pucho naam = What is your name?
            let rest = words.slice(1).join(' ');
            let key = "", promptMsg = "Enter value:";
            if (rest.includes('=')) {
                let parts = rest.split('=');
                key = parts[0].trim();
                promptMsg = parts.slice(1).join('=').trim() || promptMsg;
            } else {
                let parts = rest.split(/\s+/);
                key = parts[0];
                promptMsg = parts.slice(1).join(' ') || promptMsg;
            }
            let userInput = prompt(promptMsg);
            memory[key] = evaluateExpr(userInput || "");

        } else if (command === 'agar' || command === 'if') {                                                                                    let condLine = line.replace(/ to$/i, '').replace(/ then$/i, '').trim();
            let condParts = condLine.split(/\s+/).slice(1).join(' ');
            let result = false;

            if (condParts.includes('>')) {
                let [l, r] = condParts.split('>');
                result = evaluateExpr(l) > evaluateExpr(r);
            } else if (condParts.includes('<')) {
                let [l, r] = condParts.split('<');
                result = evaluateExpr(l) < evaluateExpr(r);
            } else if (condParts.includes('==')) {
                let [l, r] = condParts.split('==');
                result = evaluateExpr(l) == evaluateExpr(r);
            } else if (condParts.includes('!=')) {
                let [l, r] = condParts.split('!=');
                result = evaluateExpr(l) != evaluateExpr(r);
            }

            if (!result) {
                i++;
                while (i < lines.length) {
                    let skipLine = cleanLine(lines[i]).trim();
                    let skipCommand = skipLine.split(/\s+/)[0].toLowerCase();                                                                           if (skipCommand === 'warna' || skipCommand === 'else' || skipCommand === 'bas') break;
                    i++;
                }                                                                                                                               }
        } else if (command === 'warna' || command === 'else') {
            i++;
            while (i < lines.length) {
                let skipLine = cleanLine(lines[i]).trim();
                let skipCommand = skipLine.split(/\s+/)[0].toLowerCase();
                if (skipCommand === 'bas') break;
                i++;                                                                                                                            }
        } else if (command === 'bas') {
            // End block
        } else if (command === 'bol' || command === 'print' || command === 'dikha' || command === 'bata') {
            let msg = words.slice(1).map(w => {
                if (w.startsWith(',')) {
                    let vn = w.substring(1);
                    return memory[vn] !== undefined ? memory[vn] : vn;
                } else if (memory[w] !== undefined) {
                    return memory[w];
                }
                return w;
            }).join(' ');
            output.push(msg);
        } else if ((words[words.length - 1].toLowerCase() === 'hai' && words.length >= 3) || line.includes('=')) {
            let key = '', value = '';
            if (line.includes('=')) {
                let parts = line.split('=');
                key = parts[0].trim();
                value = parts.slice(1).join('=').trim();
            } else {
                let lineNoHai = line.replace(/ hai$/i, '').trim();
                let parts = lineNoHai.split(/\s+/);
                key = parts[0];
                value = parts.slice(1).join(' ');
            }
            if (key) {
                memory[key] = evaluateExpr(value);
            }
        }
        i++;
    }
    return output.join('\n');
}

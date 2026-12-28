const elExpr = document.getElementById("phep-tinh");
const elResult = document.getElementById("ket-qua");
const keypad = document.querySelector(".luoi-phim");

let expression = "12 + 8 × 3";

function tokenize(raw) {
    const normalized = raw
        .replace(/\s+/g, "")
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

    const tokens = [];
    let i = 0;
    while (i < normalized.length) {
        const ch = normalized[i];
        if ((ch >= "0" && ch <= "9") || ch === ".") {
            let numStr = "";
            let dotCount = 0;
            while (i < normalized.length && ((normalized[i] >= "0" && normalized[i] <= "9") || normalized[i] === ".")) {
                if (normalized[i] === ".") dotCount += 1;
                if (dotCount > 1) throw new Error("Số không hợp lệ");
                numStr += normalized[i];
                i += 1;
            }
            if (numStr === ".") throw new Error("Số không hợp lệ");
            tokens.push({ type: "number", value: parseFloat(numStr) });
        } else if ("+-*/()%".includes(ch)) {
            tokens.push({ type: "op", value: ch });
            i += 1;
        } else {
            throw new Error("Ký tự không hợp lệ");
        }
    }
    return tokens;
}

function evaluateSafe(raw) {
    const tokens = tokenize(raw);
    if (tokens.length === 0) return 0;
    let pos = 0;

    function peek() {
        return tokens[pos];
    }

    function consume() {
        const t = tokens[pos];
        pos += 1;
        return t;
    }

    function parseExpression() {
        let value = parseTerm();
        while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
            const op = consume().value;
            const rhs = parseTerm();
            value = op === "+" ? value + rhs : value - rhs;
        }
        return value;
    }

    function parseTerm() {
        let value = parseUnary();
        while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/" || peek().value === "%")) {
            const op = consume().value;
            const rhs = parseUnary();
            if (op === "*") value *= rhs;
            else if (op === "/") {
                if (rhs === 0) throw new Error("Lỗi chia 0");
                value /= rhs;
            } else {
                if (rhs === 0) throw new Error("Lỗi chia 0");
                value %= rhs;
            }
        }
        return value;
    }

    function parseUnary() {
        if (peek() && peek().type === "op" && peek().value === "-") {
            consume();
            return -parseUnary();
        }
        if (peek() && peek().type === "op" && peek().value === "+") {
            consume();
            return parseUnary();
        }
        return parsePrimary();
    }

    function parsePrimary() {
        const t = peek();
        if (!t) throw new Error("Biểu thức thiếu toán hạng");
        if (t.type === "number") {
            consume();
            return t.value;
        }
        if (t.type === "op" && t.value === "(") {
            consume();
            const val = parseExpression();
            if (!peek() || peek().type !== "op" || peek().value !== ")") {
                throw new Error("Thiếu dấu )");
            }
            consume();
            return val;
        }
        throw new Error("Biểu thức sai");
    }

    const result = parseExpression();
    if (pos !== tokens.length) throw new Error("Biểu thức sai");
    if (!Number.isFinite(result)) throw new Error("Không xác định");
    return Math.round(result * 1e10) / 1e10;
}

function updateDisplay(preview = true) {
    elExpr.textContent = expression || "0";
    if (!preview) return;
    if (!expression) {
        elResult.textContent = "0";
        return;
    }
    try {
        elResult.textContent = String(evaluateSafe(expression));
    } catch {
        elResult.textContent = "...";
    }
}

function handleInput(val) {
    if (expression === "0" && val >= "0" && val <= "9") {
        expression = val;
    } else if ("+−×÷%".includes(val)) {
        expression += ` ${val} `;
    } else {
        expression += val;
    }
    updateDisplay(true);
}

function handleEquals() {
    if (!expression.trim()) return;
    try {
        const res = evaluateSafe(expression);
        elExpr.textContent = expression;
        elResult.textContent = String(res);
        expression = String(res);
    } catch (err) {
        elResult.textContent = err.message === "Lỗi chia 0" ? "Lỗi chia 0" : "Lỗi";
    }
}

function handleClear() {
    expression = "";
    elExpr.textContent = "0";
    elResult.textContent = "0";
}

function handleBackspace() {
    expression = expression.trimEnd().slice(0, -1).trimEnd();
    updateDisplay(true);
}

keypad.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;
    const action = btn.dataset.action;
    if (action === "clear") handleClear();
    else if (action === "equals") handleEquals();
    else if (action === "backspace") handleBackspace();
    else if (btn.dataset.value !== undefined) handleInput(btn.dataset.value);
});

document.addEventListener("keydown", (event) => {
    const key = event.key;
    if ((key >= "0" && key <= "9") || key === "." || key === "(" || key === ")" || key === "%") {
        handleInput(key);
    } else if (key === "+") handleInput("+");
    else if (key === "-") handleInput("−");
    else if (key === "*") handleInput("×");
    else if (key === "/") {
        event.preventDefault();
        handleInput("÷");
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleEquals();
    } else if (key === "Backspace") {
        handleBackspace();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        handleClear();
    }
});

updateDisplay(true);

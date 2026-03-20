// hw8_stacks.js
// CIST 0265 — Week 8 Homework: Stacks

// ─── Provided Stack Class (do not modify) ──────────────
class Stack {
  #items = [];
  push(item)   { this.#items.push(item); }
  pop()        { return this.#items.pop(); }
  peek()       { return this.#items[this.#items.length - 1]; }
  isEmpty()    { return this.#items.length === 0; }
  get size()   { return this.#items.length; }
  clear()      { this.#items = []; }
  toString()   { return [...this.#items].reverse().join(' | '); }
}

// ════════════════════════════════════════════
// EXERCISE 4 — Multi-Base Converter  (15 pts)
// ════════════════════════════════════════════
// Extend the decimal→binary idea from the slides.
// TODO: convert a decimal number to any base (2–16).
const DIGITS = "0123456789ABCDEF";

function baseConverter(decimal, base) {
  const stack = new Stack();
  
  //Edge case: 0 in any base is just "0"
  if (decimal === 0) return "0";

  let num = decimal;
  while (num > 0 ) { 
    stack.push(DIGITS[num % base]); //push the digit character 
    num = Math.floor(num / base);
  }

  //Pop digits off the stack to build the result string 
  let result = "";
  while (!stack.isEmpty()) {
    result += stack.pop();
  }

  return result;
}
/// baseConverter - repeatedly divide by the base and push digits[remainder] onto the stack, then pop everything off th reverse the order. Return "o" immediately if the input is 0. 

// ════════════════════════════════════════════
// EXERCISE 5 — Balanced Symbols Checker  (20 pts)
// ════════════════════════════════════════════
// Extend the parentheses example from the slides.
// Also handle [], {} — and skip non-bracket characters.
// TODO: return true if all symbols are balanced, false otherwise.
function isBalanced(str) {
  const stack = new Stack();
  const openers = new Set(["(", "[", "{"]);
  const matching = {")": "(", "]": "[", "}" : "{"};

  for (const ch of str) {
    if (openers.has(ch)) {
        stack.push(ch);
    }else if (matching[ch] !== undefined) {
        //Its a closing bracket - stack must have the right opener 
        if(stack.isEmpty() || stack.pop() !== matching[ch]) {
            return false;
        }
    }
    //any other character (letters, digits, etc.) is ignored 
  }
   return stack.isEmpty(); //balanced only if nothing is left open 
}
// isBalanced - a map-style lookup (matching) ties each closer to it expected operner. any mismatch or leftover open bracker returns false. 


// ════════════════════════════════════════════
// EXERCISE 6 — BONUS: Browser History  (15 pts)
// ════════════════════════════════════════════
// Use two stacks to simulate Back / Forward navigation.
class BrowserHistory {
  #back    = new Stack(); // pages you can go back to
  #forward = new Stack(); // pages you can go forward to
  #current = null;        // page currently displayed

  // TODO: visit(url) — push current to #back, clear #forward, set #current.
  visit(url) { 
    if (this.#current !== null) {
        this.#back.push(this.#current); //save current page to back stack 
    }
    this.#forward.clear();  //new visit wipes forward history 
    this.#current = url;
   }

  // TODO: back() — push #current to #forward, pop #back to #current.
  back()    {
    if (!this.#back.isEmpty()) {
        this.#forward.push(this.#current); //save current to forward stack 
        this.#current = this.#back.pop(); // restore previous page
    }
    
    return this.#current ?? "No history"; 
    }


  // TODO: forward() — mirror of back().
  forward() { 
    if (!this.#forward.isEmpty()) {
        this.#back.push(this.#current);  //save current to back stack 
        this.#current = this.#forward.pop(); // restor next page
    }
    
    return this.#current ?? "No forward history"; }

  current() { return this.#current; }
}

module.exports = { baseConverter, isBalanced, BrowserHistory };
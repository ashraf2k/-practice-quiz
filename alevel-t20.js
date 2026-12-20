/* iLearn A Level topic 20: Further programming (Cambridge 9618, section 20)
   Textbook: Hodder "Cambridge International AS & A Level Computer Science", chapter 20 (pages 498-540).
   Past-paper style: 9618/31 Q11 (Prolog), 9618/32 Q10 to Q11 (random file with SEEK/GETRECORD, class Node, OOP terms),
   9618/33 Q11 (assembly with LDM, LDD, STO), and the Paper 4 practical papers 41, 42 and 43 (queue, class with file and exception handling,
   linked list and binary tree held in arrays).
   The Python programs on this page were run and their output copied here. The assembly traces and Prolog answers are produced by code
   (a small assembly simulator and a small Prolog engine are included below). */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx, fill = root.ILQ.fill;
  var PY = {
 "files": {
  "code": "import struct\n\n# serial text file: write, append, read\nf = open(\"scores.txt\", \"w\")\nf.write(\"Aisha,82\\n\")\nf.write(\"Omar,64\\n\")\nf.close()\nf = open(\"scores.txt\", \"a\")\nf.write(\"Lina,91\\n\")\nf.close()\nf = open(\"scores.txt\", \"r\")\nfor line in f:\n    name, mark = line.strip().split(\",\")\n    print(name, int(mark))\nf.close()\n\n# sequential file ordered on a key field: insert by writing a new file\ndef InsertSorted(old, new, key, record):\n    done = False\n    src = open(old, \"r\")\n    dst = open(new, \"w\")\n    for line in src:\n        if not done and key < int(line.split(\",\")[0]):\n            dst.write(record + \"\\n\")\n            done = True\n        dst.write(line)\n    if not done:\n        dst.write(record + \"\\n\")\n    src.close()\n    dst.close()\n\ng = open(\"seq.txt\", \"w\")\ng.write(\"101,Ali\\n205,Bea\\n340,Cy\\n\")\ng.close()\nInsertSorted(\"seq.txt\", \"seq2.txt\", 250, \"250,Dee\")\nprint(open(\"seq2.txt\").read().split())\n\n# random file: fixed-size records at an address calculated by a hash function\nRECORD = struct.Struct(\"i10s\")      # key (int) + name (10 bytes)\ndef Hash(key):\n    return key % 10\n\nrf = open(\"rand.dat\", \"w+b\")\nrf.write(b\"\\x00\" * RECORD.size * 10)   # 10 empty record slots\nfor key, name in [(205, \"Bea\"), (340, \"Cy\"), (101, \"Ali\")]:\n    rf.seek(Hash(key) * RECORD.size)\n    rf.write(RECORD.pack(key, name.encode()))\nrf.seek(Hash(340) * RECORD.size)\nkey, name = RECORD.unpack(rf.read(RECORD.size))\nprint(key, name.rstrip(b\"\\x00\").decode())\nrf.close()\nprint(Hash(205), Hash(340), Hash(101))",
  "out": "Aisha 82\nOmar 64\nLina 91\n['101,Ali', '205,Bea', '250,Dee', '340,Cy']\n340 Cy\n5 0 1"
 },
 "exc": {
  "code": "def SafeDivide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        print(\"Cannot divide by zero\")\n        return None\n\ndef ReadMark(text):\n    try:\n        mark = int(text)\n        if mark < 0 or mark > 100:\n            raise ValueError(\"out of range\")\n        return mark\n    except ValueError:\n        print(\"Invalid mark:\", text)\n        return -1\n\nprint(SafeDivide(10, 4))\nprint(SafeDivide(1, 0))\nprint(ReadMark(\"72\"), ReadMark(\"abc\"), ReadMark(\"150\"))\ntry:\n    f = open(\"nothing.txt\", \"r\")\nexcept FileNotFoundError:\n    print(\"File not found\")\nfinally:\n    print(\"Finished\")",
  "out": "2.5\nCannot divide by zero\nNone\nInvalid mark: abc\nInvalid mark: 150\n72 -1 -1\nFile not found\nFinished"
 },
 "oop": {
  "code": "class Shape:\n    def __init__(self, name):\n        self._name = name\n    def Area(self):\n        return 0\n    def Describe(self):\n        return self._name + \" with area \" + str(round(self.Area(), 2))\n\nclass Rectangle(Shape):\n    def __init__(self, length, breadth):\n        super().__init__(\"Rectangle\")\n        self.__length = length\n        self.__breadth = breadth\n    def Area(self):\n        return self.__length * self.__breadth\n\nclass Circle(Shape):\n    def __init__(self, radius):\n        super().__init__(\"Circle\")\n        self.__radius = radius\n    def Area(self):\n        return 3.142 * self.__radius ** 2\n\nfor s in [Rectangle(10, 17), Circle(20)]:\n    print(s.Describe())\n\nclass Greeting:\n    def Hello(self, name=None):\n        if name is None:\n            return \"Hello\"\n        return \"Hello \" + name\ng = Greeting()\nprint(g.Hello(), \"|\", g.Hello(\"Christopher\"))",
  "out": "Rectangle with area 170\nCircle with area 1256.8\nHello | Hello Christopher"
 }
};
  var LEFT = "\u2190";
  function tbl(heads, rows){
    return "<table class='ln-table'><tr>" + heads.map(function(h){ return "<th>" + h + "</th>"; }).join("") + "</tr>" +
      rows.map(function(r){ return "<tr>" + r.map(function(c){ return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
  }
  function pre(s){ return "<pre class='ln-pre'>" + String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</pre>"; }
  function steps(list){ return "<ol>" + list.map(function(s){ return "<li>" + s + "</li>"; }).join("") + "</ol>"; }
  function py(name){ return pre(PY[name].code); }
  function pyout(name){ return "<p><b>Output:</b></p>" + pre(PY[name].out); }

  /* ================= assembly simulator (instruction set from the syllabus) ================= */
  function runAsm(prog, mem, ix0){
    var byAddr = {}; prog.forEach(function(p){ byAddr[p[0]] = p; });
    var m = {}; Object.keys(mem).forEach(function(k){ m[k] = mem[k]; });
    function rd(a){ return m[a] === undefined ? 0 : m[a]; }
    var acc = 0, ix = 0, flag = false, pc = prog[0][0], rows = [], guard = 0;
    function num(o){ return typeof o === "string" && o.charAt(0) === "#" ? parseInt(o.slice(1), 10) : null; }
    while(byAddr[pc] && guard++ < 500){
      var p = byAddr[pc], op = p[1], o = p[2], next = pc + 1, imm = num(o), note = "";
      if(op === "LDM") acc = imm;
      else if(op === "LDD") acc = rd(o);
      else if(op === "LDI") acc = rd(rd(o));
      else if(op === "LDX") acc = rd(o + ix);
      else if(op === "LDR") ix = imm;
      else if(op === "MOV") ix = acc;
      else if(op === "STO"){ m[o] = acc; note = "[" + o + "] = " + acc; }
      else if(op === "ADD") acc = acc + (imm !== null ? imm : rd(o));
      else if(op === "SUB") acc = acc - (imm !== null ? imm : rd(o));
      else if(op === "INC"){ if(o === "IX") ix++; else acc++; }
      else if(op === "DEC"){ if(o === "IX") ix--; else acc--; }
      else if(op === "CMP"){ flag = acc === (imm !== null ? imm : rd(o)); note = flag ? "equal" : "not equal"; }
      else if(op === "CMI"){ flag = acc === rd(rd(o)); note = flag ? "equal" : "not equal"; }
      else if(op === "JMP"){ next = o; }
      else if(op === "JPE"){ if(flag) next = o; }
      else if(op === "JPN"){ if(!flag) next = o; }
      else if(op === "END"){ rows.push([pc, "END", acc, ix, ""]); break; }
      rows.push([pc, op + (o !== null && o !== undefined ? " " + o : ""), acc, ix, note]);
      if(op === "JMP" && next === pc) break;
      pc = next;
    }
    return { rows: rows, acc: acc, ix: ix, mem: m };
  }
  var MEM_A = { 230: 231, 231: 5, 232: 7, 233: 9, 234: 11, 235: 0 };
  var PROG_A = [[500, "LDM", "#230"], [501, "LDD", 230], [502, "LDI", 230], [503, "LDR", "#1"], [504, "LDX", 230], [505, "CMP", "#0"], [506, "JPE", 509], [507, "INC", "IX"], [508, "JMP", 504], [509, "JMP", 509]];
  var RUN_A = runAsm(PROG_A, MEM_A);
  var PROG_B = [[500, "LDM", "#0"], [501, "STO", 700], [502, "LDR", "#0"], [503, "LDX", 600], [504, "CMP", "#0"], [505, "JPE", 510], [506, "ADD", 700], [507, "STO", 700], [508, "INC", "IX"], [509, "JMP", 503], [510, "END", null]];
  var MEM_B = { 600: 4, 601: 9, 602: 2, 603: 0, 700: 0 };
  var RUN_B = runAsm(PROG_B, MEM_B);
  var PROG_C = [[200, "LDM", "#325"], [201, "STO", 900], [202, "LDD", 232], [203, "STO", 901], [204, "SUB", "#50"], [205, "STO", 902], [206, "LDD", 900], [207, "ADD", 580], [208, "SUB", 902], [209, "STO", 903], [210, "END", null]];
  var MEM_C = { 232: 120, 580: 26 };
  var RUN_C = runAsm(PROG_C, MEM_C);
  function asmTable(rows, limit){
    var r = limit ? rows.slice(0, limit) : rows;
    return tbl(["Address", "Instruction", "ACC", "IX", "Note"], r.map(function(x){ return [x[0], "<code>" + String(x[1]) + "</code>", x[2], x[3], x[4]]; }));
  }

  /* ================= a small Prolog engine, used to produce the query results ================= */
  var counter = 0;
  function splitTop(s, sep){ var out = [], d = 0, cur = ""; for(var i = 0; i < s.length; i++){ var c = s.charAt(i); if(c === "(") d++; if(c === ")") d--; if(c === sep && d === 0){ out.push(cur); cur = ""; } else cur += c; } if(cur.trim() !== "") out.push(cur); return out; }
  function pTerm(s){
    s = s.trim(); var m = /^([a-z][A-Za-z0-9_]*)\((.*)\)$/.exec(s);
    if(m) return { f: m[1], a: splitTop(m[2], ",").map(pTerm) };
    if(/^[A-Z_]/.test(s)) return { v: s };
    if(/^-?\d+(\.\d+)?$/.test(s)) return { n: parseFloat(s) };
    return { at: s };
  }
  function pGoal(s){
    s = s.trim();
    if(s.indexOf("\\+") === 0) return { not: pGoal(s.slice(2)) };
    if(/^[a-z][A-Za-z0-9_]*\(/.test(s)) return pTerm(s);
    var m = /^(.+?)\s*(>=|<=|>|<)\s*(.+)$/.exec(s);
    return { cmp: m[2], l: pTerm(m[1]), r: pTerm(m[3]) };
  }
  function parseKB(lines){
    return lines.join(" ").split(/\.\s+|\.$/).map(function(x){ return x.trim(); }).filter(Boolean).map(function(c){
      var parts = c.split(":-");
      return { head: pTerm(parts[0]), body: parts.length > 1 ? splitTop(parts[1], ",").map(pGoal) : [] };
    });
  }
  function walk(t, env){ while(t.v && env[t.v] !== undefined) t = env[t.v]; return t; }
  function unify(a, b, env){
    a = walk(a, env); b = walk(b, env);
    if(a.v){ if(b.v && a.v === b.v) return env; var e = {}; Object.keys(env).forEach(function(k){ e[k] = env[k]; }); e[a.v] = b; return e; }
    if(b.v) return unify(b, a, env);
    if(a.f || b.f){ if(!a.f || !b.f || a.f !== b.f || a.a.length !== b.a.length) return null; var e2 = env; for(var i = 0; i < a.a.length; i++){ e2 = unify(a.a[i], b.a[i], e2); if(!e2) return null; } return e2; }
    if(a.n !== undefined && b.n !== undefined) return a.n === b.n ? env : null;
    if(a.at !== undefined && b.at !== undefined) return a.at === b.at ? env : null;
    return null;
  }
  function rn(t, k){ if(t.v) return { v: t.v + "_" + k + (t.v === "_" ? "_" + (++counter) : "") }; if(t.f) return { f: t.f, a: t.a.map(function(x){ return rn(x, k); }) }; return t; }
  function rnGoal(g, k){ if(g.not) return { not: rnGoal(g.not, k) }; if(g.cmp) return { cmp: g.cmp, l: rn(g.l, k), r: rn(g.r, k) }; return rn(g, k); }
  function solve(goals, env, kb){
    if(!goals.length) return [env];
    var g = goals[0], rest = goals.slice(1), res = [];
    if(g.not){ return solve([g.not], env, kb).length ? [] : solve(rest, env, kb); }
    if(g.cmp){
      var l = walk(g.l, env), r = walk(g.r, env); if(l.n === undefined || r.n === undefined) return [];
      var ok = g.cmp === ">=" ? l.n >= r.n : g.cmp === "<=" ? l.n <= r.n : g.cmp === ">" ? l.n > r.n : l.n < r.n;
      return ok ? solve(rest, env, kb) : [];
    }
    kb.forEach(function(c){
      var k = ++counter, e = unify(g, rn(c.head, k), env);
      if(e) res = res.concat(solve(c.body.map(function(b){ return rnGoal(b, k); }).concat(rest), e, kb));
    });
    return res;
  }
  function show(t, env){ t = walk(t, env); if(t.v) return t.v.replace(/_\d+.*$/, ""); if(t.n !== undefined) return String(t.n); if(t.at !== undefined) return t.at; return t.f + "(" + t.a.map(function(x){ return show(x, env); }).join(",") + ")"; }
  // ask(kb, "language(Country,english)", "Country") -> list of values for that variable (unique, in order)
  function ask(kb, q, varName){
    var goals = splitTop(q, ",").map(pGoal), sols = solve(goals, {}, kb), out = [];
    sols.forEach(function(env){ var val = varName ? show({ v: varName }, env) : "true"; if(out.indexOf(val) < 0) out.push(val); });
    return out;
  }
  var KB1_TEXT = ["country(france).", "country(germany).", "country(japan).", "country(newZealand).", "country(england).", "country(switzerland).",
    "language(france,french).", "language(germany,german).", "language(japan,japanese).", "language(newZealand,english).", "language(england,english).", "language(switzerland,french).", "language(switzerland,german).", "language(switzerland,italian)."];
  var KB1 = parseKB(KB1_TEXT);
  var KB2_TEXT = ["bankAccount(laila,current,500).", "bankAccount(stefan,savings,50).", "bankAccount(paul,current,45).", "bankAccount(tasha,savings,5000).",
    "interest(twoPercent,current,500).", "interest(onePercent,current,0).", "interest(tenPercent,savings,5000).", "interest(fivePercent,savings,0).",
    "savingsRate(Name,Rate) :- bankAccount(Name,Type,Amount), interest(Rate,Type,Base), Amount >= Base."];
  var KB2 = parseKB(KB2_TEXT);
  var KB3_TEXT = ["customer(betty).", "customer(sammy).", "customer(petrov).", "device(large_tv).", "device(bluray_player).", "device(speaker).",
    "owns(large_tv,betty).", "owns(speaker,sammy).", "owns(large_tv,petrov).", "owns(bluray_player,petrov).",
    "mayBuy(D,A) :- device(D), customer(A), \\+ owns(D,A)."];
  var KB3 = parseKB(KB3_TEXT);

  var R_ENG = ask(KB1, "language(Country,english)", "Country"), R_SWISS = ask(KB1, "language(switzerland,Language)", "Language"),
      R_RATE_STEFAN = ask(KB2, "savingsRate(stefan,X)", "X"), R_RATE_TASHA = ask(KB2, "savingsRate(tasha,X)", "X"), R_RATE_LAILA = ask(KB2, "savingsRate(laila,X)", "X"),
      R_BUY_BETTY = ask(KB3, "mayBuy(D,betty)", "D"), R_BUY_PETROV = ask(KB3, "mayBuy(D,petrov)", "D"), R_OWNERS_TV = ask(KB3, "owns(large_tv,Owner)", "Owner");
  var KB1_TEXT_BLOCK = pre(KB1_TEXT.join("\n")), KB2_TEXT_BLOCK = pre(KB2_TEXT.join("\n").replace("savingsRate(Name,Rate) :-", "savingsRate(Name,Rate) :-\n    ").replace(/, /g, ",\n    ")), KB3_TEXT_BLOCK = pre(KB3_TEXT.join("\n").replace("mayBuy(D,A) :-", "mayBuy(D,A) :-\n    ").replace(/, /g, ",\n    "));

  var LESSONS = [

  /* ===================== 20.1 Programming paradigms ===================== */
  { id:"20.1a", code:"20.1.1", title:"What is a programming paradigm?",
    concept:
      "<p>A <b>programming paradigm</b> is a set of programming concepts, a style of writing programs. The paradigm decides how the program is organised and how problems are solved. Many languages support more than one paradigm (Python and Java support imperative and object-oriented programming).</p>" +
      tbl(["Paradigm", "Idea", "Typical use"], [
        ["<b>Low-level</b>", "Programs use the computer's own instruction set (assembly or machine code); the programmer controls specific registers and memory addresses", "Device drivers, embedded systems, programs needing fast and exact hardware control"],
        ["<b>Imperative (procedural)</b>", "A list of statements in the order they are carried out; structured with sequence, selection, iteration, procedures and functions", "Small to medium programs; the first style most students learn"],
        ["<b>Object-oriented (OOP)</b>", "A program is a set of <b>objects</b> that contain data and methods and send messages to each other; uses classes, encapsulation, inheritance and polymorphism", "Large, complex programs with many real-world things (games, business systems)"],
        ["<b>Declarative</b>", "The programmer states <b>facts and rules</b> and asks a <b>query</b> (goal); the system works out how to answer it", "Knowledge bases, expert systems, AI (Prolog); SQL queries work in a similar way"]]),
    example:
      "<p>The same task, 'find the area of a rectangle', in each paradigm:</p>" +
      "<ul><li><b>Low-level:</b> LDD Length, then multiply with repeated addition in a loop, then STO Area.</li><li><b>Imperative:</b> <code>area = length * breadth</code>, or a function <code>CalculateArea(l, b)</code>.</li><li><b>OOP:</b> a Rectangle object with the method <code>Area()</code>.</li><li><b>Declarative:</b> <code>area(rectangle(L,B), A) :- A is L * B.</code> and the query <code>area(rectangle(10,17), A).</code></li></ul>",
    checks:[
      mc("A programmer writes SQL to retrieve all customers over 18, without specifying the exact steps the DBMS should take to search for them. Which paradigm does this most resemble?", "Declarative", ["Imperative", "Low-level", "Object-oriented"], "The programmer states what is wanted, not the steps to find it, just as in Prolog."),
      mc("Which paradigm structures a program using sequence, selection and iteration, built from procedures and functions?", "Imperative (procedural)", ["Declarative", "Object-oriented", "Low-level"], "This is the defining structure of imperative/procedural programming."),
      mc("A banking simulation models each customer account as a separate unit holding its own data and methods, which interact with other accounts by sending messages. Which paradigm is this?", "Object-oriented", ["Declarative", "Low-level", "Imperative"], "Objects containing data and methods that communicate is the OOP approach."),
      mc("Which paradigm gives a programmer direct control over specific registers and memory addresses on the hardware?", "Low-level", ["Imperative", "Object-oriented", "Declarative"], "Low-level (assembly/machine code) programming works directly with hardware."),
      tx("State one reason a single large application might be written using more than one programming paradigm. [1]", [["suit","most appropriate","best fits","most suitable"],["different part","different task","different component","part of the problem"]], 1, "Different parts of a problem are often best solved using different paradigms, for example using object-oriented programming for the overall structure and declarative rules for a knowledge-based component.")
    ] },

  { id:"20.1b", code:"20.1.2", title:"Low-level programming: addressing modes",
    concept:
      "<p>Assembly language has one instruction for each machine-code instruction. The accumulator (ACC) holds the result of calculations; the index register (IX) is used for indexed addressing. The <b>addressing mode</b> says how the operand is used to find the data.</p>" +
      tbl(["Mode", "Instruction", "How the operand is used", "Example (with memory 230 = 231, 231 = 5)"], [
        ["<b>Immediate</b>", "LDM #n", "The operand <b>is</b> the value", "LDM #230 → ACC = 230"],
        ["<b>Direct</b>", "LDD address", "The operand is the <b>address</b> of the value", "LDD 230 → ACC = 231 (the contents of address 230)"],
        ["<b>Indirect</b>", "LDI address", "The contents of the address is itself <b>another address</b>; the value is at that second address", "LDI 230 → address 230 holds 231; address 231 holds 5; ACC = 5"],
        ["<b>Indexed</b>", "LDX address", "The address used is the operand <b>plus the contents of IX</b>", "IX = 1: LDX 230 → address 231 → ACC = 5"],
        ["<b>Relative</b>", "(jump by an offset)", "The address used is the <b>current address plus the operand</b>, so the code can be moved in memory", "At address 520, a relative jump of +5 goes to 525"]]) +
      "<p>Other instructions in the syllabus set: <code>LDR #n</code> (load IX), <code>MOV IX</code> (ACC to IX), <code>STO</code>, <code>ADD</code>, <code>SUB</code>, <code>INC</code>, <code>DEC</code> (ACC or IX), <code>JMP</code>, <code>CMP</code> and <code>CMI</code> (compare), <code>JPE</code> and <code>JPN</code> (jump if the compare was true or false), <code>IN</code>, <code>OUT</code>, <code>END</code>. A <b>symbolic address</b> uses a label instead of a number, so inserting an instruction does not mean changing every address.</p>",
    example:
      "<p>Running the first part of the textbook's program (memory 230 = 231, 231 = 5, 232 = 7, 233 = 9, 234 = 11, 235 = 0), simulated line by line:</p>" +
      asmTable(RUN_A.rows, 7) +
      "<p>LDM is immediate, LDD direct, LDI indirect, LDR immediate (into IX) and LDX indexed. <b>Exam link (June 2026 Paper 3):</b> an assembly program using LDM #325 and STO, then LDD, SUB #50, ADD and SUB, followed by the final contents of the three labelled locations.</p>",
    checks:[
      mc("Which addressing mode is used by the instruction LDD 330?", "Direct", ["Immediate", "Indirect", "Indexed"], "The operand 330 is the address whose contents are loaded, not the value itself."),
      mc("Memory address 330 holds 331, and address 331 holds 9. What is in ACC after LDI 330?", "9", ["331", "330", "0"], "Indirect addressing: address 330 holds 331, so the value loaded is the contents of address 331."),
      mc("IX = 3 and memory address 335 holds 20. What does LDX 332 load into ACC?", "20", ["3", "332", "335"], "The address actually used is the operand plus IX: 332 + 3 = 335."),
      mc("Which instruction loads a literal value directly into the accumulator, rather than treating the operand as an address?", "LDM #n", ["LDD address", "LDI address", "LDX address"], "Immediate addressing (LDM) uses the operand itself as the value."),
      tx("Explain why a symbolic address (a label) is normally used in assembly language instead of a fixed numeric address. [2]", [["insert","add instructions","extra instruction","change size","instructions are added"],["renumber","update every address","does not need updating","automatically adjusted"]], 2, "A symbolic address uses a label instead of a fixed number, so if instructions are inserted or removed and the code shifts in memory, the programmer does not need to manually renumber every address that referred to it.")
    ] },

  { id:"20.1c", code:"20.1.2", title:"Low-level programs: loops and arrays with the index register",
    concept:
      "<p>To process a list in assembly, store the items in consecutive addresses and use <b>indexed addressing</b>: change IX each time round the loop. There is only one general-purpose register (ACC), so intermediate results are stored in memory with STO. IX can only be changed with <code>LDR #n</code>, <code>INC IX</code>, <code>DEC IX</code> and <code>MOV IX</code>, so a loop usually ends when a special value (such as 0) is found in the data.</p>" +
      pre("      LDM #0\n      STO Total        // Total = 0\n      LDR #0           // IX = 0\nLoop: LDX Data         // ACC = Data[IX]\n      CMP #0           // end marker?\n      JPE Finish       // yes: leave the loop\n      ADD Total\n      STO Total        // Total = Total + item\n      INC IX\n      JMP Loop\nFinish: END"),
    example:
      "<p>The same program with real addresses. Data at 600 is 4, 9, 2, then 0 (the end marker). Total is address 700:</p>" +
      asmTable(RUN_B.rows.slice(0, 12)) + "<p>...(the loop repeats for the next items)...</p>" +
      "<p>When the program ends, address 700 holds <b>" + RUN_B.mem[700] + "</b> (4 + 9 + 2) and IX = " + RUN_B.ix + ".</p>" +
      "<p>The textbook program in the previous lesson is a different loop: it stops when it finds 0 and leaves IX = " + RUN_A.ix + ", the number of items before the 0 at address 235 (counting from 231).</p>",
    checks:[
      mc("A summing loop reads items at addresses 610 (6), 611 (3) and 612 (0, the end marker), adding each non-zero item to a running total stored at address 720. What is the final value at address 720?", "9", ["6", "3", "0"], "Only the non-zero items 6 and 3 are added before the end marker 0 is reached: 6 + 3 = 9."),
      mc("Using the same loop, what is the final value of IX when the loop stops, having just read the end marker at address 612?", "2", ["0", "1", "3"], "IX starts at 0 for address 610 and is incremented once per item, reaching 2 when it reads address 612."),
      mc("Why can IX in a loop like this only be changed using LDR, INC IX, DEC IX or MOV IX?", "Because the instruction set provides no other way to alter the index register directly", ["Because IX is actually just another name for ACC", "Because IX can only ever hold the value 0", "Because indexed addressing is not permitted in loops"], "These are the only instructions in the syllabus instruction set that affect IX."),
      mc("What is the purpose of a CMP #0 instruction immediately before a conditional jump in a loop like this one?", "It checks whether the current data item is the end marker", ["It permanently stops the whole program", "It resets the running total back to zero", "It swaps the contents of ACC and IX"], "The result of CMP sets the flag used by the following JPE/JPN instruction."),
      tx("Explain why an end marker value is often used to control a loop processing a list in assembly language, rather than a fixed count. [2]", [["unknown length","varying length","not know how many","different each time","vary"],["end marker","end-marker","sentinel","special value","signal the end","marks the end"]], 2, "The number of items in the list may vary and is not always known in advance, so a special end-marker value is placed after the last item, and the loop keeps processing items until it reads that marker.")
    ] },

  { id:"20.1d", code:"20.1.3", title:"Imperative (procedural) programming",
    concept:
      "<p>In <b>imperative</b> programming the programmer writes the steps in the order they must be carried out. <b>Structured (procedural) programming</b> organises these steps with:</p>" +
      "<ul><li>the three constructs: <b>sequence</b>, <b>selection</b> (IF, CASE) and <b>iteration</b> (FOR, WHILE, REPEAT);</li><li><b>procedures</b> (subroutines that do not return a value) and <b>functions</b> (return one value);</li><li><b>parameters</b> passed <b>by value</b> (a copy; the original is unchanged) or <b>by reference</b> (the subroutine can change the original);</li><li><b>local</b> variables (exist only inside the subroutine) and <b>global</b> variables (available everywhere; harder to maintain).</li></ul>" +
      "<p>Imperative programs are usually short, quick to run and easy to follow, but large programs are harder to manage than OOP programs. Using procedures and functions makes code easier to test, reuse and maintain.</p>",
    example:
      pre("PROCEDURE ShowArea(Length : REAL, Breadth : REAL)\n    OUTPUT \"Area is \", RectangleArea(Length, Breadth)\nENDPROCEDURE\n\nFUNCTION RectangleArea(Length : REAL, Breadth : REAL) RETURNS REAL\n    RETURN Length * Breadth\nENDFUNCTION\n\nCALL ShowArea(10, 17)") +
      "<p>In Python:</p>" + pre("def rectangle_area(length, breadth):\n    return length * breadth\n\ndef show_area(length, breadth):\n    print(\"Area is\", rectangle_area(length, breadth))\n\nshow_area(10, 17)      # Area is 170"),
    checks:[
      mc("A subroutine OUTPUT's a greeting but does not send any value back to the code that called it. What kind of subroutine is this?", "A procedure", ["A function", "A class", "A constructor"], "A procedure performs an action but does not return a value; a function does."),
      mc("A parameter is passed to a subroutine by reference. What happens to the original variable if the subroutine changes the parameter's value?", "The original variable is also changed", ["The original variable is unaffected", "The program stops with an error", "The original variable is deleted"], "Passing by reference gives the subroutine direct access to the original variable, not a copy."),
      mc("What is the scope of a variable declared inside a subroutine, with no special keyword to extend it?", "Local: it exists only inside that subroutine", ["Global: it is available to the whole program", "It is permanently stored on disk", "It behaves as a constant that cannot change"], "Local variables cannot be accessed from outside the subroutine in which they were declared."),
      mc("Which of these is a genuine benefit of splitting a large imperative program into procedures and functions?", "Each part can be tested and reused independently of the rest", ["The program automatically uses less memory", "All variables automatically become global", "Loops are no longer required anywhere in the program"], "Modular code is easier to test, debug and maintain."),
      tx("Explain the difference between passing a parameter by value and by reference. [2]", [["by value","copy","original unchanged","does not change"],["by reference","original variable","can change","is changed","changes"]], 2, "When a parameter is passed by value, the subroutine receives a copy, so changes inside the subroutine do not affect the original variable; when passed by reference, the subroutine can directly change the original variable itself.")
    ] },

  { id:"20.1e", code:"20.1.4", title:"Object-oriented programming: classes and objects",
    concept:
      "<p><b>Object-oriented programming (OOP)</b> models a problem as objects. The terminology you must know:</p>" +
      tbl(["Term", "Meaning"], [
        ["<b>Class</b>", "A template (blueprint) that defines the attributes and methods of a type of object"],
        ["<b>Object / instance</b>", "A particular occurrence of a class created while the program runs"],
        ["<b>Attribute (property)</b>", "A data item stored in the class (e.g. Name, Age)"],
        ["<b>Method</b>", "A procedure or function that is part of the class"],
        ["<b>Constructor</b>", "A method (called NEW in the pseudocode, <code>__init__</code> in Python) that creates and initialises a new object"],
        ["<b>Encapsulation</b>", "Putting the data and methods together in one unit (the class); attributes are <b>private</b> and methods <b>public</b>, so the data can be reached only through the methods"],
        ["<b>Data hiding</b>", "Restricting access to the data inside an object to protect its integrity"]]),
    example:
      "<p>Class definition in the Cambridge pseudocode (as used in the June 2026 Paper 3 for class Node):</p>" +
      pre("CLASS Pet\n    PRIVATE Name : STRING\n    PRIVATE Age : INTEGER\n    PUBLIC PROCEDURE NEW(NewName : STRING, NewAge : INTEGER)\n        Name " + LEFT + " NewName\n        Age " + LEFT + " NewAge\n    ENDPROCEDURE\n    PUBLIC FUNCTION GetName() RETURNS STRING\n        RETURN Name\n    ENDFUNCTION\nENDCLASS\n\nMyPet " + LEFT + " NEW Pet(\"Rex\", 4)") +
      "<p><b>Mark scheme points for such a question:</b> CLASS ... ENDCLASS; the attributes declared (PRIVATE) before the constructor with the right data types; the constructor written as PUBLIC PROCEDURE NEW ... ENDPROCEDURE with parameters; each parameter assigned to its attribute.</p>" +
      "<p>The beginning of the Python version is on the next pages (see the Pet class in the Paper 4 practice lesson).</p>",
    checks:[
      mc("A class BankAccount defines the attributes and methods common to all bank accounts, but does not itself represent any one customer's account. What is BankAccount?", "A template (blueprint) for creating BankAccount objects", ["An instance of itself, created while the program runs", "A single private attribute of the program", "A destructor used to end the program"], "A class defines what its objects will look like, without being an object itself."),
      mc("A program executes myAccount " + LEFT + " NEW BankAccount(\"J Lee\", 500). What is myAccount?", "An object (instance) of the BankAccount class", ["A brand new class in its own right", "A method belonging to BankAccount", "An attribute of some other class"], "myAccount is one particular occurrence of the BankAccount class, created while the program runs."),
      mc("Why are the Balance and PIN attributes of a BankAccount class usually declared PRIVATE?", "So they can only be read or changed through the class's own validated methods", ["So that they automatically take up less memory", "So that the class can be inherited more quickly", "So that the attributes are deleted when the program ends"], "This enforces encapsulation and protects the integrity of the data."),
      fill("Complete the constructor of the class Student.", "CLASS Student\n    PRIVATE Name : STRING\n    PRIVATE Mark : INTEGER\n    PUBLIC PROCEDURE {1}(NewName : STRING, NewMark : INTEGER)\n        Name " + LEFT + " NewName\n        Mark " + LEFT + " NewMark\n    {2}\n{3}", [["NEW", ["CREATE", "INIT", "CONSTRUCT"]], ["ENDPROCEDURE", ["ENDFUNCTION", "ENDIF", "END"]], ["ENDCLASS", ["ENDTYPE", "ENDPROCEDURE", "END CLASS"]]], "The constructor is a PUBLIC PROCEDURE NEW; the class definition ends with ENDCLASS."),
      tx("Explain what is meant by encapsulation, using a BankAccount class as your example. [2]", [["data and methods","attributes and methods","properties and methods","together with the methods","in a single unit","bundl"],["private","hidden","only through","protected","access only"]], 2, "Encapsulation is putting a class's data (such as Balance) together with the methods that use it (such as Deposit and Withdraw) in a single unit, with the attributes kept private so they can only be accessed or changed through the class's own public methods.")
    ] },

  { id:"20.1f", code:"20.1.4", title:"Getters, setters, constructors and destructors",
    concept:
      "<p>The basic methods in the life of an object:</p>" +
      "<ul><li><b>Constructor</b>: runs when the object is created; allocates memory and gives the attributes their first values.</li><li><b>Getter</b> (accessor): a method that <b>returns</b> the value of a private attribute.</li><li><b>Setter</b> (mutator): a method used to <b>change</b> the value of a private attribute. It can <b>validate</b> the new value, so the object stays valid.</li><li><b>Destructor</b>: a method run when an object is destroyed so its memory can be released (<code>__del__</code> in Python; Java and VB use garbage collection).</li></ul>",
    example:
      pre("CLASS Pet\n    PRIVATE Age : INTEGER\n    PUBLIC FUNCTION GetAge() RETURNS INTEGER      // getter\n        RETURN Age\n    ENDFUNCTION\n    PUBLIC PROCEDURE SetAge(NewAge : INTEGER)     // setter with validation\n        IF NewAge >= 0 THEN\n            Age " + LEFT + " NewAge\n        ENDIF\n    ENDPROCEDURE\nENDCLASS") +
      "<p>In Python, the double underscore makes an attribute private:</p>" +
      pre("class Pet:\n    def __init__(self, name, age):\n        self.__name = name\n        self.__age = age\n    def get_age(self):\n        return self.__age\n    def set_age(self, new_age):\n        if new_age >= 0:\n            self.__age = new_age") +
      "<p><b>Exam link (June 2026 Paper 3):</b> match the OOP terms to their descriptions: <i>setter</i> - a method used to change values in private attributes; <i>instance</i> - an occurrence of a class during execution; <i>aggregation</i> - one class contains another; <i>inheritance</i> - deriving new classes from existing classes.</p>",
    checks:[
      mc("A class Student has a private attribute Mark, and a method SetMark(NewMark) that only updates Mark if 0 <= NewMark <= 100. What happens if SetMark(150) is called?", "Mark is not updated, protecting it from an invalid value", ["Mark becomes 150 regardless of the check", "The whole program crashes immediately", "A brand new Student object is created"], "The setter validates the new value before deciding whether to store it."),
      mc("What is the purpose of a getter method such as GetMark()?", "To return the current value of a private attribute", ["To change the value of a private attribute", "To permanently delete the attribute", "To create a brand new object"], "Getters provide controlled read access to private data."),
      mc("What is the purpose of a constructor in a class such as Student?", "To create a new Student object and give its attributes their first values", ["To destroy a Student object once it is no longer needed", "To simply print the object's attributes to the screen", "To validate data already stored in an existing object"], "The constructor runs automatically when an object is first created."),
      mc("Why might using a setter be preferable to giving a program direct access to an attribute such as Mark?", "The setter can check that a new value is valid before it is stored", ["It makes the attribute visible to every other class automatically", "It is always faster than direct access", "It removes the need to ever declare the attribute"], "Validation inside a setter helps keep the object's data consistent and correct."),
      tx("Give the OOP term for each description: (a) a method that returns the value of a private attribute; (b) a method that runs automatically when an object is destroyed. [2]", [["getter","accessor"],["destructor"]], 2, "(a) getter (accessor); (b) destructor.")
    ] },

  { id:"20.1g", code:"20.1.4", title:"Inheritance, polymorphism and overloading",
    concept:
      "<p><b>Inheritance</b>: a <b>derived (child) class</b> gets the attributes and methods of a <b>base (parent, super) class</b> and can add its own. It represents an <b>'is a'</b> relationship (a circle <i>is a</i> shape). It avoids repeating code. In pseudocode: <code>CLASS Circle INHERITS Shape</code>; the child constructor calls the parent's with <code>SUPER.NEW(...)</code>.</p>" +
      "<p><b>Polymorphism</b>: a method is <b>redefined (overridden)</b> in a derived class, so the same method name does different things in different classes. The same call, <code>shape.Area()</code>, uses the correct version for the object.</p>" +
      "<p><b>Overloading</b>: the same method name is defined more than once in a class with different parameters (e.g. <code>Hello()</code> and <code>Hello(name)</code>). Python does this with default parameter values.</p>",
    example:
      pre("CLASS Shape\n    PROTECTED Name : STRING\n    PUBLIC FUNCTION Area() RETURNS REAL\n        RETURN 0\n    ENDFUNCTION\nENDCLASS\n\nCLASS Rectangle INHERITS Shape\n    PRIVATE Length, Breadth : REAL\n    PUBLIC PROCEDURE NEW(L : REAL, B : REAL)\n        SUPER.NEW(\"Rectangle\")\n        Length " + LEFT + " L\n        Breadth " + LEFT + " B\n    ENDPROCEDURE\n    PUBLIC FUNCTION Area() RETURNS REAL        // redefined: polymorphism\n        RETURN Length * Breadth\n    ENDFUNCTION\nENDCLASS") +
      "<p>The same idea in Python, run on the computer:</p>" + py("oop") + pyout("oop") +
      "<p>The base class provides Describe(); each derived class redefines Area(), and the correct Area() is used for each object.</p>",
    checks:[
      mc("A class Manager is derived from a class Employee. Which relationship does this represent?", "'Is a'", ["'Has a'", "'Uses a'", "'Is not a'"], "A manager is an employee, so Manager inherits from Employee."),
      mc("Both Employee and Manager define a method CalculatePay(), but calling it produces a different calculation depending on which class the object belongs to. This is ...", "polymorphism", ["inheritance", "encapsulation", "overloading"], "The same method name behaves differently for objects of different classes."),
      mc("A single class defines both Greet() and Greet(Title) as two versions of the same method, with different parameter lists. This is ...", "overloading", ["polymorphism", "inheritance", "aggregation"], "The same method name is defined more than once with different parameters, within one class."),
      mc("Which pseudocode call would a Manager class's constructor typically use to run the Employee class's constructor first?", "SUPER.NEW(...)", ["THIS.NEW(...)", "CALL Employee(...)", "NEW SUPER(...)"], "SUPER.NEW(...) calls the base class's constructor before the derived class adds its own initialisation."),
      tx("Describe how inheritance and polymorphism apply when a class Manager is derived from a class Employee. [3]", [["inherit","derived","child","base class","superclass","parent"],["methods","attributes","properties","data"],["redefine","redefined","override","overridden","own version","different version","polymorphism"]], 3, "Manager is a derived class of Employee, so it inherits Employee's attributes and methods. Manager can redefine (override) a method such as CalculatePay() so that it calculates pay differently for a manager; this is polymorphism, because the same method name behaves differently depending on the class of the object it is called on.")
    ] },

  { id:"20.1h", code:"20.1.4", title:"Containment (aggregation) and designing classes",
    concept:
      "<p><b>Containment (aggregation)</b>: one class contains objects of other classes (a <b>'has a'</b> relationship). An aeroplane <i>has</i> wings, seats and a cockpit; a flight has an array of passengers and an array of crew. Use <b>inheritance</b> for 'is a' and <b>containment</b> for 'has a'.</p>" +
      "<p><b>Designing classes for a problem:</b></p>" +
      steps(["Identify the <b>nouns</b> in the description: they are candidate classes and attributes.", "Identify the <b>verbs</b>: they become methods.", "Decide which attributes are private and write getters and setters.", "Decide whether classes are related by inheritance ('is a') or containment ('has a').", "Draw a <b>class diagram</b>: the class name, its attributes with data types, and its methods."]),
    example:
      pre("CLASS Passenger\n    PRIVATE FirstName : STRING\n    PRIVATE SeatNumber : STRING\n    PUBLIC PROCEDURE NEW(F : STRING, S : STRING) ... ENDPROCEDURE\nENDCLASS\n\nCLASS Flight\n    PRIVATE FlightID : STRING\n    PRIVATE Passengers : ARRAY[1:350] OF Passenger    // containment\n    PRIVATE NumberOfPassengers : INTEGER\n    PUBLIC PROCEDURE AddPassenger(P : Passenger) ... ENDPROCEDURE\nENDCLASS") +
      "<p>A Flight <i>has</i> Passengers, so it contains them. A part-time employee <i>is an</i> employee, so PartTime inherits from Employee.</p>" +
      "<p><b>Exam link:</b> the June 2026 Paper 3 question describing 'aggregation' as 'one class contains another class' or a 'has a' relationship.</p>",
    checks:[
      mc("A class Car contains an object of a class Engine as one of its attributes. Which OOP concept does this represent?", "Containment (aggregation)", ["Inheritance", "Polymorphism", "Overloading"], "A car has an engine: this is a 'has a' relationship, not an 'is a' one."),
      mc("Which of these relationships should be modelled using inheritance rather than containment?", "A SportsCar is a Car", ["A Car has an Engine", "A Garage has Cars", "A School has Classrooms"], "'Is a' relationships are modelled with inheritance; 'has a' relationships use containment."),
      mc("When analysing a written description of a problem in order to design classes, what do the nouns in the description typically become?", "Candidate classes and attributes", ["Methods", "Loop structures", "Constants only"], "Verbs become methods (actions); nouns become classes and their attributes."),
      mc("Which of these is an example of containment (aggregation) rather than inheritance?", "A University contains several Department objects", ["A Lecturer is a Person", "A Square is a Shape", "A Manager is an Employee"], "A university 'has' departments; the others are all 'is a' relationships."),
      tx("Explain the difference between inheritance and aggregation, using a Car and an Engine as your example. [2]", [["inheritance","is a","derived","child","base class","superclass"],["aggregation","containment","has a","contains","one class contains","object of another"]], 2, "Inheritance creates a derived class from a base class, representing an 'is a' relationship, such as SportsCar being a Car. Aggregation (containment) is when one class contains an object of another class, representing a 'has a' relationship, such as a Car containing an Engine object.")
    ] },

  { id:"20.1i", code:"20.1.5", title:"Declarative programming: facts and queries in Prolog",
    concept:
      "<p>In <b>declarative programming</b> you do not write the steps. You write <b>facts</b> (things that are known) and <b>rules</b> (relationships between facts) to form a <b>knowledge base</b>, then ask a <b>query</b> (a <b>goal</b>) and the system finds the answers. Facts and rules can be in any order. <b>Prolog</b> uses predicate logic:</p>" +
      "<ul><li>A <b>fact</b> is written in lower case and ends with a full stop: <code>country(france).</code> and <code>language(france,french).</code></li><li>A <b>variable</b> starts with an <b>upper-case</b> letter: <code>Country</code>.</li><li>A <b>query</b> looks for values that make the goal true. Results are given in the order the facts are stored; <code>false</code> means no answer.</li></ul>",
    example:
      "<p>Knowledge base:</p>" + KB1_TEXT_BLOCK +
      "<p><b>Query:</b> <code>language(Country,english).</code> → <b>" + R_ENG.join("; ") + "</b></p>" +
      "<p><b>Query:</b> <code>language(switzerland,Language).</code> → <b>" + R_SWISS.join("; ") + "</b></p>" +
      "<p><b>Query:</b> <code>language(japan,french).</code> → <b>" + (ask(KB1, "language(japan,french)").length ? "true" : "false") + "</b></p>" +
      "<p>(These results were produced by running the queries against the facts above.)</p>",
    checks:[
      mc("A knowledge base contains the lines fruit(apple). and colour(apple,red). What is colour(apple,red). an example of?", "A fact: a statement of something that is known", ["A query that is still waiting to be answered", "A loop that repeats until a condition is false", "A rule with a condition attached to it"], "Facts are written in lower case and end with a full stop, with no condition."),
      mc("Which of these is a valid Prolog variable name?", "Fruit", ["fruit", "red", "123"], "A variable must begin with an upper-case letter; the others are an atom, an atom, and a number."),
      mc("A knowledge base has facts fruit(apple)., fruit(banana)., fruit(grape)., colour(apple,red)., colour(banana,yellow)., colour(grape,green)., colour(grape,purple). What does the query colour(X,yellow). return?", "banana", ["apple", "grape", "false"], "Only banana has a colour fact matching yellow."),
      mc("Using the same knowledge base, what does the query colour(grape,Y). return?", "green, purple", ["red only", "yellow", "false"], "Grape has two colour facts, so both values are returned."),
      tx("Write a Prolog query to find all the fruits that are red, using the knowledge base above. [1]", [["colour","color"],["red"]], 1, "colour(X,red).")
    ] },

  { id:"20.1j", code:"20.1.5", title:"Declarative programming: writing rules",
    concept:
      "<p>A <b>rule</b> defines a new relationship using other facts. In Prolog: <code>head :- condition1, condition2.</code> The head is true if all the conditions are true. <code>:-</code> means <b>IF</b>, a comma means <b>AND</b>, <code>\\+</code> means <b>NOT</b>. Comparisons such as <code>Amount &gt;= Base</code> can be used.</p>" +
      "<p>In some exam papers the same rule is printed as <code>mayBuy(D, A) IF device(D) AND customer(A) AND NOT owns(D, A).</code> Both forms are accepted.</p>" +
      "<p>To <b>satisfy a goal</b>, Prolog tries each fact and rule in order, binding the variables, and <b>backtracks</b> to find every answer.</p>",
    example:
      "<p>Facts and a rule about a shop:</p>" + KB3_TEXT_BLOCK +
      "<p>Query <code>owns(large_tv,Owner).</code> → <b>" + R_OWNERS_TV.join("; ") + "</b>.</p>" +
      "<p>Query <code>mayBuy(D,betty).</code> (devices Betty could buy: devices she does not own) → <b>" + R_BUY_BETTY.join("; ") + "</b>.</p>" +
      "<p>Query <code>mayBuy(D,petrov).</code> → <b>" + R_BUY_PETROV.join("; ") + "</b>.</p>" +
      "<p><b>Bank account rules</b> (from the textbook):</p>" + KB2_TEXT_BLOCK +
      "<p><code>savingsRate(stefan,X).</code> → <b>" + R_RATE_STEFAN.join("; ") + "</b>. <code>savingsRate(tasha,X).</code> → <b>" + R_RATE_TASHA.join("; ") + "</b>, and <code>savingsRate(laila,X).</code> → <b>" + R_RATE_LAILA.join("; ") + "</b> (both the 2% and 1% rates are true for her, because she meets both minimum balances).</p>",
    checks:[
      mc("A loyalty scheme's knowledge base has customer(ana)., customer(ben)., points(ana,120)., points(ben,30)., reward(freeCoffee,100)., reward(freeCup,20)., and a rule canClaim(C,R) :- customer(C), points(C,P), reward(R,Need), P >= Need. What does :- mean here?", "IF", ["AND", "NOT", "OR"], "canClaim(C,R) is true IF all the conditions in the body are true."),
      mc("In the rule canClaim(C,R) :- customer(C), points(C,P), reward(R,Need), P >= Need., what does each comma between the conditions mean?", "AND", ["OR", "NOT", "IF"], "Every condition separated by a comma must be true for the rule to succeed."),
      mc("Using the loyalty scheme above, what does the query canClaim(ana,R). return?", "freeCoffee and freeCup", ["freeCoffee only", "freeCup only", "false"], "Ana has 120 points, which is enough for both freeCoffee (needs 100) and freeCup (needs 20)."),
      mc("Using the same knowledge base, what does the query canClaim(ben,R). return?", "freeCup only", ["freeCoffee only", "freeCoffee and freeCup", "false"], "Ben has 30 points: enough for freeCup (needs 20) but not freeCoffee (needs 100)."),
      tx("Write a Prolog rule canClaim(C, R) that is true when C is a customer whose points are at least the points needed to claim reward R. [4]", [["customer"],["points"],["reward"],["canclaim",">="]], 4, "canClaim(C,R) :- customer(C), points(C,P), reward(R,Need), P >= Need.")
    ] },

  /* ===================== 20.2 File processing and exception handling ===================== */
  { id:"20.2a", code:"20.2.1", title:"Serial text files: open, write, append, read, close",
    concept:
      "<p>A <b>serial file</b> stores records one after another in the order they were added (no order on a key). A <b>text file</b> stores lines of text. Every file operation follows the pattern <b>open → process → close</b>.</p>" +
      tbl(["Operation", "Pseudocode", "Python"], [
        ["Open for writing (creates or overwrites)", "OPENFILE \"Scores.txt\" FOR WRITE", "f = open(\"scores.txt\", \"w\")"],
        ["Open to add to the end", "OPENFILE \"Scores.txt\" FOR APPEND", "f = open(\"scores.txt\", \"a\")"],
        ["Open for reading", "OPENFILE \"Scores.txt\" FOR READ", "f = open(\"scores.txt\", \"r\")"],
        ["Write a line", "WRITEFILE \"Scores.txt\", Line", "f.write(line + \"\\n\")"],
        ["Read a line", "READFILE \"Scores.txt\", Line", "line = f.readline() or: for line in f:"],
        ["Test for the end of the file", "EOF(\"Scores.txt\")", "the for loop ends; readline() returns \"\""],
        ["Close", "CLOSEFILE \"Scores.txt\"", "f.close()"]]) +
      "<p>Opening a file for <b>write</b> destroys any existing content, so use <b>append</b> to add records. Always <b>close</b> the file so that data is saved and the file is released.</p>",
    example:
      pre("OPENFILE \"Scores.txt\" FOR READ\nWHILE NOT EOF(\"Scores.txt\")\n    READFILE \"Scores.txt\", Line\n    OUTPUT Line\nENDWHILE\nCLOSEFILE \"Scores.txt\"") +
      "<p>A Python program that writes, appends to and reads a serial file (this is the first part of the program on the next lesson; its output is shown there too):</p>" +
      pre(PY.files.code.split("# sequential file")[0].trim()) +
      "<p><b>Output of this part:</b></p>" + pre(PY.files.out.split("\n").slice(0, 3).join("\n")),
    checks:[
      mc("A program needs to add new entries to an existing log file, log.txt, without losing the entries already in it. Which file mode should it use to open the file?", "Append", ["Write", "Read", "Random"], "Write mode would overwrite and destroy the existing log entries."),
      mc("A program opens an existing file, log.txt, using write mode instead of append mode. What happens to its existing contents?", "They are replaced (the file is overwritten)", ["New data is added to the end", "The file is simply read without being changed", "Nothing at all happens to the file"], "Write mode always creates or overwrites a file."),
      mc("Why is it important for a program to close a text file once it has finished reading or writing to it?", "So that all the data is properly saved and the file is released for other programs to use", ["So that the file is automatically made larger", "So that the records inside it are automatically sorted", "So that the entire file is permanently deleted"], "An unclosed file risks losing buffered data and can remain locked."),
      mc("In a serial file, in what order are the records normally stored?", "The order in which they were added (chronological order)", ["Sorted on a key field", "At an address worked out by a hashing algorithm", "A random order decided by the operating system"], "Serial storage simply reflects the order records were written, with no key ordering."),
      tx("Describe the steps needed to read every record from a serial text file, from the first to the last. [3]", [["open","opens","opened"],["read","reads","reading","loop","while not"],["end of file","eof","until the end"],["close","closes","closed"]], 3, "Open the file for reading. Read and process each record in turn, repeating until the end of the file (EOF) is reached. Then close the file.")
    ] },

  { id:"20.2b", code:"20.2.1", title:"Sequential files",
    concept:
      "<p>A <b>sequential file</b> keeps its records in order of a <b>key field</b> (for example, the register number). To find a record it is read from the start (sequential access) until the key is found or a larger key is reached (then it is not in the file). Records cannot be inserted in the middle of a file, so to <b>insert</b> a record in the right place:</p>" +
      steps(["Open the old file for reading and a new file for writing.", "Copy records to the new file while their key is smaller than the key of the new record.", "Write the new record.", "Copy all the remaining records.", "Close both files, delete the old file and rename the new file to the old name."]),
    example:
      "<p>Python version, run on the computer (the sequential file holds keys 101, 205 and 340; the new record has key 250):</p>" +
      pre(PY.files.code.split("# sequential file ordered on a key field: insert by writing a new file\n")[1].split("# random file")[0].trim()) +
      "<p>Output of the program (3 lines for the serial file, then the sequential file after the insertion):</p>" + pre(PY.files.out.split("\n").slice(0, 4).join("\n")) +
      "<p>The new record <code>250,Dee</code> is written between 205 and 340.</p>",
    checks:[
      mc("What does a sequential file use to decide the order in which its records are stored?", "A key field", ["The time each record was accessed", "A hash function", "The size of each record"], "Records are kept in order of a chosen key field."),
      mc("A sequential file has records with keys 110, 225 and 390. A new record with key 300 is inserted. Which position will it occupy?", "Between 225 and 390", ["First", "Last", "Between 110 and 225"], "The new record must be placed so the file stays in ascending key order."),
      mc("Why must a brand new file be created when a record is inserted into the middle of a sequential file?", "A record cannot be inserted directly into the middle of an existing file, so all the records must be copied, in order, into a new file", ["Because the old file has simply run out of storage space", "Because sequential files can never be read back", "To convert the file into a random-access file"], "The old file is then deleted and the new file takes its name."),
      mc("Why can searching a sequential file sometimes stop before the end of the file is reached, even though the required record is not found?", "Because reaching a key larger than the one being searched for proves the record cannot be present", ["Because the file automatically closes itself after ten records", "Because every sequential file is limited to 100 records", "Because the search always stops at exactly the middle record"], "Since the file is in key order, a larger key means the required record would already have appeared if it existed."),
      tx("Explain one advantage a sequential file has over a purely serial file (one with no key order at all). [2]", [["ordered","sorted","key order","in order of key"],["search","stop early","quicker to search","do not need to read all","without reading every record"]], 2, "Because a sequential file's records are kept in key order, a search does not need to read every record: it can stop as soon as the key is found, or as soon as a larger key shows the record is not present, making searches quicker on average than in an unordered serial file.")
    ] },

  { id:"20.2c", code:"20.2.1", title:"Random files: hashing, SEEK, GETRECORD and PUTRECORD",
    concept:
      "<p>In a <b>random file</b> each record is stored at an <b>address calculated from its key</b> by a <b>hashing algorithm</b> (for example <code>Key MOD 10</code>). The record can be read or written directly (<b>direct access</b>), without reading the others. Records are all the same size. Pseudocode:</p>" +
      pre("OPENFILE \"Students.dat\" FOR RANDOM        // read and write\nSEEK \"Students.dat\", Address                 // go to the record position\nPUTRECORD \"Students.dat\", Student            // write the record there\nGETRECORD \"Students.dat\", Student            // read the record at that position\nCLOSEFILE \"Students.dat\"") +
      "<p>Two keys may hash to the same address (a <b>collision</b>); the program must then use the next free address (open hashing) or an overflow area (closed hashing).</p>" +
      "<p><b>Exam link (June 2026 Paper 3):</b> complete a function using OPENFILE ... FOR RANDOM, SEEK, GETRECORD, a selection statement and CLOSEFILE, <b>before</b> the RETURN statement:</p>" +
      pre("FUNCTION TempCheck(Position : INTEGER) RETURNS STRING\n    DECLARE Temperature : REAL\n    DECLARE Response : STRING\n    OPENFILE \"Temperatures.dat\" FOR RANDOM\n    SEEK \"Temperatures.dat\", Position\n    GETRECORD \"Temperatures.dat\", Temperature\n    IF Temperature > 0 THEN\n        Response " + LEFT + " \"Not freezing\"\n    ELSE\n        Response " + LEFT + " \"Freezing\"\n    ENDIF\n    CLOSEFILE \"Temperatures.dat\"\n    RETURN Response\nENDFUNCTION"),
    example:
      "<p>Python, with fixed-size records (an integer key and a name) and the hash <code>key MOD 10</code>:</p>" +
      pre(PY.files.code.split("# random file")[1].replace(/^[^\n]*\n/, "").trim()) +
      "<p>The last lines of the program's output are:</p>" + pre(PY.files.out.split("\n").slice(4).join("\n")) +
      "<p>The hash values: 205 → 5, 340 → 0, 101 → 1. The record for key 340 was read directly: <code>seek</code> moves to position 0, then the 14-byte record is read.</p>",
    checks:[
      mc("How is the storage address of a record in a random file normally found?", "By applying a hashing algorithm to the record's key", ["By reading every record in the file in turn", "By first sorting the whole file", "By looking up the current system date"], "A hash function calculates the address directly from the key, without reading other records."),
      mc("Using the hash Key MOD 7, what address is calculated for a record with key 233?", "2", ["7", "33", "1"], "233 MOD 7 = 2, since 233 = 33 × 7 + 2."),
      mc("Which pseudocode statement must be used to move to a specific record position in a random file before that record can be read or written?", "SEEK", ["OPENFILE", "CLOSEFILE", "RETURN"], "SEEK sets the current position; GETRECORD or PUTRECORD then acts at that position."),
      mc("Which pseudocode statement actually reads a record from a random file at the current position?", "GETRECORD", ["PUTRECORD", "SEEK", "OPENFILE"], "GETRECORD retrieves the record at the position set by SEEK; PUTRECORD would write one instead."),
      mc("What is meant by a collision when hashing is used to store records in a random file?", "Two different keys produce the same calculated address", ["A record is accidentally deleted by the program", "The file becomes too large to store on disk", "A key is entered with the wrong data type"], "The program must then use an overflow area or the next free address for one of the colliding records."),
      tx("Explain why direct (random) access is generally faster than sequential access when only a single record needs to be retrieved from a large file. [2]", [["direct","calculate the address","go straight to","hash"],["sequential","reading from the start","read every record before it","one at a time"]], 2, "With direct access the record's address is calculated straight from its key using a hashing algorithm, so the program can go directly to that position; with sequential access, every preceding record would have to be read first, which takes far longer for a large file.")
    ] },

  { id:"20.2d", code:"20.2.2", title:"Exceptions and exception handling",
    concept:
      "<p>An <b>exception</b> is an unexpected event during the running of a program that would make it stop (crash). <b>Exception handling</b> is code that traps the exception, so the program can show a helpful message and either recover or close down in an orderly way. This makes the program <b>robust</b>.</p>" +
      "<p><b>Typical exceptions:</b> dividing by zero; a file that does not exist; reaching the end of a file while reading; invalid data (text where a number is expected); lost connection to a device.</p>" +
      "<p>In Python: <code>try:</code> the code that might fail, <code>except</code> the type of error, then the recovery, and optionally <code>finally:</code> code that always runs (such as closing a file). Use exception handling when the error can be caused by something outside the program's control (files, user input, networks). Do not use it for errors that can be avoided with a simple check.</p>",
    example:
      py("exc") + pyout("exc") +
      "<p><b>Paper 4 note:</b> the practical papers award a mark for appropriate exception handling when a text file is opened and read, with a message output if the file cannot be found.</p>",
    checks:[
      mc("A program is running normally when the user's hard disk suddenly becomes full while the program is writing to a file. What is this unexpected event called?", "An exception", ["A planned end of a loop", "A syntax error found at compile time", "A comment left in the code"], "An exception is an unexpected event occurring while the program is running that would otherwise crash it."),
      mc("A program asks the user to type their age and then tries to convert the text they typed into an integer. Why is exception handling appropriate here?", "The user could type something that is not a valid number, which would otherwise crash the program", ["Converting text to an integer never produces an error", "Exception handling removes the need to read any input at all", "It guarantees the user will always type a valid age"], "User input is outside the program's control, so invalid text must be anticipated and trapped."),
      mc("Which of these situations is most likely to need exception handling, rather than a simple IF check?", "Opening a file that may have been deleted or moved by another program", ["Declaring an integer variable at the start of a program", "Adding together two integer constants", "Outputting a fixed message to the screen"], "The existence of an external file cannot be guaranteed in advance by the program itself."),
      mc("A try block fails and its except block runs, followed by code in a finally block. Under what circumstances does the finally block run?", "Always, whether or not an exception actually occurred", ["Only when no exception occurred", "Only when the except block itself also fails", "Only if the program is run a second time"], "A finally block is guaranteed to execute regardless of the outcome of the try block."),
      tx("Explain why exception handling is appropriate when converting user-entered text into a number, rather than simply trusting the input. [2]", [["invalid","not a number","non-numeric","wrong format","text instead of a number","not a valid number"],["crash","stop","message","robust","handle","trap","recover"]], 2, "A user could type text that is not a valid number, which would otherwise cause the conversion to fail and crash the program; exception handling traps this error, outputs a helpful message, and allows the program to recover or ask again rather than stopping unexpectedly.")
    ] }

  ];

  var TEST = {
    mcq:[
      mc("Which paradigm is a program that states facts and rules, and then asks a query, written in?", "Declarative", ["Imperative", "Low-level", "Object-oriented"], "Prolog is declarative."),
      mc("Memory address 230 holds 231 and address 231 holds 5. After LDI 230, ACC holds ...", "5", ["231", "230", "0"], "Indirect addressing."),
      mc("After the sum program in the lessons ends, what is stored at address 700?", String(RUN_B.mem[700]), ["13", "4", "0"], "4 + 9 + 2."),
      mc("A class Bus is derived from a class Vehicle. This is ...", "inheritance", ["aggregation", "overloading", "encapsulation"], "A bus is a vehicle."),
      mc("A class Flight contains an array of Passenger objects. This is ...", "aggregation (containment)", ["inheritance", "polymorphism", "a destructor"], "A flight has passengers."),
      mc("Which statement in the pseudocode reads a record from a random file at a position?", "GETRECORD after SEEK", ["READFILE only", "PUTRECORD", "OPENFILE FOR READ only"], "SEEK first, then GETRECORD."),
      mc("What is the purpose of a try ... except block?", "To trap an exception so the program does not crash", ["To speed up loops", "To declare variables", "To define a class"], "It handles the error."),
      mc("Using the shop knowledge base, which devices can Betty buy?", R_BUY_BETTY.join(" and "), ["large_tv", "all three", "none"], "She does not own bluray_player or speaker.")
    ],
    typed:[
      { q:"Explain the difference between a class and an object. [2]", groups:[["template","blueprint","definition","describes","defines","attributes and methods"],["instance","created from","occurrence","run time","real","example of"]], need:2, model:"A class is a template that defines the attributes and methods; an object is an instance of the class created while the program is running." },
      { q:"Write a Prolog query to find all the people who own the large TV in the shop knowledge base. [1]", groups:[["owns"],["large tv","large_tv","largetv"]], need:2, model:"owns(large_tv,Owner)." },
      { q:"Describe how a sequential file is searched for a record with a given key. [3]", groups:[["start","beginning","first"],["read","compare","check"],["end of file","larger","greater","found","not found"]], need:3, model:"Start at the beginning of the file and read each record in turn, comparing its key with the key required, until the key is found or a larger key (or the end of the file) shows that it is not in the file." }
    ]
  };

  root.ILEARN_UTIL = { runAsm: runAsm, parseKB: parseKB, ask: ask, KB1_TEXT: KB1_TEXT, KB2_TEXT: KB2_TEXT };
  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat(LESSONS);
  (root.ILEARN_TESTS = root.ILEARN_TESTS || {})[20] = TEST;
})(typeof window !== "undefined" ? window : this);

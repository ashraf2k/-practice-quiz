/* iLearn AS Level (11BR) -- Topic 9 Algorithm design and problem-solving (additional lessons). Each ends with a REAL Cambridge 9618 Paper 2 question marked on the mark-scheme points. */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx, fill = root.ILQ.fill, tbl = root.ASA.tbl, ASA = root.ASA;

  // ---- small flowchart-symbol legend icons (plain SVG, no animation needed) ----
  function symIcon(kind){
    var body = "";
    if(kind === "terminal") body = "<rect x='5' y='8' width='80' height='34' rx='17' ry='17' fill='none' stroke='var(--line)' stroke-width='2'/>";
    else if(kind === "io") body = "<polygon points='20,8 85,8 70,42 5,42' fill='none' stroke='var(--line)' stroke-width='2'/>";
    else if(kind === "decision") return "<svg viewBox='0 0 90 60' width='64' height='42' style='display:block;margin:0 auto'><polygon points='45,5 85,30 45,55 5,30' fill='none' stroke='var(--line)' stroke-width='2'/></svg>";
    else if(kind === "process") body = "<rect x='5' y='8' width='80' height='34' fill='none' stroke='var(--line)' stroke-width='2'/>";
    return "<svg viewBox='0 0 90 50' width='64' height='36' style='display:block;margin:0 auto'>" + body + "</svg>";
  }

  // ---- a hand-laid-out flowchart for the postage-cost worked example (original scenario) ----
  function postageFlowchart(){
    var L = []; // svg element strings
    function rect(x,y,w,h,rx){ L.push("<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='" + (rx||0) + "' fill='var(--surface)' stroke='var(--line)' stroke-width='2'/>"); }
    function diamond(cx,cy,hw,hh){ L.push("<polygon points='" + (cx-hw) + "," + cy + " " + cx + "," + (cy-hh) + " " + (cx+hw) + "," + cy + " " + cx + "," + (cy+hh) + "' fill='var(--surface)' stroke='var(--line)' stroke-width='2'/>"); }
    function io(cx,top,bot,hw){ L.push("<polygon points='" + (cx-hw+40) + "," + top + " " + (cx+hw) + "," + top + " " + (cx+hw-40) + "," + bot + " " + (cx-hw) + "," + bot + "' fill='var(--surface)' stroke='var(--line)' stroke-width='2'/>"); }
    function txt(x,y,s,size){ L.push("<text x='" + x + "' y='" + y + "' text-anchor='middle' font-size='" + (size||13) + "' fill='var(--ink)' font-family='inherit'>" + s + "</text>"); }
    function vline(x,y1,y2){ L.push("<line x1='" + x + "' y1='" + y1 + "' x2='" + x + "' y2='" + (y2-9) + "' stroke='var(--line)' stroke-width='2'/>"); L.push("<polygon points='" + (x-6) + "," + (y2-9) + " " + (x+6) + "," + (y2-9) + " " + x + "," + y2 + "' fill='var(--line)'/>"); }
    function hline(x1,x2,y){ L.push("<line x1='" + x1 + "' y1='" + y + "' x2='" + (x2-9) + "' y2='" + y + "' stroke='var(--line)' stroke-width='2'/>"); L.push("<polygon points='" + (x2-9) + "," + (y-6) + " " + (x2-9) + "," + (y+6) + " " + x2 + "," + y + "' fill='var(--line)'/>"); }
    // Start
    rect(85,10,130,40,20); txt(150,35,"Start");
    vline(150,50,78);
    // Input
    io(150,78,128,85); txt(150,98,"INPUT Weight",12); txt(150,115,"(kg)",12);
    vline(150,128,156);
    // Decision 1
    diamond(150,211,95,55); txt(150,206,"Weight",12); txt(150,221,"&le; 1?",12);
    hline(245,345,211); txt(295,201,"Yes",12);
    rect(345,189,150,44); txt(420,216,"Cost &larr; 5");
    vline(150,266,294); txt(163,284,"No",12);
    // Decision 2
    diamond(150,349,95,55); txt(150,344,"Weight",12); txt(150,359,"&le; 5?",12);
    hline(245,345,349); txt(295,339,"Yes",12);
    rect(345,327,150,44); txt(420,354,"Cost &larr; 12");
    vline(150,404,432); txt(163,422,"No",12);
    // Process (else branch)
    rect(65,438,170,44); txt(150,465,"Cost &larr; 25");
    // merge lines
    L.push("<line x1='420' y1='233' x2='420' y2='560' stroke='var(--line)' stroke-width='2'/>");
    L.push("<line x1='420' y1='371' x2='420' y2='560' stroke='var(--line)' stroke-width='2'/>");
    L.push("<line x1='150' y1='482' x2='150' y2='560' stroke='var(--line)' stroke-width='2'/>");
    hline(420,160,560);
    vline(150,560,578);
    // Output
    io(150,583,633,95); txt(150,603,"OUTPUT",12); txt(150,620,"Cost",12);
    vline(150,633,655);
    // End
    rect(85,665,130,40,20); txt(150,690,"End");
    return "<div class='an-wrap'><svg viewBox='0 0 560 720' style='width:100%;height:auto;display:block;max-width:420px;margin:0 auto'>" + L.join("") + "</svg>" +
      "<p class='an-cap'>A parcel costs $5 up to 1&nbsp;kg, $12 up to 5&nbsp;kg, and $25 above that. Follow the arrows: each diamond asks one question, and only one path is taken each time the flowchart runs.</p></div>";
  }

  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat([

  { id:"9.1.1a", code:"9.1.1", title:"Abstraction: keep what matters, hide the rest",
    concept:
      "<p><b>Abstraction</b> means <b>filtering out unnecessary detail</b> so you keep only the information that the problem needs. A London Underground map is the classic example: it shows stations and connections, but not the real distances or street layout.</p>" +
      "<ul><li><b>Purpose / benefit:</b> it makes the problem <b>easier to design, implement and solve</b>.</li><li>To abstract a problem, ask for each piece of information: <b>'Is it needed by this module? What for?'</b></li><li>Abstraction also decides which <b>operations</b> the model needs (for example add a member to a list, remove a member).</li></ul>",
    example:
      "<p>A fitness club stores name, address, email, mobile number, date of birth and interests for every member. A new module only sends personalised text messages about a class. It needs: <b>mobile number</b> (to send the text), <b>name</b> (to personalise it), and <b>exercise interest</b> (to know who to text). It does <b>not</b> need the address, email or date of birth &mdash; abstraction leaves them out.</p>" +
      "<p><b>Always justify:</b> in the exam each item needs its reason, linked to the scenario.</p>",
    checks:[
      mc("What is abstraction?", "Removing unnecessary detail to keep only what is needed", ["Breaking a problem into modules", "Thoroughly testing a finished program", "Converting code to machine code"], "Abstraction filters out unnecessary information."),
      mc("Which is an advantage of abstraction?", "It makes the problem easier to solve", ["It makes programs run on any computer", "It removes the need for testing", "It encrypts the data"], "Less detail means a simpler problem."),
      mc("A map of a bus network shows stops and routes but not building heights. This is an example of&hellip;", "Abstraction", ["Decomposition", "Iteration", "Validation"], "Unneeded detail is left out."),
      tx("State one advantage of applying abstraction to a problem. [1]", [["easier","simpler","simplif","less complex","reduce"]], 1, "It makes the problem easier to design, implement or solve."),
      ASA.pp("9618/21 May/June 2024 · Question 7(a)", "Pick the three items the text-message module truly needs, and justify each with the scenario (send the message, personalise it, decide who is interested).",
        [ ASA.text("(a)(i)", 1, "A fitness club stores for each member: name, home address, email address, mobile phone number, date of birth and the exercise(s) they are interested in. A new module will send personalised text messages to each member interested in a planned class. The process of abstraction is used to filter out unnecessary information. State one advantage of applying abstraction to this problem.",
            [ ["To make the solution easier to design / implement / solve", ["easier", "simpler", "simplif", "less complex", "reduce"]] ],
            { lead: "1 mark for:", lines: 2 }),
          ASA.text("(a)(ii)", 3, "Identify three items of information that will be required by the new module. Justify your choices with reference to the given scenario.",
            [ ["Mobile phone number: to send the text message", ["mobile", "phone number", "telephone number", "cell number"], ["send", "text", "message", "contact", "sms"]], ["Name: to personalise the text message", ["name"], ["personal", "address the", "greet", "message"]], ["Exercise interest: to determine whether this member would be interested", ["interest", "exercise", "class"], ["determine", "interested", "which members", "who to", "select", "relevant", "decide", "filter"]] ],
            { lead: "1 mark for each item with its justification:", lines: 4 }),
          ASA.text("(a)(iii)", 2, "Identify two operations that would be required to process data when the new module receives a text message back from a member.",
            [ ["Add the member to a list of those interested in the new class", ["add", "list", "interested", "join", "sign up", "register", "enrol", "record"]], ["Remove the member from future SMS messages (when the reply is STOP)", ["remove", "stop", "opt out", "delete", "unsubscribe", "future"]] ],
            { lead: "Examples (1 mark each):", lines: 3 }) ])
    ] },

  { id:"9.2.3a", code:"9.2.3", title:"Stepwise refinement: from one idea to pseudocode-ready steps",
    concept:
      "<p><b>Stepwise refinement</b> means starting with a general description of the algorithm and breaking it into smaller, more detailed steps until each step can be written as one pseudocode statement. The steps use <b>words, not code</b> (structured English).</p>" +
      "<ol><li>Write the whole task in one line.</li><li>Split into: <b>initialise</b>, <b>input/process</b> (inside a loop if repeated), <b>output</b>.</li><li>Make every step <b>precise</b>: say what is compared, what is added, how many repetitions.</li><li>Check you can see the three constructs: <b>sequence</b>, <b>selection</b> (a check) and <b>iteration</b> (a repeat).</li></ol>" +
      "<p>A logic statement (a condition) such as <i>'greater than 29 and less than 71'</i> is a correct way to define 30&ndash;70 inclusive.</p>",
    example:
      "<p>Task: 'Total the numbers between 30 and 70 inclusive out of 100 numbers.' Refinement: (1) set the total to zero; (2) input a number; (3) check whether the number is greater than 29 and less than 71; (4) if so, add it to the total; (5) repeat from step 2 for 100 numbers; (6) output the total.</p>" +
      "<p>The constructs needed: <b>iteration</b> (count-controlled loop) and <b>selection</b> (IF statement).</p>",
    checks:[
      mc("In stepwise refinement, the steps should be written&hellip;", "In words that describe each action, not in pseudocode statements", ["Written entirely as machine code", "As flowcharts only, never in words", "In the shortest possible form"], "The question says do not use pseudocode."),
      mc("Which two constructs, besides sequence, are needed to total only values between 30 and 70 from 100 inputs?", "Iteration and selection", ["Recursion and arrays", "Selection only", "Files and records"], "A loop for 100 inputs and an IF for the range."),
      mc("Which condition tests that N is between 30 and 70 inclusive?", "N &gt; 29 AND N &lt; 71", ["N &gt; 30 AND N &lt; 70", "N &lt; 29 OR N &gt; 71", "N = 30 OR N = 70"], "Inclusive integers: greater than 29 and less than 71."),
      tx("Write the first two steps of a refined algorithm to total 100 numbers (do not use pseudocode). [2]", [["total","sum"],["zero","0","initial","set"],["input","enter","read"]], 3, "Step 1: set the total to zero. Step 2: input a number."),
      ASA.pp("9618/21 October/November 2023 · Question 2", "Think in order: initialise the total, input, check the range, add if true, repeat for 100 numbers, output the total after the loop. No code!",
        [ ASA.text("(a)", 5, "An algorithm is expressed as follows: input 100 numbers, one at a time; keep a total of all numbers input that have a value between 30 and 70 inclusive and output this total after the last number has been input. Outline, using stepwise refinement, the five steps for this algorithm which could be used to produce pseudocode. Do not use pseudocode statements in your answer.",
            [ ["MP1 Set total to zero", ["total", "sum"], ["zero", "0", "initial", "reset"]], ["MP2 Input a number", ["input", "enter", "read", "get"]], ["MP3 Check if the number is greater than 29 and less than 71", ["29", "71", "30", "70", "between"], ["greater", "less", "more", "check", "test", "between", "inclusive", "range"]], ["MP4 If the check is true, add the number to the total", ["add"], ["total", "sum"]], ["MP5 Repeat from step 2 for 100 numbers // 99 more times", ["repeat", "loop", "100 times", "99", "100 iterations", "until 100", "for 100"]], ["MP6 Output the total (after the last number)", ["output", "display", "print"], ["total", "sum"]] ],
            { lead: "One mark for each step, maximum 5:", max: 5, lines: 6 }),
          ASA.text("(b)", 2, "Sequence is one programming construct. Identify two other programming constructs that will be required when the algorithm is converted into pseudocode.",
            [ ["An iterative construct // a (count-controlled) loop", ["iterat", "loop", "repetition", "repeat", "for", "while"]], ["A selection construct // an IF statement", ["selection", "if", "case", "condition", "decision"]] ],
            { lead: "1 mark each:", lines: 3 }) ])
    ] },

  { id:"9.2.4a", code:"9.2.4", title:"Flowcharts: symbols, and converting to and from pseudocode",
    concept:
      "<p>A <b>flowchart</b> is a diagram that shows the structure of an algorithm using an agreed set of symbols joined by <b>flow lines</b>. Every pseudocode statement maps onto one of four shapes:</p>" +
      tbl(["Symbol", "Pseudocode it represents"], [
        [symIcon("terminal"), "<b>Start</b> / <b>End</b> &mdash; one of each, every flowchart"],
        [symIcon("io"), "<code>INPUT</code> or <code>OUTPUT</code>"],
        [symIcon("decision"), "<code>IF</code> or <code>CASE</code> &mdash; and the test part of <code>FOR</code>, <code>REPEAT</code> or <code>WHILE</code>"],
        [symIcon("process"), "<b>Assignment</b> (<code>&larr;</code>), including a calculation or a call to a pre-defined process"]
      ]) +
      "<p>A loop is simply a flow line that <b>returns</b> to an earlier point in the diagram instead of continuing downwards &mdash; there is no separate 'loop' symbol.</p>" +
      "<h4>Converting between the three forms</h4>" +
      "<p>Structured English, a flowchart and pseudocode describe the <b>same</b> algorithm at different levels of formality. To convert a flowchart to pseudocode: follow the arrows from <b>Start</b>; write one pseudocode statement for each symbol you pass through, in order; every diamond becomes an <code>IF &hellip; THEN &hellip; ELSE &hellip; ENDIF</code> (or part of a loop); a flow line that joins two paths back together marks where the <code>ENDIF</code> belongs.</p>",
    example:
      "<p><b>Worked example:</b> a courier charges for a parcel using its weight: <b>$5</b> up to 1&nbsp;kg, <b>$12</b> up to 5&nbsp;kg, and <b>$25</b> above that.</p>" +
      postageFlowchart() +
      "<p>Following the diamonds in order (nested IF, matching the flowchart's own nesting) gives:</p>" +
      ASA.pre("INPUT Weight\nIF Weight <= 1\n   THEN\n      Cost <- 5\n   ELSE\n      IF Weight <= 5\n         THEN\n            Cost <- 12\n         ELSE\n            Cost <- 25\n      ENDIF\nENDIF\nOUTPUT Cost") +
      "<p>Notice how the diagram's two diamonds become two <b>nested</b> <code>IF</code> statements, and the point where the three flow lines rejoin (just above <b>OUTPUT</b>) is where both <code>ENDIF</code>s have closed.</p>",
    checks:[
      mc("Which flowchart symbol represents an INPUT or OUTPUT statement?", "A parallelogram", ["A diamond", "A rectangle", "A rounded (stadium) shape"], "INPUT and OUTPUT are drawn as a parallelogram."),
      mc("Which flowchart symbol represents an assignment statement such as Cost <- 5?", "A rectangle", ["A diamond", "A parallelogram", "A rounded (stadium) shape"], "A plain process box represents an assignment."),
      mc("How is a loop shown on a flowchart?", "A flow line returns (points back) to an earlier part of the diagram", ["With a special hexagon symbol", "By drawing the diamond twice", "Loops cannot be shown on a flowchart"], "There is no separate loop symbol; the returning flow line is what makes the loop."),
      mc("A flowchart has one diamond testing 'Weight <= 1?' followed on its NO branch by a diamond testing 'Weight <= 5?'. What should the pseudocode look like?", "A nested IF: the second IF is inside the ELSE of the first", ["Two separate, unrelated IF statements, one after the other", "A single IF with no ELSE at all", "A FOR loop repeated twice"], "A diamond reached only on another diamond's NO branch becomes a nested IF inside that ELSE."),
      tx("Explain why there is no separate flowchart symbol for a loop. [1]", [["return","points back","flow line","earlier","repeat"]], 1, "A loop is shown by a flow line returning to an earlier point in the diagram, rather than by a dedicated symbol."),
      ASA.pp("9618/21 May/June 2025 · Question 2(a)", "The flowchart's two decision diamonds test the ranges in the wrong order, so a value between 2000 and 4000 never reaches the branch that sets BonusPay to 10. Swapping the two diamonds (so the lower range is tested first) fixes it &mdash; exactly like the postage example above, where the smallest range must be tested first.",
        [ ASA.text("(a)(i)", 1, "A function CalculateBonus() calculates bonus pay based on the value of sales: below 2000 dollars, 0; between 2000 and 4000 inclusive, 10; above 4000, 100. A flowchart for the function first sets BonusPay to 0, inputs ValueOfSales, then asks 'Is ValueOfSales &gt; 4000?' &mdash; if YES it sets BonusPay to 100; otherwise it asks 'Is ValueOfSales &gt;= 2000?' &mdash; if YES it should set BonusPay to 10. The flowchart contains a logic error: BonusPay is never set to 10, even when ValueOfSales is between 2000 and 4000 inclusive. Explain why this error occurs.",
            [ ["The two decision (diamond) boxes are in the wrong order / the first decision tests the wrong range first", ["wrong order", "order", "first decision", "first condition", ">= 2000", ">=2000", "2000", "checks", "greater than 4000", "> 4000"]] ],
            { lead: "1 mark for:", lines: 3 }),
          ASA.text("(a)(ii)", 1, "Explain how this error could be corrected.",
            [ ["Swap the two decision boxes around / the first decision should check for values greater than or equal to 2000 and the second for values above 4000", ["swap", "reorder", "re-order", "change the order", "other way", "reverse", "switch", "first decision box should", "check for values greater than or equal to 2000", "check >= 2000", "check >=2000"]] ],
            { lead: "1 mark for:", lines: 3 }) ]),
      tx("A flowchart starts, inputs a value called Hours, then has a decision diamond testing 'Hours &gt; 40?'. The YES branch sets Pay to Hours * 30; the NO branch sets Pay to Hours * 20. Both branches then rejoin, output Pay, and the flowchart ends. Write the equivalent pseudocode.", [["if"], ["else"], ["endif"], ["output"]], 4, "INPUT Hours\nIF Hours > 40 THEN\n   Pay " + "\u2190" + " Hours * 30\nELSE\n   Pay " + "\u2190" + " Hours * 20\nENDIF\nOUTPUT Pay"),
      fill("The flowchart below: Start, INPUT Count, decision 'Count &lt; 10?' &mdash; on YES it outputs Count, adds 1 to Count and loops back to the decision; on NO it goes to End. Complete the pseudocode.", "INPUT Count\n{1} Count < 10\n   OUTPUT Count\n   Count " + "\u2190" + " Count + 1\n{2}", [["WHILE", ["REPEAT", "FOR"]], ["ENDWHILE", ["UNTIL", "NEXT"]]], "The flow line that returns to the decision is a WHILE loop: the condition is tested first (pre-condition), so the loop can run zero times if Count already reaches 10."),
      tx("A flowchart's only symbols, in order, are: Start, an input parallelogram for a value called Code, a process rectangle that sets Valid to TRUE, an output parallelogram for Valid, then End. Write the pseudocode for this flowchart.", [["input"], ["valid"], ["output"]], 3, "INPUT Code\nValid " + "\u2190" + " TRUE\nOUTPUT Valid"),
      mc("A flowchart is being converted to pseudocode. Which symbol should be converted FIRST?", "The Start terminal symbol", ["The last decision diamond", "The End terminal symbol", "Whichever symbol is nearest the bottom of the page"], "Pseudocode is written by following the flow lines from Start, converting one symbol at a time in the order the algorithm actually runs.")
    ] }

  ]);
})(typeof window !== "undefined" ? window : this);

/* iLearn AS Level (11BR) -- Topic 12 Software development (additional lessons). Each ends with a REAL Cambridge 9618 Paper 2 question marked on the mark-scheme points. */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx, fill = root.ILQ.fill, tbl = root.ASA.tbl, ASA = root.ASA;
  var ARR = "\u2190";

  // ---- a hand-laid-out structure chart: Update calling Sub-A / Sub-B / Sub-C via a selection diamond ----
  function structureChart(){
    var L = [];
    function box(cx,cy,w,h,label){ L.push("<rect x='" + (cx-w/2) + "' y='" + (cy-h/2) + "' width='" + w + "' height='" + h + "' fill='var(--surface)' stroke='var(--line)' stroke-width='2'/>"); L.push("<text x='" + cx + "' y='" + (cy+5) + "' text-anchor='middle' font-size='14' font-weight='700' fill='var(--ink)'>" + label + "</text>"); }
    function line(x1,y1,x2,y2){ L.push("<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "' stroke='var(--line)' stroke-width='2'/>"); }
    function lbl(x,y,s,anchor){ L.push("<text x='" + x + "' y='" + y + "' text-anchor='" + (anchor||"middle") + "' font-size='11' fill='var(--accent)'>" + s + "</text>"); }
    box(300,32,150,44,"Update");
    line(300,54,300,88);
    L.push("<polygon points='300,88 318,106 300,124 282,106' fill='var(--surface)' stroke='var(--line)' stroke-width='2'/>"); // selection diamond
    lbl(330,100,"selection");
    line(300,124,300,140); line(300,140,110,140); line(300,140,300,140); line(300,140,490,140);
    line(110,140,110,160); line(300,140,300,160); line(490,140,490,160);
    box(110,185,120,44,"Sub-A"); box(300,185,120,44,"Sub-B"); box(490,185,120,44,"Sub-C");
    lbl(75,150,"Name"); lbl(145,172,"P2");
    lbl(265,150,"P1"); lbl(335,172,"T1");
    return "<div class='an-wrap'><svg viewBox='0 0 600 230' style='width:100%;height:auto;display:block;max-width:480px;margin:0 auto'>" + L.join("") + "</svg>" +
      "<p class='an-cap'>Update calls either Sub-A, Sub-B or Sub-C (the diamond means selection). The labelled lines are the parameters: Name passes into Sub-A, P2 passes back; P1 passes into Sub-B, T1 passes back.</p></div>";
  }

  // ---- a hand-laid-out state-transition diagram: a simple login check ----
  function stateDiagram(){
    var L = [];
    function circle(cx,cy,r,label){ L.push("<circle cx='" + cx + "' cy='" + cy + "' r='" + r + "' fill='var(--surface)' stroke='var(--line)' stroke-width='2'/>"); L.push("<text x='" + cx + "' y='" + (cy+5) + "' text-anchor='middle' font-size='13' font-weight='700' fill='var(--ink)'>" + label + "</text>"); }
    function arrow(x1,y1,x2,y2){ L.push("<line x1='" + x1 + "' y1='" + y1 + "' x2='" + x2 + "' y2='" + y2 + "' stroke='var(--line)' stroke-width='2' marker-end='url(#sdArrow)'/>"); }
    L.push("<defs><marker id='sdArrow' markerWidth='8' markerHeight='8' refX='7' refY='4' orient='auto'><path d='M0,0 L8,4 L0,8 z' fill='var(--line)'/></marker></defs>");
    arrow(40,70,95,70); // START arrow
    L.push("<text x='20' y='63' font-size='11' fill='var(--muted)'>START</text>");
    circle(130,70,45,"LoggedOut");
    circle(380,70,45,"LoggedIn");
    arrow(175,60,335,60); L.push("<text x='255' y='48' text-anchor='middle' font-size='11' fill='var(--accent)'>Correct password | ShowMenu</text>");
    arrow(335,85,175,85); L.push("<text x='255' y='105' text-anchor='middle' font-size='11' fill='var(--accent)'>Log out | ShowLogin</text>");
    L.push("<path d='M 100,35 C 70,5 100,5 125,30' fill='none' stroke='var(--line)' stroke-width='2' marker-end='url(#sdArrow)'/>");
    L.push("<text x='70' y='8' text-anchor='middle' font-size='11' fill='var(--accent)'>Wrong password | ShowError</text>");
    return "<div class='an-wrap'><svg viewBox='0 0 470 140' style='width:100%;height:auto;display:block;max-width:480px;margin:0 auto'>" + L.join("") + "</svg>" +
      "<p class='an-cap'>Two states, three arrows: a correct password moves LoggedOut &rarr; LoggedIn; logging out reverses it; a wrong password loops back to LoggedOut (and outputs an error) without changing state.</p></div>";
  }

  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat([

  { id:"12.1.1a", code:"12.1.1", title:"The program development life cycle: stages and models",
    concept:
      "<p>A <b>program development life cycle</b> divides the development of a program into stages so that the work is organised, checked and maintainable.</p>" +
      tbl(["Stage", "Typical activities"], [["<b>Analysis</b>", "interview the client about problems with the current system; define requirements; feasibility study"], ["<b>Design</b>", "structure charts, flowcharts, pseudocode; define <b>records and file structures</b>"], ["<b>Coding</b>", "implement the algorithm in a programming language; iterative testing of modules"], ["<b>Testing</b>", "test plans, test data; <b>walkthrough</b>; alpha, beta and acceptance testing"], ["<b>Maintenance</b>", "corrective, adaptive (e.g. <b>run on new hardware</b>), perfective (e.g. faster response)"]]) +
      tbl(["Model", "Features", "Suits"], [["<b>Waterfall</b>", "stages in strict order, each finished before the next; needs high stakeholder involvement at the start; <b>no working software until late</b>; hard to cope with changing requirements", "stable, well-understood requirements"], ["<b>Iterative</b>", "build, test and review repeatedly; early versions / prototypes", "requirements likely to change"], ["<b>RAD</b> (rapid application development)", "quickly built prototypes, continuous user feedback, reusable components", "need to get to market fast"]]) +
      "<p><b>Beta testing</b> is the final stage before release: a small group of potential users tries the software in the real world, reports problems and suggests improvements, which are addressed before the program is sold.</p>",
    example:
      "<p>A company must launch a website first, but the console's features are still changing. Waterfall is a poor fit: <b>no working software until late</b> (slower to market than competitors) and <b>changes to requirements are slow to apply</b>. An <b>iterative</b> or <b>RAD</b> model lets early versions be demonstrated and updated.</p>",
    checks:[
      mc("During which stage of the program development life cycle are flowcharts and pseudocode typically produced?", "Design", ["Analysis", "Coding", "Testing"], "Design uses structure charts, flowcharts and pseudocode to plan a solution."),
      mc("A company updates its software so it will run under a new version of the operating system. Which type of maintenance is this?", "Adaptive", ["Corrective", "Perfective", "Preventive"], "Adaptive maintenance changes a program to suit a new environment."),
      mc("Which is a disadvantage of the waterfall model for a project with rapidly changing requirements?", "There is no working software until late in the process", ["It is always the fastest model to use", "It cannot be used for large projects", "It never includes a design stage"], "Waterfall's strict stages delay a working version and slow changes."),
      mc("Which group typically carries out beta testing?", "A small group of potential users outside the development team", ["Only the original programmers", "The company's competitors", "An automated compiler"], "Beta testing uses real, potential users before general release."),
      tx("State one feature of the RAD (rapid application development) model. [1]", [["prototype","feedback","reusable","quick"]], 1, "Quickly built prototypes with continuous user feedback and reusable components."),
      ASA.pp("9618/21 May/June 2023 · Question 5 and 9618/21 October/November 2024 · Question 5(a)", "Waterfall problems: no early prototype, slow to change requirements. Better model: iterative / RAD. Final testing stage before release: beta.",
        [ ASA.text("(a)(i)", 2, "A company wants to be first to market a website for a new games console. The requirements for the website are likely to change as more information about the console is made available. The company has decided to use a program development life cycle based on the waterfall model. Give two reasons why this may not be the most appropriate model.",
            [ ["No working software until late in the life cycle, so slower to market // does not allow early versions / prototypes", ["no working", "late", "slower to market", "prototype", "early version", "until the end"]], ["More difficult / slower to cope with changes to the requirements", ["change", "requirement", "flexib"]], ["Needs high involvement / feedback of the stakeholders / client", ["stakeholder", "client", "customer", "feedback", "involvement"]] ],
            { lead: "One mark per point, maximum 2:", lines: 3 }),
          ASA.fields("(a)(ii)", 1, "Identify a more appropriate program development life cycle model for this scenario.",
            [ ["Model", ["iterative", "rad", "rapid application development", "agile"], "text", "Iterative / RAD", 1] ],
            { lead: "1 mark for:" }),
          ASA.text("(b)", 3, "The website has been running in test mode for several weeks. Identify and describe a final stage of testing that should take place before the website is made available to all customers.",
            [ ["Stage: beta testing", ["beta"]], ["Testing is carried out by a small group of (potential) users", ["small group", "potential users", "users", "customers", "real users", "selected"]], ["Users check that the software works as required / identify errors, and give feedback or suggestions", ["feedback", "suggest", "report", "errors", "works as required", "problems", "real world"]], ["Problems / suggestions identified are addressed before the program is sold", ["addressed", "fixed", "before the program is sold", "before release", "before it is released", "improv"]] ],
            { lead: "1 mark for the stage and max 2 for the description:", max: 3, lines: 4 }),
          ASA.fields("(2024 N21 Q5(a))", 5, "Name the life cycle stage for each activity.<br>1. The walkthrough method is used.<br>2. An algorithm is implemented in a programming language.<br>3. The client is interviewed about problems with the current system.<br>4. The program is modified to run on new hardware.<br>5. Records and file structures are defined.",
            [ ["1", ["testing"], "text", "Testing", 1], ["2", ["coding", "programming"], "text", "Coding", 1], ["3", ["analysis"], "text", "Analysis", 1], ["4", ["maintenance"], "text", "Maintenance", 1], ["5", ["design"], "text", "Design", 1] ],
            { lead: "One mark per row:" }) ])
    ] },

  { id:"12.2.1a", code:"12.2.1", title:"Structure charts and state-transition diagrams",
    concept:
      "<h4>Structure chart</h4>" +
      "<p>A <b>structure chart</b> shows how a program is broken into <b>modules</b> and how they are linked:</p>" +
      "<ul><li>Each <b>box</b> is a module (procedure or function); lines join a module to the modules it <b>calls</b>.</li><li>Labelled <b>arrows</b> show data passed in (parameters) and returned.</li><li>A <b>diamond</b> means <b>selection</b>: the module calls <b>either one of</b> the modules below it, decided at run time.</li><li>A <b>curved arrow</b> means <b>iteration</b>: the lower modules are called repeatedly.</li></ul>" +
      structureChart() +
      "<h4>Deriving pseudocode from a structure chart</h4>" +
      "<p>Each box becomes a <b>module header</b>. Decide <code>PROCEDURE</code> or <code>FUNCTION</code> from how its result is used: if a value comes back through a <b>parameter</b> (an arrow pointing back up, like P2 and T1 above), that parameter must be <code>BYREF</code>; if a single value comes back to be used directly in a calculation, write a <code>FUNCTION</code> that <code>RETURNS</code> it instead.</p>" +
      "<h4>State-transition diagram</h4>" +
      "<p>A <b>state-transition diagram</b> shows the <b>states</b> of a system (circles), the <b>inputs</b> that cause a move, the <b>outputs</b> produced, and the next state. Each arrow is labelled <code>input | output</code> (for example <code>A1 | X1</code>). A table of 'current state, input, output, next state' converts directly into the diagram, one arrow per row, starting from the START arrow.</p>" +
      stateDiagram(),
    example:
      "<p>Module <code>Update</code> has a diamond above Sub-A, Sub-B and Sub-C. It means that Update calls <b>either</b> Sub-A <b>or</b> Sub-B <b>or</b> Sub-C, depending on a condition. Compare this with a loop symbol, where it would call them repeatedly.</p>" +
      "<p>Reading the diagram above: Sub-A receives <code>Name</code> and passes <code>P2</code> back, so its header is <code>PROCEDURE Sub-A(Name : STRING, BYREF P2 : BOOLEAN)</code>. Sub-B receives <code>P1</code> and its result <code>T1</code> is used directly in a calculation, so it is written as a <code>FUNCTION</code> instead: <code>FUNCTION Sub-B(P1 : REAL) RETURNS REAL</code>.</p>" +
      "<p>State table row <code>S1, A1, X1, S2</code>: draw an arrow from S1 to S2 labelled <code>A1 | X1</code>. In the login diagram above, the row would read: current state <code>LoggedOut</code>, input <code>Correct password</code>, output <code>ShowMenu</code>, next state <code>LoggedIn</code>.</p>",
    checks:[
      mc("What does a curved arrow above the modules on a structure chart represent?", "Iteration", ["Selection", "Sequence", "A foreign key"], "A curved arrow shows the lower modules being called repeatedly."),
      mc("In a structure chart, what do labelled arrows between modules usually represent?", "Parameters passed between the modules", ["The order the modules were written in", "The number of times a module is tested", "The file size of each module"], "Arrows show data passed in and returned between modules."),
      mc("In a state-transition diagram, what does a circle normally represent?", "A state", ["An input", "An output", "A module"], "Circles represent the states of the system."),
      mc("A state-transition table has the row: current state S2, input B3, output Y2, next state S3. Which arrow should be drawn?", "An arrow from S2 to S3 labelled B3 | Y2", ["An arrow from S3 to S2 labelled Y2 | B3", "An arrow from S2 to S2 labelled B3 | Y2", "No arrow is required for this row"], "Each row becomes one arrow from its current state to its next state, labelled input | output."),
      tx("State what a diamond symbol on a structure chart represents. [1]", [["selection","decision"]], 1, "Selection: the module calls one of the modules below it, decided at run time."),
      mc("On a structure chart, a module Validate receives a value and passes a changed value back through a parameter (not through RETURN). How should Validate be written in pseudocode?", "As a PROCEDURE, with the parameter declared BYREF", ["As a FUNCTION that RETURNS the value", "As a PROCEDURE, with the parameter passed by value", "As a CASE statement"], "A value handed back through a parameter (rather than RETURN) needs a PROCEDURE with a BYREF parameter."),
      ASA.pp("9618/21 May/June 2024 · Question 7(b)(i) and 9618/22 Oct/Nov 2023 · Question 7(b)", "Two points: reference to selection / a decision, and naming all the lower modules (Sub-A, Sub-B, Sub-C).",
        [ ASA.text("(b)(i)", 2, "A structure chart shows the module Update with a diamond symbol beneath it, joined to the three modules Sub-A, Sub-B and Sub-C. Explain the meaning of the diamond symbol in the chart.",
            [ ["Reference to selection / a decision / an IF", ["selection", "decision", "if ", "either", "one of", "choose", "choice", "condition"]], ["Naming all three modules correctly: Update calls either Sub-A, Sub-B or Sub-C", ["sub-a", "sub a", "suba"], ["sub-b", "sub b", "subb"], ["sub-c", "sub c", "subc"]] ],
            { lead: "One mark for reference to selection and one mark for naming the modules:", lines: 3, scheme: "<p>Means that Update calls (one of) either Sub-A, Sub-B or Sub-C.</p><p>One mark for each point: reference to selection / decision / if; naming all of the modules correctly.</p>" }) ]),
      fill("A structure chart shows module Check passing a value IN to module Validate through parameter Code, and receiving a value back through parameter Result (an arrow pointing back up). Complete Validate's pseudocode header.", "{1} Validate(Code : INTEGER, {2} Result : BOOLEAN)", [["PROCEDURE", ["FUNCTION"]], ["BYREF", ["BYVAL"]]], "A value that comes back up the chart through a labelled parameter (not through RETURN) must be written as a PROCEDURE with that parameter declared BYREF."),
      tx("A structure chart shows module GetTotal called below module Report, with GetTotal receiving a parameter Items (type INTEGER) and its result used directly in a calculation inside Report (an arrow labelled Sum returning a REAL value). Write the pseudocode header for GetTotal.", [["function"], ["gettotal"], ["returns"], ["real"]], 4, "FUNCTION GetTotal(Items : INTEGER) RETURNS REAL")
    ] },

  { id:"12.3.1b", code:"12.3.1", title:"Test data, test plans, walkthroughs and maintenance",
    concept:
      "<p>A <b>test plan</b> lists each test: the <b>type of test data</b>, the <b>value</b> and the <b>expected result</b>. For a check like 'is the value from 24 to 37 inclusive':</p>" +
      tbl(["Type of test data", "Examples", "Expected"], [["Normal", "30", "TRUE"], ["Boundary / extreme (on the edge)", "24 and 37 (just inside) / 23 and 38 (just outside)", "TRUE / FALSE"], ["Abnormal", "12, 99, -5, \"hello\"", "FALSE (rejected)"]]) +
      tbl(["Testing method", "Meaning"], [["<b>Walkthrough</b>", "a person traces through the program by hand using test data; needs the <b>code or specification</b> and the <b>test plan</b> (so all paths can be tested)"], ["<b>White-box / black-box</b>", "testing with / without knowledge of the code"], ["<b>Stub / module testing</b>", "test one module on its own"], ["<b>Integration testing</b>", "modules proven to work separately are combined and tested together"], ["<b>Alpha / beta / acceptance</b>", "developers / selected users / the client"]]) +
      tbl(["Maintenance", "Reason"], [["Corrective", "fix faults found after release"], ["Adaptive", "change to suit a new environment (hardware, OS, law)"], ["<b>Perfective</b>", "improve performance or usability (e.g. a <b>faster response</b>)"]]),
    example:
      "<p>For the range check 24&ndash;37, a good plan includes <b>23 (FALSE)</b>, <b>24 (TRUE)</b>, <b>37 (TRUE)</b> and <b>38 (FALSE)</b> &mdash; the boundaries &mdash; plus a normal value like 30 and an abnormal value like 99. Once the function works alone, joining it with the other modules and testing again is <b>integration testing</b>.</p>",
    checks:[
      mc("A validation check accepts ages from 0 to 120 inclusive. Which value is a boundary test just inside the valid range?", "120", ["121", "50", "-1"], "120 is the upper boundary value that should still be accepted."),
      mc("What is required before a walkthrough can be carried out?", "The program code or specification, and a test plan", ["A compiled executable only, with no test data", "Access to the end users of the system", "A completed beta testing report"], "A walkthrough traces test data through the code or specification."),
      mc("Two modules that have each been tested separately are now combined and tested together. What is this called?", "Integration testing", ["Walkthrough", "Alpha testing", "Unit testing"], "Integration testing checks that combined modules work correctly together."),
      mc("A company changes its software to comply with a new data protection law. What type of maintenance is this?", "Adaptive", ["Corrective", "Perfective", "Preventive"], "Adaptive maintenance adjusts software to a new external requirement."),
      tx("State one example of abnormal test data for a field that only accepts whole numbers. [1]", [["letter","text","decimal","out of range","negative"]], 1, "A value such as text, a decimal point, or a number clearly outside the expected range."),
      ASA.pp("9618/21 October/November 2024 · Question 5(b) and 9618/23 May/June 2023 · Question 5", "Write four test lines in the form 'value → expected result' for the 24 to 37 check. Boundary values give the marks (24, 37 TRUE; 23, 38 FALSE).",
        [ ASA.text("(b)(i)", 4, "The program contains a validation function that takes an integer value, returns TRUE if the value is within the range 24 to 37 inclusive, and otherwise returns FALSE. Define a test plan to thoroughly test the function. The first row is: Normal, 30, TRUE. Write four more rows as: type of data, value, expected result (e.g. 'boundary 24 TRUE').",
            [ ["23 (just below the range) with expected result FALSE", ["re:\\b23\\b[^0-9a-z]{0,10}\\s*(abnormal|boundary|extreme|invalid|false)?[^0-9]{0,25}false"]], ["24 (lower boundary) with expected result TRUE", ["re:\\b24\\b[^0-9]{0,30}true"]], ["37 (upper boundary) with expected result TRUE", ["re:\\b37\\b[^0-9]{0,30}true"]], ["38 (just above the range) with expected result FALSE", ["re:\\b38\\b[^0-9]{0,30}false"]], ["25 or 36 (just inside) with expected result TRUE", ["re:\\b(25|36)\\b[^0-9]{0,30}true"]], ["An abnormal value outside the range with expected result FALSE", ["re:(abnormal)[^0-9]{0,15}\\b(\\d{1,3}|-\\d+)\\b[^0-9]{0,15}false"]] ],
            { lead: "One mark per row (full table below), maximum 4:", max: 4, lines: 6, scheme: "<table class='ln-table'><tr><th>Type of test data</th><th>Test data value</th><th>Expected result</th></tr><tr><td>Abnormal</td><td>12 (&lt; 23)</td><td>FALSE</td></tr><tr><td>Abnormal / Boundary / Extreme</td><td>23</td><td>FALSE</td></tr><tr><td>Boundary / Extreme</td><td>24</td><td>TRUE</td></tr><tr><td>Boundary</td><td>25</td><td>TRUE</td></tr><tr><td>Boundary</td><td>36</td><td>TRUE</td></tr><tr><td>Boundary / Extreme</td><td>37</td><td>TRUE</td></tr><tr><td>Abnormal / Boundary / Extreme</td><td>38</td><td>FALSE</td></tr><tr><td>Abnormal</td><td>99 (&gt; 38)</td><td>FALSE</td></tr></table><p>Max 4 marks.</p>", model: "boundary 23 FALSE boundary 24 TRUE boundary 37 TRUE boundary 38 FALSE" }),
          ASA.fields("(b)(ii)", 1, "The function is tested on its own. When it is shown to work correctly it will be combined with other modules and testing will continue. Identify the type of testing that this represents.",
            [ ["Type of testing", ["integration", "integration testing"], "text", "Integration (testing)", 1] ],
            { lead: "1 mark for:" }),
          ASA.fields("(2023 J23 Q5(b))", 1, "Changes are made to a released program to improve the speed of response. State the type of maintenance that has been applied.",
            [ ["Maintenance type", ["perfective"], "text", "Perfective", 1] ],
            { lead: "1 mark for:" }) ])
    ] },

  { id:"12.3.1c", code:"12.3.1", title:"Analysing and amending an existing program",
    concept:
      "<p>Maintenance is not only about fixing faults: a very common Paper 2 task is to <b>read an existing, working program</b> and <b>amend it to enhance its functionality</b> &mdash; add a feature, change a rule, or make it more useful &mdash; without breaking what already works.</p>" +
      "<h4>A method for amending an existing program</h4>" +
      "<ol><li><b>Analyse first:</b> trace through the existing code (by hand, with a trace table if needed) until you are sure what it currently does, line by line.</li><li><b>Locate the change:</b> find exactly where the new requirement fits &mdash; a new variable to declare, a new IF, an extra loop, a change to a condition.</li><li><b>Make the smallest change that works:</b> reuse the existing variables, constructs and style rather than rewriting the whole procedure.</li><li><b>Check nothing else breaks:</b> re-trace the amended code, including the normal, boundary and abnormal cases it already had to handle.</li></ol>",
    example:
      "<p>An existing procedure totals the marks in an array and outputs the total. The new requirement: also output the <b>average</b>. The existing loop and total variable are reused; only <b>one new variable</b> (for the count, if not already available) and <b>one new line</b> (<code>Average " + "\u2190" + " Total / Count</code>, output after the loop) are added &mdash; the loop itself does not need to change.</p>" +
      "<pre class='ln-pre'>PROCEDURE FindTotal(Marks : ARRAY[1:30] OF INTEGER)\n  DECLARE Total : INTEGER\n  Total " + "\u2190" + " 0\n  FOR Index " + "\u2190" + " 1 TO 30\n    Total " + "\u2190" + " Total + Marks[Index]\n  NEXT Index\n  OUTPUT Total\n  " + "// amendment: also output the average" + "\n  DECLARE Average : REAL\n  Average " + "\u2190" + " Total / 30\n  OUTPUT Average\nENDPROCEDURE</pre>",
    checks:[
      mc("Before amending an existing program to add a new feature, what should the programmer do first?", "Analyse the existing code to be sure what it currently does", ["Delete the existing code and start again", "Change the output statements only", "Ask the end user to test the unmodified program"], "You must understand the current behaviour before safely changing it."),
      mc("A procedure already validates that an input is between 1 and 10. It must now also reject non-integer input. Which approach best enhances functionality while reducing risk?", "Add the new check alongside the existing one, re-using the existing variables and structure", ["Rewrite the whole procedure from scratch", "Remove the existing range check so the new check is easier to add", "Ask the user to only ever type integers"], "Reusing the existing structure and making the smallest change needed reduces the risk of introducing new errors."),
      mc("After amending an existing program, what should be done before it is considered complete?", "Re-test the amended code, including cases it already had to handle correctly", ["Nothing further is needed once the new feature compiles", "Only the new feature needs to be tested, not the rest of the program", "The original test plan should be deleted"], "An amendment can break existing behaviour, so the original (normal, boundary, abnormal) cases must be re-checked too."),
      tx("A program that stores student marks in an array is to be amended so that, as well as printing the total, it also prints the highest mark. State one existing part of the program that could be reused rather than rewritten. [1]", [["loop","array","declaration","total","variable"]], 1, "The existing loop that passes through the array (and variables already declared, such as the array itself) can be reused; only a new variable and a comparison need to be added."),
      tx("Explain why re-tracing a program's normal, boundary and abnormal test cases is still necessary after making a small amendment to add a new feature. [2]", [["break","still work","existing","unintended"],["correct","unaffected","continue to work","no new errors"]], 2, "A change made in one place can have an unintended effect elsewhere in the program, so the cases that already worked correctly must be re-checked to confirm the amendment has not introduced a new error.")
    ] }

  ]);
})(typeof window !== "undefined" ? window : this);

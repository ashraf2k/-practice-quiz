/* iLearn topic 8: Programming (Cambridge IGCSE Computer Science 0478)
   All code uses the exam pseudocode conventions from the syllabus. */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx, fill = root.ILQ.fill;
  function pre(s){ return "<pre class='ln-pre'>" + s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;") + "</pre>"; }
  var LESSONS = [

  // ---------- 8.1 Programming concepts ----------
  { id:"8.1.1", code:"8.1.1", title:"Variables and constants",
    concept:
      "<p>A program stores data in the computer's memory. A <b>variable</b> is a named memory location whose value <b>can change</b> while the program runs. A <b>constant</b> is a named memory location whose value is set once and <b>cannot change</b> while the program runs.</p>" +
      "<p>The name is called an <b>identifier</b>. Identifiers use letters and digits only, start with a capital letter, and use mixed case, e.g. <code>TotalToPay</code>.</p>" +
      "<ul><li><b>Declare</b> a variable: <code>DECLARE Score : INTEGER</code></li><li><b>Declare</b> a constant: <code>CONSTANT HourlyRate ← 6.50</code> (only a literal value can be used)</li><li><b>Assign</b> a value with the arrow: <code>Score ← 10</code></li></ul>" +
      "<p>Use a <b>constant</b> for a value that never changes (e.g. a tax rate): the program is easier to read and you only update the value in one place.</p>",
    example:
      pre("DECLARE Score : INTEGER\nCONSTANT Bonus ← 5\nScore ← 10\nScore ← Score * 2 + Bonus\nOUTPUT Score") +
      "<p>Step by step: Score is 10; then <code>10 * 2 + 5 = 25</code>; so <b>25</b> is output. The right-hand side is worked out first, then stored in the variable on the left.</p>",
    checks:[
      mc("A programmer wants to store a value that stays fixed throughout a program, such as the number of hours in a day. Which keyword should be used to declare it?", "CONSTANT", ["DECLARE","INPUT","OUTPUT"], "CONSTANT is used for a named value that is set once and cannot be changed while the program runs."),
      mc("Which of these is a valid identifier under the exam pseudocode conventions?", "NumberOfPets", ["Number Of Pets","1NumberOfPets","number-of-pets"], "Identifiers use letters and digits only, with no spaces or hyphens, and must start with a letter."),
      fill("Complete the declarations. <code>Height</code> stores a whole number and <code>MaxHeight</code> is a <b>constant</b> fixed at 200.",
        "DECLARE Height : {1}\nCONSTANT MaxHeight {2} 200\nHeight ← 150\nHeight ← Height + 10",
       [["INTEGER", ["STRING", "BOOLEAN", "CHAR"]],
        ["←", ["=", "==", ":"]]],
        "A whole-number variable is declared as INTEGER. A constant receives its fixed value once using the assignment arrow."),
      mc("What is the value of Total after these statements? <code>Total ← 8</code> then <code>CONSTANT Tax ← 2</code> then <code>Total ← Total * 3 - Tax</code>", "22", ["24","6","10"], "The right-hand side is evaluated first: 8 * 3 - 2 = 22, which is stored in Total."),
      mc("A programmer writes <code>CONSTANT Rate ← 1.5</code> and later tries to execute <code>Rate ← 2.0</code>. What is the result?", "This is not allowed, because a constant's value cannot be changed", ["This is allowed, and Rate becomes 2.0","This deletes the constant Rate","This creates a new variable called Rate"], "Once a constant is given its value, that value cannot be changed while the program runs.")
    ] },

  { id:"8.1.2", code:"8.1.2", title:"Basic data types",
    concept:
      "<p>Every item of data has a <b>data type</b>. The five basic types in the exam are:</p>" +
      "<table class='ln-table' style='text-align:left'><tr><th>Type</th><th>Stores</th><th>Examples</th></tr>" +
      "<tr><td><b>INTEGER</b></td><td>A whole number</td><td>5, -3, 0</td></tr>" +
      "<tr><td><b>REAL</b></td><td>A number with a fractional part</td><td>4.7, -4.0, 0.3</td></tr>" +
      "<tr><td><b>CHAR</b></td><td>A single character (in single quotes)</td><td>'x', '@', '7'</td></tr>" +
      "<tr><td><b>STRING</b></td><td>Zero or more characters (in double quotes)</td><td>\"Hello\", \"\", \"123\"</td></tr>" +
      "<tr><td><b>BOOLEAN</b></td><td>Only TRUE or FALSE</td><td>TRUE, FALSE</td></tr></table>" +
      "<p>Reals always have at least one digit each side of the decimal point (<code>0.5</code>, not <code>.5</code>). Data you will <b>not calculate with</b> (a phone number, a postcode) should be a <b>STRING</b>.</p>",
    example:
      "<table class='ln-table'><tr><th>Data</th><th>Best type</th><th>Why</th></tr><tr><td>Number of students (28)</td><td>INTEGER</td><td>Whole number</td></tr><tr><td>Price (4.99)</td><td>REAL</td><td>Has a fractional part</td></tr><tr><td>Grade ('B')</td><td>CHAR</td><td>One character</td></tr><tr><td>Phone number (07123456789)</td><td>STRING</td><td>Leading zero; never calculated with</td></tr><tr><td>Is the user logged in?</td><td>BOOLEAN</td><td>Only two values</td></tr></table>",
    checks:[
      mc("Which data type is most appropriate for storing a student's exam seat number such as 0042, where the leading zero matters?", "STRING", ["INTEGER","REAL","CHAR"], "A leading zero would be lost if stored as a number, and the value is never used in a calculation, so STRING is used."),
      mc("Which data type should be used to store the result of a true/false test, such as whether a password matches?", "BOOLEAN", ["CHAR","STRING","INTEGER"], "A BOOLEAN can only hold the values TRUE or FALSE."),
      fill("Choose the <b>best data type</b> for each variable: the number of books borrowed, a single grade letter, the average rainfall in mm (e.g. 15.4), and whether a book is overdue.",
        "DECLARE BooksBorrowed : {1}\nDECLARE Grade : {2}\nDECLARE Rainfall : {3}\nDECLARE IsOverdue : {4}",
       [["INTEGER", ["REAL", "STRING", "BOOLEAN"]],
        ["CHAR", ["STRING", "INTEGER", "BOOLEAN"]],
        ["REAL", ["INTEGER", "STRING", "BOOLEAN"]],
        ["BOOLEAN", ["INTEGER", "CHAR", "STRING"]]],
        "Whole numbers are INTEGER, a single letter is CHAR, a value with a decimal part is REAL, and a true/false value is BOOLEAN."),
      mc("Which data type should be used for a temperature reading of -3.5 degrees?", "REAL", ["INTEGER","CHAR","STRING"], "The value has a fractional part, so REAL is required."),
      mc("A variable is declared as CHAR. Which of these is a valid value for it?", "'Y'", ["\"Y\"","Yes","12"], "CHAR holds exactly one character, written in single quotes.")
    ] },

  { id:"8.1.3", code:"8.1.3", title:"Input and output",
    concept:
      "<p><b>Input</b> gets data from the user into a variable. <b>Output</b> shows data to the user.</p>" +
      "<ul><li><code>INPUT Answer</code> stores what the user types in the variable <code>Answer</code>.</li><li><code>OUTPUT Score</code> shows the value of <code>Score</code>.</li><li>Several items can be output together, separated by commas: <code>OUTPUT \"You have \", Lives, \" lives left\"</code>.</li></ul>" +
      "<p>Text in double quotes is shown exactly as written. A variable name without quotes shows the <b>value stored</b>. It is good practice to <b>OUTPUT a prompt</b> before an INPUT so the user knows what to type.</p>",
    example:
      pre("OUTPUT \"Enter your name\"\nINPUT Name\nOUTPUT \"Hello \", Name") +
      "<p>If the user types <code>Sam</code>, the screen shows:<br><code>Enter your name</code><br><code>Hello Sam</code></p>",
    checks:[
      mc("What is displayed? <code>Tickets ← 2</code> then <code>OUTPUT \"You bought \", Tickets, \" tickets\"</code>", "You bought 2 tickets", ["You bought Tickets tickets","You bought 2","\"You bought \", Tickets"], "Text in quotes is output exactly as written, and the variable is replaced by the value it holds."),
      mc("Which statement correctly stores what the user types into the variable Password?", "INPUT Password", ["OUTPUT Password","Password ← INPUT","DECLARE Password"], "INPUT reads a value typed by the user and stores it in the named variable."),
      fill("Complete the program. It asks for the number of siblings, reads it in, then displays it back.",
        "{1} \"How many siblings do you have?\"\n{2} Siblings\nOUTPUT \"You have \", {3}, \" siblings\"",
       [["OUTPUT", ["INPUT", "PRINT", "WRITE"]],
        ["INPUT", ["OUTPUT", "READ", "GET"]],
        ["Siblings", ["\"Siblings\"", "How many", "INPUT"]]],
        "OUTPUT displays a message; INPUT stores the typed value in a variable; the variable name without quotes outputs the stored value."),
      mc("Why is it good practice to OUTPUT a prompt immediately before an INPUT statement?", "So the user knows what data to type in", ["So the program runs more quickly","So the variable is declared automatically","So the value cannot be changed later"], "A prompt tells the user what is expected, reducing the chance of incorrect input."),
      mc("What is displayed? <code>Price ← 4</code>, <code>Quantity ← 3</code>, <code>OUTPUT \"Total: \", Price * Quantity</code>", "Total: 12", ["Total: Price * Quantity","Total: 4","Total: 7"], "The expression Price * Quantity is evaluated first (4 * 3 = 12), and the result is output after the text.")
    ] },

  { id:"8.1.4a", code:"8.1.4a", title:"Sequence",
    concept:
      "<p><b>Sequence</b> means that statements are carried out <b>one after another in the order they are written</b>. The order matters: changing it can change the result.</p>" +
      "<p>A classic example is <b>swapping two values</b>. You need a temporary variable so no value is lost:</p>",
    example:
      pre("A ← 5\nB ← 9\nTemp ← A      // Temp is 5\nA ← B         // A is 9\nB ← Temp      // B is 5") +
      "<p>Now A = 9 and B = 5. If the order were wrong, e.g. <code>A ← B</code> then <code>B ← A</code>, both would end up as 9 because the original value of A was overwritten before it was saved.</p>",
    checks:[
      mc("What does sequence mean in a program?", "Instructions execute one after another in the order written", ["Instructions repeat until a condition becomes false","One of several instructions is chosen to run","Instructions are grouped into a reusable subroutine"], "Sequence is the default flow of control, from the first statement to the last."),
      mc("X is 6 and Y is 11. After <code>X ← Y</code> then <code>Y ← X</code>, what are the values of X and Y?", "X is 11 and Y is 11", ["X is 11 and Y is 6","X is 6 and Y is 11","X is 6 and Y is 6"], "X ← Y makes X hold 11, overwriting the original 6. Y ← X then copies 11 again, so both end up as 11."),
      mc("Why is a temporary variable needed when swapping the values of A and B?", "So the original value of A is not lost before it is copied into B", ["So A and B can be declared as constants","So the loop runs fewer times","So A and B become the same data type"], "Without storing A's value first, it would be overwritten before being assigned to B."),
      mc("P is 3 and Q is 8. Which sequence of statements correctly swaps them?", "Temp ← P, P ← Q, Q ← Temp", ["P ← Q, Q ← P","Temp ← P, Q ← P, P ← Temp","P ← Q, Temp ← P"], "Storing P in Temp before overwriting P preserves the original value so it can be assigned to Q.")
    ] },

  { id:"8.1.4b1", code:"8.1.4b", title:"Selection: IF statements",
    concept:
      "<p><b>Selection</b> lets a program choose which statements to run, depending on a <b>condition</b>.</p>" +
      pre("IF <condition>\n   THEN\n      <statements>\n   ELSE\n      <statements>\nENDIF") +
      "<ul><li>The <b>condition</b> is true or false (e.g. <code>Mark >= 50</code>).</li><li>If true, the THEN statements run; if false, the ELSE statements run.</li><li>The ELSE part is optional.</li></ul>",
    example:
      pre("INPUT Mark\nIF Mark >= 50\n   THEN\n      OUTPUT \"Pass\"\n   ELSE\n      OUTPUT \"Fail\"\nENDIF") +
      "<p>Mark = 50: <code>50 >= 50</code> is true, so <b>Pass</b>. Mark = 49: false, so <b>Fail</b>. The <code>&gt;=</code> includes 50.</p>",
    checks:[
      mc("What is output when Age is 18? <code>IF Age >= 18 THEN OUTPUT \"Adult\" ELSE OUTPUT \"Minor\" ENDIF</code>", "Adult", ["Minor","Nothing is output","Both words"], "18 >= 18 is true, so the THEN branch runs."),
      fill("Complete the selection. A temperature <b>below 0</b> outputs Freezing; anything else outputs Mild.",
        "INPUT Temperature\nIF Temperature {1} 0\n   {2}\n      OUTPUT \"Freezing\"\n   {3}\n      OUTPUT \"Mild\"\n{4}",
       [["<", ["<=", ">", "="]],
        ["THEN", ["ELSE", "DO", "ENDIF"]],
        ["ELSE", ["THEN", "OTHERWISE", "ELSEIF"]],
        ["ENDIF", ["END", "ENDELSE", "ENDWHILE"]]],
        "IF condition THEN ... ELSE ... ENDIF. 'Below zero' requires the strict < operator so that 0 itself counts as Mild."),
      mc("What happens when an IF statement's condition is false and there is no ELSE part?", "The statements inside the IF are skipped and execution continues after ENDIF", ["The program stops with an error","The statements inside the IF run anyway","The condition is automatically reversed to true"], "With no ELSE, a false condition means nothing in the IF runs."),
      mc("Which condition correctly tests whether a Score is exactly 100?", "Score = 100", ["Score == 100","Score ← 100","Score <> 100"], "In exam pseudocode, equality is tested with a single = symbol."),
      mc("Weight is 62. What is output? <code>IF Weight > 60 THEN OUTPUT \"Heavy\" ELSE OUTPUT \"Light\" ENDIF</code>", "Heavy", ["Light","Nothing is output","Both words"], "62 > 60 is true, so the THEN branch runs and Heavy is output.")
    ] },

  { id:"8.1.4b2", code:"8.1.4b", title:"Selection: CASE statements",
    concept:
      "<p>A <b>CASE</b> statement chooses one of several branches by comparing <b>one variable</b> with several possible values. It is neater than many IF statements.</p>" +
      pre("CASE OF <identifier>\n   <value 1> : <statement>\n   <value 2> : <statement>\n   OTHERWISE <statement>\nENDCASE") +
      "<ul><li>Cases are tested in order. When one matches, its statement runs and the CASE ends.</li><li><b>OTHERWISE</b> (optional, always last) runs if none of the cases matched.</li></ul>",
    example:
      pre("INPUT Move\nCASE OF Move\n   'W' : Position ← Position - 10\n   'E' : Position ← Position + 10\n   'A' : Position ← Position - 1\n   'D' : Position ← Position + 1\n   OTHERWISE OUTPUT \"Beep\"\nENDCASE") +
      "<p>Position is 15 and Move is 'A': Position becomes 14. If Move is 'X' nothing matches, so <b>Beep</b> is output.</p>",
    checks:[
      mc("Grade is 'B'. What is output? <code>CASE OF Grade 'A' : OUTPUT \"Excellent\" 'B' : OUTPUT \"Good\" OTHERWISE OUTPUT \"Try harder\" ENDCASE</code>", "Good", ["Excellent","Try harder","Nothing is output"], "'B' matches the second case, so its statement runs and the CASE ends."),
      mc("Day is 'S'. What is output? <code>CASE OF Day 'M' : OUTPUT \"Monday\" 'T' : OUTPUT \"Tuesday\" OTHERWISE OUTPUT \"Other day\" ENDCASE</code>", "Other day", ["Monday","Tuesday","Nothing is output"], "'S' does not match any listed case, so the OTHERWISE branch runs."),
      fill("Complete the <b>CASE</b> statement. '1' outputs One, '2' outputs Two, and any other digit outputs Unknown.",
        "INPUT Digit\n{1} Digit\n   '1' : OUTPUT \"One\"\n   '2' : OUTPUT \"Two\"\n   {2} OUTPUT \"Unknown\"\n{3}",
       [["CASE OF", ["IF", "SELECT", "SWITCH"]],
        ["OTHERWISE", ["ELSE", "DEFAULT", "OTHER"]],
        ["ENDCASE", ["ENDIF", "ENDSELECT", "END"]]],
        "The pseudocode form is CASE OF <identifier> ... OTHERWISE ... ENDCASE, with OTHERWISE catching any value not listed."),
      mc("In a CASE statement, what happens once a matching value has been found and its statement has run?", "The CASE statement ends immediately", ["Every remaining case is also tested","The program jumps back to the first case","The OTHERWISE branch always runs next"], "Only one branch of a CASE statement runs; once matched, control passes to after ENDCASE."),
      mc("Why might a CASE statement be preferred over several separate IF statements when testing one variable against many values?", "It is clearer and avoids repeating the same variable in many conditions", ["It can test more than one variable at once","It runs the statements in a random order","It does not need an OTHERWISE branch"], "CASE compares a single identifier against a list of values, which is neater than nested or repeated IF statements.")
    ] },

  { id:"8.1.4c1", code:"8.1.4c", title:"Iteration: FOR loops (count-controlled)",
    concept:
      "<p><b>Iteration</b> means repeating statements. A <b>FOR loop</b> repeats a set number of times (<b>count-controlled</b>), counting with a variable.</p>" +
      pre("FOR <identifier> ← <value1> TO <value2>\n   <statements>\nNEXT <identifier>") +
      "<ul><li>The counter takes every value from value1 to value2 <b>inclusive</b>.</li><li>Add <code>STEP</code> to change the increment: <code>FOR Count ← 1 TO 9 STEP 2</code> gives 1, 3, 5, 7, 9. STEP can be negative.</li><li>If value1 is greater than value2 (with a positive step) the loop does not run at all.</li></ul>",
    example:
      pre("FOR Count ← 2 TO 10 STEP 4\n   OUTPUT Count\nNEXT Count") +
      "<p>Output: <b>2, 6, 10</b>: three times. Next would be 14, which is past 10, so the loop stops.</p>" +
      pre("FOR Count ← 10 TO 1 STEP -3\n   OUTPUT Count\nNEXT Count") +
      "<p>Output: <b>10, 7, 4, 1</b>.</p>",
    checks:[
      mc("How many times does this loop run? <code>FOR Number ← 3 TO 9</code>", "7", ["6","8","3"], "The values 3, 4, 5, 6, 7, 8 and 9 are all used, giving 7 repeats."),
      mc("What is output? <code>FOR Value ← 20 TO 5 STEP -5</code> with <code>OUTPUT Value</code> inside", "20, 15, 10, 5", ["20, 15, 10","5, 10, 15, 20","20, 10"], "A negative STEP of -5 counts down from 20: 20, 15, 10, 5. The next value, 0, is past the limit of 5."),
      fill("Complete the <b>FOR</b> loop that adds the odd numbers 1, 3, 5, 7 and 9.",
        "Total ← 0\nFOR Index ← {1} TO {2} STEP {3}\n   Total ← Total + Index\nNEXT {4}\nOUTPUT Total",
       [["1", ["0", "2", "3"]],
        ["9", ["7", "10", "1"]],
        ["2", ["1", "9", "3"]],
        ["Index", ["Total", "Count", "9"]]],
        "Start at 1, finish at 9, and go up in steps of 2 to land only on odd numbers. NEXT must name the same counter as the FOR statement."),
      mc("If value1 is greater than value2 in a FOR loop with a positive STEP, how many times does the loop body run?", "Zero times", ["Once","Exactly value1 times","It causes an error and stops the program"], "When value1 exceeds value2 with a positive step, the counter can never satisfy the range, so the body never runs.")
    ] },

  { id:"8.1.4c2", code:"8.1.4c", title:"Iteration: WHILE loops (pre-condition)",
    concept:
      "<p>A <b>WHILE</b> loop repeats <b>while a condition is true</b>. The condition is tested <b>before</b> each repeat (a <b>pre-condition</b> loop), so the statements may run <b>zero times</b>.</p>" +
      pre("WHILE <condition> DO\n   <statements>\nENDWHILE") +
      "<p>Use WHILE when you do not know in advance how many repeats are needed. Something inside the loop must change so that the condition eventually becomes false; otherwise the loop never ends.</p>",
    example:
      pre("Number ← 30\nWHILE Number > 9 DO\n   Number ← Number - 9\nENDWHILE\nOUTPUT Number") +
      "<table class='ln-table'><tr><th>Number</th><th>Number &gt; 9?</th></tr><tr><td>30</td><td>yes</td></tr><tr><td>21</td><td>yes</td></tr><tr><td>12</td><td>yes</td></tr><tr><td>3</td><td>no, stop</td></tr></table><p>Output <b>3</b>. The loop body ran 3 times. If Number started at 5, the body would run <b>0 times</b>.</p>",
    checks:[
      mc("What is output? <code>Number ← 50</code>, <code>WHILE Number > 7 DO Number ← Number - 7 ENDWHILE</code>, <code>OUTPUT Number</code>", "1", ["8","7","0"], "50, 43, 36, 29, 22, 15, 8, then 1. At 1 the condition is false, so the loop ends and 1 is output."),
      mc("A WHILE loop is used to validate input so that only values from 1 to 5 are accepted. Why is WHILE more suitable than a FOR loop here?", "The number of invalid entries the user makes cannot be known in advance", ["WHILE loops always run faster than FOR loops","FOR loops cannot contain an INPUT statement","WHILE loops do not need a condition"], "WHILE is used when the number of repeats is not known before the loop starts."),
      fill("Complete the <b>WHILE</b> loop. It keeps doubling Number while it stays <b>below 100</b>.",
        "Number ← 5\nWHILE Number {1} 100 DO\n   Number ← Number {2} 2\n{3}\nOUTPUT Number",
       [["<", ["<=", ">", "="]],
        ["*", ["+", "-", "/"]],
        ["ENDWHILE", ["NEXT", "UNTIL", "ENDIF"]]],
        "The loop must repeat only while Number is still below 100. Doubling is multiplying by 2. A WHILE loop is closed with ENDWHILE."),
      mc("Number starts at 12. How many times does the loop body run? <code>WHILE Number > 20 DO Number ← Number + 3 ENDWHILE</code>", "Zero times", ["Once","Three times","It runs forever"], "The condition Number > 20 is false immediately (12 is not greater than 20), so the body never executes."),
      mc("When is the condition of a WHILE loop evaluated?", "Before each repeat of the loop body", ["After each repeat of the loop body","Only when the program first starts","Only after the ENDWHILE statement"], "WHILE is a pre-condition loop, so its condition is checked before the statements run each time.")
    ] },

  { id:"8.1.4c3", code:"8.1.4c", title:"Iteration: REPEAT UNTIL loops (post-condition)",
    concept:
      "<p>A <b>REPEAT ... UNTIL</b> loop runs the statements and then tests the condition <b>afterwards</b> (a <b>post-condition</b> loop).</p>" +
      pre("REPEAT\n   <statements>\nUNTIL <condition>") +
      "<ul><li>The statements run <b>at least once</b>.</li><li>The loop stops when the condition becomes <b>TRUE</b> (so it repeats while the condition is FALSE).</li></ul>" +
      "<table class='ln-table' style='text-align:left'><tr><th>WHILE</th><th>REPEAT UNTIL</th></tr><tr><td>Tests before the statements</td><td>Tests after the statements</td></tr><tr><td>May run zero times</td><td>Always runs at least once</td></tr><tr><td>Repeats while the condition is TRUE</td><td>Repeats until the condition is TRUE</td></tr></table>",
    example:
      pre("REPEAT\n   OUTPUT \"Please enter the password\"\n   INPUT Password\nUNTIL Password = \"Secret\"") +
      "<p>The prompt is always shown at least once. It repeats until the user types <code>Secret</code>. This is ideal for input validation.</p>",
    checks:[
      mc("How many times does this loop run? <code>Total ← 0</code>, <code>REPEAT Total ← Total + 2 UNTIL Total >= 10</code>", "5", ["4","6","10"], "Total becomes 2, 4, 6, 8, 10; after the fifth pass Total >= 10 is true, so the loop stops."),
      mc("A REPEAT UNTIL loop is used instead of a WHILE loop to ask the user to enter a PIN. What is guaranteed about a REPEAT UNTIL loop that is not guaranteed about a WHILE loop?", "The statements inside it will run at least once", ["The statements inside it will never run","The condition is tested before the first repeat","It cannot contain an INPUT statement"], "REPEAT UNTIL is a post-condition loop, so the body always executes before the condition is first tested."),
      fill("Complete the <b>REPEAT</b> loop. It asks for a menu choice and repeats <b>until</b> the user enters 1, 2 or 3.",
        "{1}\n   OUTPUT \"Enter 1, 2 or 3\"\n   INPUT Choice\n{2} Choice = 1 {3} Choice = 2 {4} Choice = 3",
       [["REPEAT", ["WHILE", "DO", "LOOP"]],
        ["UNTIL", ["WHILE", "IF", "ENDREPEAT"]],
        ["OR", ["AND", "NOT", "<>"]],
        ["OR", ["AND", "NOT", "<>"]]],
        "REPEAT ... UNTIL tests its condition at the end. The loop must stop as soon as ANY one of the three valid choices is entered, so OR is used between the conditions."),
      mc("Which statement about WHILE and REPEAT UNTIL loops is correct?", "WHILE may run zero times; REPEAT UNTIL always runs at least once", ["Both loop types always run at least once","WHILE always runs at least once; REPEAT UNTIL may run zero times","Neither loop type can be used for input validation"], "WHILE tests its condition before the body, so it can be skipped entirely; REPEAT UNTIL tests after the body, so the body always runs once first.")
    ] },

  { id:"8.1.4d", code:"8.1.4d", title:"Totalling and counting in a program",
    concept:
      "<p>In a program, <b>totalling</b> and <b>counting</b> use an accumulator variable inside a loop.</p>" +
      "<ul><li><b>Initialise</b> before the loop: <code>Total ← 0</code>, <code>Count ← 0</code>.</li><li>Inside the loop: <code>Total ← Total + Number</code> (adds the value) and <code>Count ← Count + 1</code> (adds one).</li><li>Counting can be <b>conditional</b>: put <code>Count ← Count + 1</code> inside an IF.</li></ul>",
    example:
      pre("Total ← 0\nCount ← 0\nFOR Index ← 1 TO 5\n   INPUT Mark\n   Total ← Total + Mark\n   IF Mark >= 50\n      THEN\n         Count ← Count + 1\n   ENDIF\nNEXT Index\nOUTPUT \"Total \", Total, \" Passes \", Count") +
      "<p>Marks entered: 40, 65, 50, 72, 30. Total = 40 + 65 + 50 + 72 + 30 = <b>257</b>. Marks of 50 or more: 65, 50, 72, so Passes = <b>3</b>.</p>",
    checks:[
      mc("Marks 55, 48, 90, 33, 61 are entered into a loop that totals every mark and counts how many are 50 or more. What is the value of Total at the end?", "287", ["3","55","317"], "55 + 48 + 90 + 33 + 61 = 287."),
      mc("Using the same marks (55, 48, 90, 33, 61), what is the value of the pass Count (marks of 50 or more)?", "3", ["287","5","2"], "55, 90 and 61 are 50 or more, giving a count of 3."),
      fill("Complete the program. It inputs 6 temperatures, outputs the <b>total</b> and counts how many are <b>below zero</b>.",
        "Total ← 0\nColdDays ← {1}\nFOR Index ← 1 TO 6\n   INPUT Temp\n   Total ← {2}\n   IF Temp {3} 0\n      THEN\n         ColdDays ← {4}\n   ENDIF\nNEXT Index\nOUTPUT \"Total \", Total, \" ColdDays \", ColdDays",
       [["0", ["1", "Temp", "Total"]],
        ["Total + Temp", ["Total + 1", "Temp", "Total * Temp"]],
        ["<", ["<=", ">", ">="]],
        ["ColdDays + 1", ["ColdDays + Temp", "1", "ColdDays - 1"]]],
        "Both accumulators start at 0. Total adds each temperature; ColdDays adds 1 only when the temperature is below zero."),
      mc("Why is an accumulator variable such as Count always set to 0 before the loop begins, rather than left undeclared?", "So counting starts from a known, correct starting value", ["So the loop executes in less time","So Count automatically becomes a constant","So the FOR loop only runs once"], "Without initialising the accumulator, it may hold an unpredictable or leftover value that corrupts the result.")
    ] },

  { id:"8.1.4e", code:"8.1.4e", title:"String handling",
    concept:
      "<p>The exam gives four string operations (positions count from <b>1</b>):</p>" +
      "<table class='ln-table' style='text-align:left'><tr><th>Operation</th><th>Returns</th><th>Example</th></tr>" +
      "<tr><td><code>LENGTH(s)</code></td><td>Number of characters (spaces count)</td><td><code>LENGTH(\"Happy Days\")</code> is 10</td></tr>" +
      "<tr><td><code>SUBSTRING(s, start, length)</code></td><td>Part of the string</td><td><code>SUBSTRING(\"Happy Days\", 1, 5)</code> is \"Happy\"</td></tr>" +
      "<tr><td><code>UCASE(s)</code></td><td>All upper case</td><td><code>UCASE(\"Happy\")</code> is \"HAPPY\"</td></tr>" +
      "<tr><td><code>LCASE(s)</code></td><td>All lower case</td><td><code>LCASE('W')</code> is 'w'</td></tr></table>" +
      "<p>To join strings (concatenation) you can output them together or use <code>&amp;</code>.</p>",
    example:
      "<p>The word <code>Computer</code> has characters: C1 o2 m3 p4 u5 t6 e7 r8.</p>" +
      pre("Word ← \"Computer\"\nOUTPUT LENGTH(Word)              // 8\nOUTPUT SUBSTRING(Word, 1, 3)     // Com\nOUTPUT SUBSTRING(Word, 4, 3)     // put\nOUTPUT UCASE(Word)               // COMPUTER"),
    checks:[
      mc("What does <code>SUBSTRING(\"Elephant\", 1, 4)</code> return?", "Elep", ["hant","lephant","phan"], "Starting at character 1 and taking 4 characters gives E, l, e, p."),
      mc("What does <code>LENGTH(\"Good Morning\")</code> return?", "12", ["11","10","13"], "G,o,o,d,space,M,o,r,n,i,n,g = 12 characters; the space is counted."),
      fill("Complete the string handling. <code>City</code> is <code>\"London\"</code>.",
        "City ← \"London\"\nOUTPUT {1}(City)                  // 6\nOUTPUT SUBSTRING(City, {2}, 2)    // on\nOUTPUT {3}(City)                  // london",
       [["LENGTH", ["LEN", "SIZE", "COUNT"]],
        ["5", ["1", "3", "4"]],
        ["LCASE", ["UCASE", "LOWER", "TOLOWER"]]],
        "LENGTH gives the number of characters; SUBSTRING(City, 5, 2) starts at character 5 (o) and takes 2 characters, giving \"on\"; LCASE converts to lower case."),
      mc("What does <code>UCASE('q')</code> return?", "'Q'", ["'q'","\"Q\"","QQ"], "UCASE converts a character to its upper-case equivalent, keeping it a single character in single quotes."),
      mc("A string Word holds \"Bridge\". Which expression returns the last three characters, \"dge\"?", "SUBSTRING(Word, 4, 3)", ["SUBSTRING(Word, 3, 4)","SUBSTRING(Word, 6, 3)","LENGTH(Word, 4, 3)"], "Character 4 is 'd', so starting at position 4 and taking 3 characters returns \"dge\".")
    ] },

  { id:"8.1.4f1", code:"8.1.4f", title:"Arithmetic operators",
    concept:
      "<table class='ln-table' style='text-align:left'><tr><th>Operator</th><th>Meaning</th><th>Example</th></tr>" +
      "<tr><td><code>+</code></td><td>add</td><td>7 + 3 = 10</td></tr><tr><td><code>-</code></td><td>subtract</td><td>7 - 3 = 4</td></tr><tr><td><code>*</code></td><td>multiply</td><td>7 * 3 = 21</td></tr><tr><td><code>/</code></td><td>divide</td><td>20 / 8 = 2.5</td></tr><tr><td><code>^</code></td><td>power</td><td>2 ^ 3 = 8</td></tr><tr><td><code>DIV(a, b)</code></td><td>whole-number quotient</td><td>DIV(17, 5) = 3</td></tr><tr><td><code>MOD(a, b)</code></td><td>remainder</td><td>MOD(17, 5) = 2</td></tr></table>" +
      "<p><b>Order of operations:</b> brackets first, then powers, then multiplication/division, then addition/subtraction. Use brackets to make the order clear.</p>",
    example:
      "<p><code>7 + 3 * 2</code> = 7 + 6 = <b>13</b> (multiply first).</p><p><code>(7 + 3) * 2</code> = 10 * 2 = <b>20</b>.</p><p>17 split between 5 people: <code>DIV(17, 5)</code> = <b>3</b> each, and <code>MOD(17, 5)</code> = <b>2</b> left over.</p>",
    checks:[
      mc("What is the value of <code>DIV(23, 4)</code>?", "5", ["3","4","5.75"], "23 divided by 4 is 5 remainder 3. DIV gives the whole-number quotient, 5."),
      mc("What is the value of <code>(6 + 2) * 3</code>?", "24", ["12","14","8"], "Brackets are evaluated first: 6 + 2 = 8, then 8 * 3 = 24."),
      mc("What is the value of <code>3 ^ 2 + 1</code>?", "10", ["16","7","9"], "Powers are evaluated before addition: 3 ^ 2 = 9, then 9 + 1 = 10."),
      mc("23 sweets are shared equally among 4 people. Which expression gives the number of sweets left over?", "MOD(23, 4)", ["DIV(23, 4)","23 / 4","23 * 4"], "MOD gives the remainder after dividing: 23 ÷ 4 is 5 remainder 3."),
      mc("What is the value of <code>20 / 8</code>?", "2.5", ["2","3","2.0"], "The / operator performs normal division, keeping any fractional part.")
    ] },

  { id:"8.1.4f2", code:"8.1.4f", title:"Relational and logical operators",
    concept:
      "<p><b>Relational</b> operators compare two values and give a <b>BOOLEAN</b> result:</p>" +
      "<table class='ln-table'><tr><th><code>=</code></th><th><code>&lt;</code></th><th><code>&lt;=</code></th><th><code>&gt;</code></th><th><code>&gt;=</code></th><th><code>&lt;&gt;</code></th></tr><tr><td>equal to</td><td>less than</td><td>less than or equal</td><td>greater than</td><td>greater than or equal</td><td>not equal to</td></tr></table>" +
      "<p><b>Logical</b> operators combine conditions:</p>" +
      "<ul><li><b>AND</b>: TRUE only if <b>both</b> conditions are true.</li><li><b>OR</b>: TRUE if <b>at least one</b> is true.</li><li><b>NOT</b>: reverses TRUE and FALSE.</li></ul>",
    example:
      pre("IF Age >= 13 AND Age <= 19\n   THEN\n      OUTPUT \"Teenager\"\nENDIF") +
      "<p>Age 19: TRUE AND TRUE = TRUE, so Teenager. Age 20: TRUE AND FALSE = FALSE, nothing is output.</p>" +
      "<p><code>(5 &gt; 3) AND (2 &gt; 4)</code> is FALSE. <code>(5 &gt; 3) OR (2 &gt; 4)</code> is TRUE.</p>",
    checks:[
      mc("What is the result of <code>(8 > 2) OR (3 > 10)</code>?", "TRUE", ["FALSE","8","3"], "At least one condition (8 > 2) is true, so OR gives TRUE."),
      mc("Which operator means 'less than or equal to'?", "<=", ["=<","<","=>"], "In the exam pseudocode, less than or equal to is written <=."),
      mc("Mark is 45. What is the result of <code>NOT (Mark >= 50)</code>?", "TRUE", ["FALSE","45","50"], "Mark >= 50 is false for 45, and NOT reverses this to TRUE."),
      mc("A discount applies only to customers aged 65 or over, or aged 5 or under. Which condition correctly tests this for Age?", "Age >= 65 OR Age <= 5", ["Age >= 65 AND Age <= 5","Age > 65 OR Age < 5","Age >= 65 OR Age >= 5"], "Either condition being true should qualify the customer, so OR is required; AND would never be true since one age cannot satisfy both.")
    ] },

  { id:"8.1.5", code:"8.1.5", title:"Nested statements",
    concept:
      "<p>Statements can be <b>nested</b>: placed inside other statements, for example an IF inside a loop, or an IF inside an IF. The syllabus allows up to <b>three levels</b> of nesting.</p>" +
      "<ul><li><b>Nested selection</b>: an IF inside an IF.</li><li><b>Nested iteration</b>: a loop inside a loop. The inner loop runs fully for every pass of the outer loop.</li><li>Use <b>indentation</b> to show which statements belong where.</li></ul>",
    example:
      pre("IF Mark >= 50\n   THEN\n      IF Mark >= 80\n         THEN\n            OUTPUT \"Distinction\"\n         ELSE\n            OUTPUT \"Pass\"\n      ENDIF\n   ELSE\n      OUTPUT \"Fail\"\nENDIF") +
      "<p>Mark 65: the first IF is true, the inner IF (65 >= 80) is false, so <b>Pass</b>.</p>" +
      pre("Evens ← 0\nFOR Number ← 1 TO 10\n   IF MOD(Number, 2) = 0\n      THEN\n         Evens ← Evens + 1\n   ENDIF\nNEXT Number") +
      "<p>An IF inside a FOR loop. The even numbers 2, 4, 6, 8, 10 are counted, so Evens = <b>5</b>.</p>",
    checks:[
      mc("Mark is 78 in a nested IF that outputs \"Distinction\" when Mark >= 80, else \"Pass\" when Mark >= 50, else \"Fail\". What is output?", "Pass", ["Distinction","Fail","Nothing is output"], "78 >= 50 is true so the outer IF runs its THEN branch, but 78 >= 80 is false, so the inner ELSE gives Pass."),
      mc("How many times does the inner statement run? <code>FOR Row ← 1 TO 4</code> containing <code>FOR Col ← 1 TO 2</code>", "8", ["6","4","2"], "The inner loop runs 2 times for each of the 4 outer passes: 4 × 2 = 8."),
      fill("Complete the <b>nested</b> statements. It reads 8 numbers and counts how many are multiples of 3.",
        "Multiples ← 0\nFOR Index ← 1 TO 8\n   INPUT Number\n   IF MOD(Number, 3) {1} 0\n      THEN\n         Multiples ← Multiples + 1\n   {2}\nNEXT Index",
       [["=", ["<>", "<", ">"]],
        ["ENDIF", ["ENDWHILE", "NEXT", "END"]]],
        "A number is a multiple of 3 when the remainder after dividing by 3 is 0. The IF, nested inside the FOR loop, must be closed with ENDIF before NEXT Index."),
      mc("Why does the exam pseudocode limit nesting to a maximum of three levels?", "Beyond this, the logic becomes very difficult to read and trace", ["The computer cannot execute more than three levels","Only three variables can be declared in one program","ENDIF can only be used three times in total"], "Deeply nested structures quickly become hard for a programmer to follow and debug.")
    ] },

  { id:"8.1.6a", code:"8.1.6a", title:"Procedures, functions and parameters",
    concept:
      "<p>A <b>subroutine</b> is a named block of code that does one job and can be used many times. There are two kinds:</p>" +
      "<ul><li>A <b>procedure</b> runs a set of statements. It does <b>not</b> return a value.</li><li>A <b>function</b> runs statements and <b>returns one value</b> to where it was called.</li></ul>" +
      "<p>A <b>parameter</b> is a value passed into a subroutine, so that it can work with different data each time. A procedure or function may have <b>up to three parameters</b>.</p>" +
      "<p>Why use subroutines? The code is <b>reused</b> instead of repeated, the program is <b>shorter and easier to read and test</b>, and different people can write different parts.</p>",
    example:
      "<table class='ln-table' style='text-align:left'><tr><th></th><th>Procedure</th><th>Function</th></tr><tr><th>Returns a value?</th><td>No</td><td>Yes, one value</td></tr><tr><th>Called with</th><td><code>CALL Name</code> (a complete statement)</td><td>Used within an expression, e.g. <code>OUTPUT Area(3, 4)</code></td></tr><tr><th>Example job</th><td>Print a line of dashes</td><td>Calculate and return an area</td></tr></table>",
    checks:[
      mc("Which of these subroutines must return exactly one value to the point where it was called?", "A function", ["A procedure","A constant","A parameter"], "A function always sends back a single value; a procedure does not return a value."),
      mc("What is the maximum number of parameters a procedure or function may have in the exam pseudocode?", "Three", ["One","Two","There is no maximum"], "The syllabus pseudocode allows up to three parameters in a subroutine."),
      mc("Why might a programmer write a subroutine instead of repeating the same code several times in a program?", "The code is reused, making the program shorter and easier to maintain", ["Subroutines run using a different programming language","A subroutine automatically becomes a constant","Subroutines cannot contain loops or selection"], "Subroutines avoid duplicated code, which shortens the program and makes it easier to test and maintain."),
      mc("A subroutine calculates and returns the perimeter of a rectangle. How would it most likely be used in a statement?", "OUTPUT Perimeter(4, 9)", ["CALL Perimeter(4, 9)","Perimeter(4, 9) ← OUTPUT","DECLARE Perimeter(4, 9)"], "A function that returns a value is used inside an expression, not called with CALL.")
    ] },

  { id:"8.1.6b1", code:"8.1.6b", title:"Defining and calling procedures",
    concept:
      "<p>Define a procedure at the start of the code and use <code>CALL</code> to run it.</p>" +
      pre("PROCEDURE <identifier>\n   <statements>\nENDPROCEDURE\n\nPROCEDURE <identifier>(<param> : <datatype>, ...)\n   <statements>\nENDPROCEDURE\n\nCALL <identifier>\nCALL <identifier>(Value1, Value2)") +
      "<p>When called, control passes to the procedure; when it finishes, control returns to the line after the CALL. The values given in the CALL must match the parameters in <b>number and type</b>.</p>",
    example:
      pre("PROCEDURE Line(Size : INTEGER)\n   DECLARE Length : INTEGER\n   FOR Length ← 1 TO Size\n      OUTPUT \"-\"\n   NEXT Length\nENDPROCEDURE\n\nCALL Line(3)\nCALL Line(5)") +
      "<p><code>CALL Line(3)</code> outputs 3 dashes, then <code>CALL Line(5)</code> outputs 5 dashes. One procedure, used twice, with different parameter values.</p>",
    checks:[
      mc("Which statement runs a procedure called Greet with no parameters?", "CALL Greet", ["Greet()","RUN Greet","OUTPUT Greet"], "A parameterless procedure is still run using CALL followed by its name."),
      fill("Complete the <b>procedure</b> that outputs a row of stars, then call it with 4 stars.",
        "{1} Stars(Size : INTEGER)\n   DECLARE Count : INTEGER\n   FOR Count ← 1 TO Size\n      OUTPUT \"*\"\n   NEXT Count\n{2}\n\n{3} Stars(4)",
       [["PROCEDURE", ["FUNCTION", "SUB", "DEF"]],
        ["ENDPROCEDURE", ["ENDFUNCTION", "END", "RETURN"]],
        ["CALL", ["RUN", "OUTPUT", "RETURN"]]],
        "A procedure is defined between PROCEDURE and ENDPROCEDURE and is run using CALL. It does not return a value."),
      mc("A procedure is defined with two parameters, but it is called with only one value in brackets. What is the result?", "This is an error, because the number of values must match the number of parameters", ["The program uses zero for the missing parameter","The procedure runs twice instead of once","The second parameter becomes a global variable"], "The values supplied in a CALL must match the parameters in both number and type."),
      mc("Which statement about CALL is correct?", "CALL transfers control to the procedure, then returns to the line after the CALL", ["CALL always creates a new global variable","CALL can only be used inside a loop","CALL is used to define a procedure"], "After the called procedure finishes, execution resumes at the statement immediately following the CALL.")
    ] },

  { id:"8.1.6b2", code:"8.1.6b", title:"Defining and using functions",
    concept:
      "<p>A function is defined with the data type it <b>RETURNS</b>, and uses <code>RETURN</code> to send back the value.</p>" +
      pre("FUNCTION <identifier>(<param> : <datatype>, ...) RETURNS <datatype>\n   <statements>\n   RETURN <value>\nENDFUNCTION") +
      "<ul><li>A function is called <b>inside an expression</b>. Do <b>not</b> use CALL for a function.</li><li>The returned value replaces the function call.</li></ul>",
    example:
      pre("FUNCTION SumSquare(Number1 : INTEGER, Number2 : INTEGER) RETURNS INTEGER\n   RETURN Number1 * Number1 + Number2 * Number2\nENDFUNCTION\n\nOUTPUT \"Sum of squares = \", SumSquare(10, 20)") +
      "<p>10 × 10 + 20 × 20 = 100 + 400 = <b>500</b>. The output is <code>Sum of squares = 500</code>.</p>",
    checks:[
      mc("<code>FUNCTION Square(N : INTEGER) RETURNS INTEGER</code> with <code>RETURN N * N</code>. What is output by <code>OUTPUT Square(9)</code>?", "81", ["18","9","90"], "Square(9) returns 9 * 9 = 81."),
      fill("Complete the <b>function</b> that adds 10 to a number, then use it in an output statement.",
        "FUNCTION AddTen(Number : INTEGER) {1} INTEGER\n   {2} Number + 10\n{3}\n\nOUTPUT \"Result is \", {4}",
       [["RETURNS", ["RETURN", "AS", "->"]],
        ["RETURN", ["RETURNS", "OUTPUT", "CALL"]],
        ["ENDFUNCTION", ["ENDPROCEDURE", "END", "ENDRETURN"]],
        ["AddTen(5)", ["CALL AddTen(5)", "AddTen", "Number"]]],
        "A function states the data type it RETURNS and sends back its value with RETURN, ending with ENDFUNCTION. It is used inside an expression, such as AddTen(5), never with CALL."),
      mc("Which is a correct way to use a function called Average that returns a REAL value?", "Result ← Average(Score1, Score2)", ["CALL Average(Score1, Score2)","Average(Score1, Score2) ← Result","RETURN Average"], "A function call is part of an expression, so the value it returns can be assigned to a variable."),
      mc("What must a function's definition always specify that a procedure's definition does not?", "The data type of the value it RETURNS", ["The names of its parameters","Whether it uses a loop","The number of statements inside it"], "A function header includes RETURNS <datatype>, because it must send back exactly one value of a known type.")
    ] },

  { id:"8.1.6c", code:"8.1.6c", title:"Local and global variables",
    concept:
      "<ul><li>A <b>global variable</b> is declared in the <b>main program</b>. It can be used <b>anywhere</b>, including inside every subroutine.</li><li>A <b>local variable</b> is declared <b>inside a subroutine</b>. It exists only while that subroutine runs and cannot be used outside it.</li></ul>" +
      "<p>Local variables are safer: they cannot be changed by mistake by other parts of the program, and their names can be reused in different subroutines. Parameters also behave as local variables.</p>",
    example:
      pre("DECLARE Total : INTEGER       // global\nTotal ← 10\n\nPROCEDURE AddFive\n   DECLARE Extra : INTEGER   // local\n   Extra ← 5\n   Total ← Total + Extra\nENDPROCEDURE\n\nCALL AddFive\nOUTPUT Total") +
      "<p>Total is global, so the procedure can change it: the output is <b>15</b>. Extra is local: after the procedure ends it no longer exists, so using it in the main program would be an error.</p>",
    checks:[
      mc("A variable Discount is declared inside a procedure called ApplyOffer. Where can it be used?", "Only inside the procedure ApplyOffer, while it is running", ["Anywhere in the program","In every other procedure","Only in the main program"], "A variable declared inside a subroutine is local, so it exists only while that subroutine is running."),
      mc("A variable Score is declared in the main program, before any subroutines. What kind of variable is this?", "A global variable", ["A local variable","A parameter","A constant"], "A variable declared in the main program is global and can be accessed from anywhere, including inside subroutines."),
      mc("Why might the same identifier, such as Index, be used as a local variable in two different procedures without causing a conflict?", "Each local variable only exists within its own procedure", ["Local variables are always converted to constants","The program automatically renames one of them","Identifiers are case-sensitive in the exam pseudocode"], "Because local variables are confined to the subroutine that declares them, identical names in different subroutines do not clash."),
      mc("What is a risk of overusing global variables in a large program?", "Any subroutine could change their value unexpectedly, making errors harder to trace", ["They take up no memory at all","They cannot be used in calculations","They must always be declared as constants"], "Because every part of the program can alter a global variable, unintended changes become more likely and harder to track down.")
    ] },

  { id:"8.1.7", code:"8.1.7", title:"Library routines: MOD, DIV, ROUND and RANDOM",
    concept:
      "<p>A <b>library routine</b> is a ready-made subroutine that you can use without writing it. You must know four:</p>" +
      "<table class='ln-table' style='text-align:left'><tr><th>Routine</th><th>Returns</th><th>Example</th></tr>" +
      "<tr><td><code>DIV(a, b)</code></td><td>Whole-number part of a ÷ b</td><td>DIV(10, 3) = 3</td></tr>" +
      "<tr><td><code>MOD(a, b)</code></td><td>Remainder of a ÷ b</td><td>MOD(10, 3) = 1</td></tr>" +
      "<tr><td><code>ROUND(x, places)</code></td><td>x rounded to the given number of decimal places</td><td>ROUND(3.14159, 2) = 3.14</td></tr>" +
      "<tr><td><code>RANDOM()</code></td><td>A random number from 0 to 1</td><td>0.37, 0.92 ...</td></tr></table>" +
      "<p>Useful tricks: <code>MOD(N, 2) = 0</code> tests for an <b>even</b> number. <code>DIV(N, 10)</code> removes the last digit and <code>MOD(N, 10)</code> gives the last digit. <code>ROUND(RANDOM() * 6, 0)</code> gives a random whole number from 0 to 6.</p>",
    example:
      pre("N ← 472\nHundreds ← DIV(N, 100)     // 4\nLastDigit ← MOD(N, 10)     // 2\nOUTPUT Hundreds, LastDigit") +
      "<p>472 ÷ 100 = 4 remainder 72, so DIV gives 4. 472 ÷ 10 = 47 remainder 2, so MOD gives 2. Output: <b>4 2</b>.</p>",
    checks:[
      mc("What does <code>ROUND(12.047, 2)</code> return?", "12.05", ["12.04","12.0","12.1"], "Rounded to 2 decimal places, 12.047 becomes 12.05."),
      fill("Complete the library routines using N ← 385.",
        "N ← 385\nTens ← {1}(N, 10)        // 38\nLastDigit ← {2}(N, 10)   // 5\nPrice ← ROUND(9.995, {3}) // 10.0",
       [["DIV", ["MOD", "ROUND", "RANDOM"]],
        ["MOD", ["DIV", "ROUND", "RANDOM"]],
        ["1", ["0", "2", "3"]]],
        "385 DIV 10 = 38 (the whole-number quotient); 385 MOD 10 = 5 (the remainder, i.e. the last digit); ROUND(9.995, 1) rounds to 1 decimal place, giving 10.0."),
      mc("Which expression generates a random whole number from 1 to 10?", "ROUND(RANDOM() * 9, 0) + 1", ["RANDOM() * 10","ROUND(RANDOM(), 10)","MOD(RANDOM(), 10)"], "RANDOM() gives a value from 0 to 1; scaling and rounding, then adding 1, produces a whole number in the required range."),
      mc("What does <code>MOD(144, 12)</code> return?", "0", ["12","1","144"], "144 divides exactly by 12, leaving no remainder."),
      mc("Which library routine removes the last digit of a whole number, such as turning 583 into 58?", "DIV(N, 10)", ["MOD(N, 10)","ROUND(N, 10)","RANDOM(N, 10)"], "Dividing by 10 and keeping only the whole-number part removes the final digit.")
    ] },

  { id:"8.1.8", code:"8.1.8", title:"Creating maintainable programs",
    concept:
      "<p>A <b>maintainable</b> program is easy for other people (or you, later) to understand, fix and change. Use:</p>" +
      "<ul><li><b>Meaningful identifiers</b>: <code>NumberOfPlayers</code>, not <code>n</code>.</li><li><b>Comments</b> with <code>//</code> to explain what code does.</li><li><b>Procedures and functions</b> to split the program into small, named parts.</li><li><b>Constants</b> for fixed values, so they are changed in one place.</li><li><b>Indentation</b> to show the structure, and white space to separate sections.</li></ul>",
    example:
      "<p>Hard to maintain:</p>" +
      pre("x ← y * 0.2") +
      "<p>Easier to maintain:</p>" +
      pre("CONSTANT SalesTaxRate ← 0.2\n// calculate the tax due on a sale\nTaxDue ← SaleAmount * SalesTaxRate") +
      "<p>Anyone reading the second version knows what each part means, and the tax rate can be changed in one place.</p>",
    checks:[
      mc("Which of these changes would make a program more maintainable, without changing what it does?", "Renaming a variable called 'x' to 'NumberOfTickets'", ["Removing all comments to shorten the file","Replacing every constant with a fixed number typed directly into the code","Removing indentation to save space"], "A meaningful identifier makes the purpose of the variable clear to anyone reading the code."),
      mc("A program contains the line <code>d ← p * 0.08</code> with no comment. What is the main maintainability problem?", "The identifiers and value give no indication of what is being calculated", ["The line will not run correctly","The data types are mismatched","The statement is missing a semicolon"], "Single-letter identifiers and an unexplained literal value make the code's purpose unclear to another reader."),
      tx("Describe two features a programmer could add to make a program easier for someone else to maintain.", [["meaningful","descriptive","sensible name","identifier","variable name"],["comment","//","explain"],["procedure","function","subroutine","modular","sections"],["constant"],["indent","white space","layout"]], 2, "Use meaningful identifiers so each name describes its data, add comments to explain the code, split the program into procedures and functions, use constants for fixed values, and indent the code consistently."),
      mc("Why is replacing a repeated fixed value, such as 0.2, with a constant like <code>SalesTaxRate</code> good practice?", "If the value changes, it only needs to be updated in one place", ["It makes the program run faster","It removes the need for any variables","It automatically adds comments to the code"], "A constant used throughout a program needs to be changed in only one location if its value is updated.")
    ] },

  // ---------- 8.2 Arrays ----------
  { id:"8.2.1", code:"8.2.1", title:"Declaring 1D and 2D arrays",
    concept:
      "<p>An <b>array</b> stores a <b>fixed number of items of the same data type</b> under one name. Each item (<b>element</b>) is reached by its <b>index</b>.</p>" +
      pre("DECLARE <identifier> : ARRAY[<lower>:<upper>] OF <datatype>           // 1D\nDECLARE <identifier> : ARRAY[<l1>:<u1>, <l2>:<u2>] OF <datatype>   // 2D") +
      "<ul><li>A <b>1D array</b> is a list. <code>DECLARE StudentNames : ARRAY[1:30] OF STRING</code> holds 30 names.</li><li>A <b>2D array</b> is a table with rows and columns. <code>DECLARE Board : ARRAY[1:3, 1:3] OF CHAR</code> holds 3 × 3 = 9 characters.</li><li>Number of elements in a 1D array = upper − lower + 1.</li></ul>",
    example:
      pre("DECLARE StudentNames : ARRAY[1:30] OF STRING\nDECLARE Board : ARRAY[1:3, 1:3] OF CHAR\nStudentNames[1] ← \"Ali\"\nBoard[2,3] ← 'X'") +
      "<p><code>StudentNames[1]</code> is the first name. <code>Board[2,3]</code> is the item in row 2, column 3.</p>",
    checks:[
      mc("How many elements are in <code>DECLARE Temperatures : ARRAY[1:14] OF REAL</code>?", "14", ["13","15","1"], "Indexes 1 to 14 give 14 elements."),
      fill("Complete the <b>array declarations</b>: a 1D array of 20 ages, and a 2D grid with 4 rows and 2 columns. Then store data in them.",
        "{1} Ages : ARRAY[1:20] OF {2}\nDECLARE Grid : ARRAY[{3}] OF INTEGER\nAges[1] ← 15\nGrid[{4}] ← 7      // row 3, column 1",
       [["DECLARE", ["DIM", "VAR", "ARRAY"]],
        ["INTEGER", ["STRING", "CHAR", "BOOLEAN"]],
        ["1:4, 1:2", ["1:2, 1:4", "1:4", "1:8"]],
        ["3, 1", ["1, 3", "3; 1", "31"]]],
        "Arrays are declared with DECLARE name : ARRAY[lower:upper] OF type. A 2D array needs two ranges (rows, then columns), and a cell is addressed as [row, column]."),
      mc("How many elements are in <code>DECLARE Seats : ARRAY[1:5, 1:6] OF STRING</code>?", "30", ["11","5","6"], "5 rows × 6 columns = 30 elements."),
      mc("A 1D array is declared as <code>ARRAY[1:40] OF CHAR</code>. What data type does every element of the array hold?", "CHAR", ["INTEGER","STRING","Any data type"], "All elements of an array must be of the single data type stated when the array is declared.")
    ] },

  { id:"8.2.2", code:"8.2.2", title:"Using arrays and index variables",
    concept:
      "<p>Use the index in square brackets to read or change an element: <code>Scores[3] ← 15</code>. The index can be a <b>number</b> or a <b>variable</b>: <code>Scores[Index]</code>. A variable index lets a loop work on every element without writing a line for each one.</p>" +
      "<p>You can do calculations with elements: <code>Total ← Total + Scores[Index]</code>, or copy one to another: <code>Names[Index + 1] ← Names[Index]</code>.</p>" +
      "<p>Why use an array instead of many variables? One name stores many related values, and loops can process them all.</p>",
    example:
      pre("Scores[1] ← 4\nScores[2] ← 8\nScores[3] ← 15\nScores[4] ← 16\nScores[5] ← 23\nIndex ← 3\nOUTPUT Scores[Index]          // 15\nOUTPUT Scores[Index + 1]      // 16") +
      "<p>The element is chosen by the value of Index. Changing Index to 5 would show 23.</p>",
    checks:[
      mc("Readings holds 12, 18, 25, 30, 44 in positions 1 to 5. What is <code>Readings[Index - 1]</code> when Index is 4?", "25", ["30","18","3"], "Index - 1 = 3, and Readings[3] is 25."),
      fill("<code>Prices</code> holds 3, 6, 9 and <code>Index</code> is 1. Complete both statements so that each outputs <b>9</b>.",
        "Prices[1] ← 3\nPrices[2] ← 6\nPrices[3] ← 9\nIndex ← 1\nOUTPUT Prices[{1}]\nOUTPUT Prices[Index {2} 2]",
       [["3", ["1", "9", "Index"]],
        ["+", ["-", "*", "<"]]],
        "The number in brackets is the INDEX, not the value stored. Prices[3] is 9, and Prices[Index + 2] is Prices[3] when Index is 1."),
      mc("Why is a variable index, such as <code>Marks[Index]</code>, useful inside a FOR loop?", "It allows the loop to access a different element on each pass", ["It converts the array into a 2D array","It changes the data type of the array","It makes every element equal to the same value"], "As the loop counter changes, a variable used as the index lets the same line of code process every element in turn."),
      mc("Why would 40 separate variables be a poor way to store the ages of 40 students compared with a single array?", "A loop cannot easily process 40 separate variables one at a time", ["Separate variables use less memory in total","Separate variables can store more data types","Arrays cannot be declared with 40 elements"], "An array lets a loop use an index to reach every element, whereas 40 individual variables would need 40 separate statements.")
    ] },

  { id:"8.2.3a", code:"8.2.3", title:"Reading and writing a 1D array with a loop",
    concept:
      "<p>Use a <b>FOR loop</b> with the loop counter as the <b>index</b> to write values into, and read values from, an array.</p>" +
      pre("// write: store 5 inputs\nFOR Index ← 1 TO 5\n   INPUT Scores[Index]\nNEXT Index\n\n// read: output all values and total them\nTotal ← 0\nFOR Index ← 1 TO 5\n   OUTPUT Scores[Index]\n   Total ← Total + Scores[Index]\nNEXT Index") +
      "<p>The same ideas as before work on arrays: totalling, counting, and finding the largest or smallest value.</p>",
    example:
      "<p>Scores are 4, 8, 15, 16, 23. Total is <b>66</b>. To count the scores above 10:</p>" +
      pre("Count ← 0\nFOR Index ← 1 TO 5\n   IF Scores[Index] > 10\n      THEN\n         Count ← Count + 1\n   ENDIF\nNEXT Index") +
      "<p>15, 16 and 23 are above 10, so Count = <b>3</b>.</p>",
    checks:[
      mc("An array holds 12, 18, 25, 30, 44. What is the total after a totalling loop processes all five elements?", "129", ["44","25","85"], "12 + 18 + 25 + 30 + 44 = 129."),
      mc("Using the same array (12, 18, 25, 30, 44), how many elements are greater than 20?", "3", ["2","5","4"], "25, 30 and 44 are greater than 20, giving a count of 3."),
      fill("Complete the algorithm that finds the <b>smallest</b> value in the array <code>Readings</code> (indexes 1 to 8).",
        "Smallest ← Readings[1]\nFOR Index ← 2 TO {1}\n   IF Readings[Index] < {2}\n      THEN\n         Smallest ← {3}\n   ENDIF\nNEXT Index",
       [["8", ["7", "9", "1"]],
        ["Smallest", ["Index", "Readings[1]", "Total"]],
        ["Readings[Index]", ["Index", "Readings[Index - 1]", "Smallest - 1"]]],
        "Start with the first item as the smallest so far, then check items 2 to 8. If the current item is less than Smallest, it becomes the new Smallest."),
      mc("Which loop header correctly processes every element of <code>ARRAY[1:50] OF INTEGER</code>?", "FOR Index ← 1 TO 50", ["FOR Index ← 0 TO 50","FOR Index ← 1 TO 49","WHILE Index = 50"], "The loop must run from the lower bound 1 to the upper bound 50 inclusive.")
    ] },

  { id:"8.2.3b", code:"8.2.3", title:"2D arrays and nested loops",
    concept:
      "<p>A 2D array needs <b>two indexes</b> (row, column) and is processed with <b>nested loops</b>: the <b>outer</b> loop steps through the rows, the <b>inner</b> loop steps through the columns of each row.</p>" +
      pre("DECLARE Table : ARRAY[1:3, 1:3] OF INTEGER\nFOR Row ← 1 TO 3\n   FOR Column ← 1 TO 3\n      Table[Row, Column] ← Row * Column\n   NEXT Column\nNEXT Row"),
    example:
      "<p>This fills the table with the multiplication facts:</p>" +
      "<table class='ln-table'><tr><th></th><th>Col 1</th><th>Col 2</th><th>Col 3</th></tr><tr><th>Row 1</th><td>1</td><td>2</td><td>3</td></tr><tr><th>Row 2</th><td>2</td><td>4</td><td>6</td></tr><tr><th>Row 3</th><td>3</td><td>6</td><td>9</td></tr></table>" +
      "<p><code>Table[2,3]</code> is <b>6</b>. All nine values add up to 1+2+3+2+4+6+3+6+9 = <b>36</b>.</p>",
    checks:[
      mc("A table is filled with <code>Table[Row,Column] ← Row + Column</code> for rows 1-3 and columns 1-3. What is the value of <code>Table[2,1]</code>?", "3", ["2","1","6"], "Row 2 + Column 1 = 3."),
      fill("Complete the <b>nested loops</b> that fill a 2D array of 4 rows and 2 columns with Row + Column.",
        "DECLARE Grid : ARRAY[1:4, 1:2] OF INTEGER\nFOR Row ← 1 TO 4\n   FOR Column ← 1 TO {1}\n      Grid[{2}] ← Row + Column\n   {3} Column\nNEXT {4}",
       [["2", ["4", "8", "Row"]],
        ["Row, Column", ["Column, Row", "Row", "Column"]],
        ["NEXT", ["ENDFOR", "END", "LOOP"]],
        ["Row", ["Column", "Grid", "Index"]]],
        "The outer loop goes through the rows (1 to 4), the inner loop through the columns (1 to 2) of each row. The cell is addressed as [row, column], and the inner loop closes before the outer loop."),
      mc("How many times does the inner statement run for a 2D array with 5 rows and 2 columns, processed with nested FOR loops?", "10", ["7","5","25"], "The inner loop runs 2 times for each of the 5 rows: 5 × 2 = 10."),
      mc("In nested loops that process a 2D array, which loop variable should change fastest?", "The inner loop's counter (e.g. Column)", ["The outer loop's counter (e.g. Row)","Both counters change at the same rate","Neither counter changes"], "The inner loop runs to completion for every single pass of the outer loop, so its counter changes on every repeat.")
    ] },

  // ---------- 8.3 File handling ----------
  { id:"8.3.1", code:"8.3.1", title:"Why store data in a file?",
    concept:
      "<p>Variables and arrays are held in <b>RAM</b>, which is <b>volatile</b>: the data is lost when the program ends or the power is turned off. A <b>file</b> is stored on <b>secondary storage</b>, so the data is kept permanently.</p>" +
      "<p>Programs use files to:</p>" +
      "<ul><li>store data <b>between runs</b> (high scores, settings, customer records),</li><li>hold <b>large amounts of data</b> that would be tiresome to type in each time,</li><li><b>share</b> data between different programs or users.</li></ul>",
    example:
      "<p>A game saves the top 5 scores to <code>HighScores.txt</code> when it ends, and reads the file when it starts next time. Without the file, the scores would disappear every time the game closed.</p>",
    checks:[
      mc("A school's student records must still be available the next time the system is switched on. Where should this data be stored?", "In a file on secondary storage", ["In RAM only","In a local variable","In a constant"], "Secondary storage keeps data permanently, even when the power is turned off, unlike RAM."),
      mc("Which of these is a valid reason for a program to read data from a file rather than asking the user to type it in each time?", "It avoids re-entering large amounts of data every time the program runs", ["Files can only be read by one program ever written","Reading from a file is always faster than any calculation","Files remove the need to declare any variables"], "Large amounts of existing data can be loaded automatically instead of being retyped."),
      mc("Why is data in RAM described as volatile?", "It is lost when the power is removed or the program ends", ["It changes colour when displayed on screen","It can only store whole numbers","It cannot be used in a calculation"], "Volatile memory, such as RAM, requires continuous power to retain its contents."),
      mc("Two different programs, a booking system and a reporting tool, both need the same customer data. What is the best way to achieve this?", "Store the data in a file that both programs can read", ["Type the data into each program separately every time","Store the data only as local variables in one program","Store the data only as global variables in one program"], "A file on secondary storage allows data to be shared between different programs.")
    ] },

  { id:"8.3.2", code:"8.3.2", title:"Opening, reading, writing and closing a file",
    concept:
      "<p>Always follow these steps:</p>" +
      "<ol style='margin:0 0 12px 20px;padding:0'><li><b>Open</b> the file, stating the mode: <code>OPENFILE \"Scores.txt\" FOR WRITE</code> (a new file is created and any old data is lost) or <code>FOR READ</code>.</li><li><b>Write</b> data: <code>WRITEFILE \"Scores.txt\", Score</code>, or <b>read</b> data: <code>READFILE \"Scores.txt\", Score</code> into a variable.</li><li><b>Close</b> the file: <code>CLOSEFILE \"Scores.txt\"</code>.</li></ol>" +
      "<p>A file should be open in only <b>one mode at a time</b>. Closing makes sure all data is saved properly.</p>" +
      "<p>The exam expects both of these to work the same way: writing or reading a <b>single item of data</b> (e.g. one score, one number), and writing or reading a <b>whole line of text</b> (e.g. one person's name, which may contain spaces). <code>WRITEFILE</code> and <code>READFILE</code> are used exactly the same way for either &ndash; the file identifier, then the variable.</p>",
    example:
      pre("// save three scores\nOPENFILE \"Scores.txt\" FOR WRITE\nFOR Index ← 1 TO 3\n   INPUT Score\n   WRITEFILE \"Scores.txt\", Score\nNEXT Index\nCLOSEFILE \"Scores.txt\"\n\n// read the first score back\nOPENFILE \"Scores.txt\" FOR READ\nREADFILE \"Scores.txt\", FirstScore\nCLOSEFILE \"Scores.txt\"\nOUTPUT FirstScore") +
      "<p>If the first score typed was 12, the program outputs <b>12</b>.</p>" +
      "<p><b>A line of text</b>, not just a single number, is read and written the same way. This copies one line from <code>FileA.txt</code> into <code>FileB.txt</code>:</p>" +
      pre("DECLARE LineOfText : STRING\nOPENFILE \"FileA.txt\" FOR READ\nOPENFILE \"FileB.txt\" FOR WRITE\nREADFILE \"FileA.txt\", LineOfText\nWRITEFILE \"FileB.txt\", LineOfText\nCLOSEFILE \"FileA.txt\"\nCLOSEFILE \"FileB.txt\""),
    checks:[
      mc("Which statement opens a file so that existing data can be read from it?", "OPENFILE \"Records.txt\" FOR READ", ["OPENFILE \"Records.txt\" FOR WRITE","CLOSEFILE \"Records.txt\"","WRITEFILE \"Records.txt\", Item"], "READ mode is used to open a file so that data already in it can be retrieved."),
      fill("Complete the program that <b>saves</b> four names to a file.",
        "{1} \"Names.txt\" FOR WRITE\nFOR Index ← 1 TO 4\n   INPUT Name\n   {2} \"Names.txt\", Name\nNEXT Index\n{3} \"Names.txt\"",
       [["OPENFILE", ["OPEN", "READFILE", "FILEOPEN"]],
        ["WRITEFILE", ["READFILE", "OUTPUT", "SAVEFILE"]],
        ["CLOSEFILE", ["CLOSE", "ENDFILE", "OPENFILE"]]],
        "A file is opened with OPENFILE, written with WRITEFILE, and closed with CLOSEFILE so that the data is properly saved."),
      fill("Complete the program that <b>reads</b> a single stock level back from a file.",
        "OPENFILE \"Stock.txt\" FOR {1}\n{2} \"Stock.txt\", Level\nCLOSEFILE \"Stock.txt\"\nOUTPUT Level",
       [["READ", ["WRITE", "OUTPUT", "INPUT"]],
        ["READFILE", ["WRITEFILE", "INPUT", "OPENFILE"]]],
        "The file must be opened FOR READ, then READFILE copies a value from the file into the variable."),
      mc("What problem could occur if a program opens a file FOR WRITE when it actually needs to add to the existing data?", "The existing contents of the file are lost", ["The file cannot be opened at all","The file is automatically converted to FOR READ","Every variable in the program becomes global"], "Opening a file FOR WRITE creates a new, empty file, so any data already stored in it is overwritten."),
      mc("A program opens \"Log.txt\", writes one line to it, but the program ends without a CLOSEFILE statement. What is the risk?", "The written data may not be properly saved to the file", ["The file is automatically deleted","The variable used to hold the line becomes a constant","The program will refuse to open any other file"], "Closing a file ensures that all data passed to WRITEFILE is correctly saved to secondary storage.")
    ] }

  ];

  var TEST = {
    mcq:[
      mc("Which data type should be used to store the value TRUE or FALSE?", "BOOLEAN", ["CHAR","STRING","INTEGER"], "A BOOLEAN stores only TRUE or FALSE."),
      mc("What is the value of Count after <code>Count ← 0</code> and <code>FOR Index ← 1 TO 4</code> with <code>Count ← Count + 2</code> inside?", "8", ["4","6","2"], "Count increases by 2 four times: 2, 4, 6, 8."),
      mc("What does <code>DIV(23, 5)</code> return?", "4", ["3","5","18"], "23 ÷ 5 is 4 remainder 3, so DIV gives 4."),
      mc("A function that returns the area of a rectangle is called. Which statement is correct?", "It returns one value to where it was called", ["It is run with CALL","It cannot use parameters","It always outputs the result"], "A function returns one value that replaces the function call."),
      mc("What is the index of the last element of <code>ARRAY[1:12] OF STRING</code>?", "12", ["11","13","1"], "The array runs from index 1 to index 12.")
    ],
    typed:[
      { q:"Explain the difference between a WHILE loop and a REPEAT ... UNTIL loop.", groups:[["before","start","beginning","pre-condition","precondition"],["after","end","post-condition","postcondition"],["zero times","may not run","not run at all","never run","0 times","might not"],["at least once","once","always run","always runs","one time"]], need:3, model:"A WHILE loop tests its condition before the statements run, so it may run zero times. A REPEAT ... UNTIL loop tests the condition after the statements, so it always runs at least once. WHILE repeats while the condition is true; REPEAT repeats until it is true." },
      { q:"Write pseudocode that inputs 10 numbers into an array called Numbers and outputs the largest.", groups:[["array","numbers[","numbers ["],["for","repeat","while"],["input"],["largest","maximum","highest","biggest"],["if"],[">","greater","more"],["output","print"]], need:5, model:"FOR Index ← 1 TO 10, INPUT Numbers[Index], NEXT Index. Then Largest ← Numbers[1], FOR Index ← 2 TO 10, IF Numbers[Index] > Largest THEN Largest ← Numbers[Index], ENDIF, NEXT Index, then OUTPUT Largest." }
    ]
  };

  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat(LESSONS);
  (root.ILEARN_TESTS = root.ILEARN_TESTS || {})[8] = TEST;
})(typeof window !== "undefined" ? window : this);

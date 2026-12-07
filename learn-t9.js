/* iLearn topic 9: Databases (Cambridge IGCSE Computer Science 0478) */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx, fill = root.ILQ.fill;
  var DB = "hy7FwqJyE6c", SQ = "Gs8tTXPTo3E";
  var PLAYERS =
    "<table class='ln-table'><tr><th>ID</th><th>Name</th><th>Team</th><th>Points</th><th>Active</th></tr>" +
    "<tr><td>P1</td><td>Asha</td><td>Reds</td><td>42</td><td>TRUE</td></tr>" +
    "<tr><td>P2</td><td>Ben</td><td>Blues</td><td>35</td><td>FALSE</td></tr>" +
    "<tr><td>P3</td><td>Chen</td><td>Reds</td><td>51</td><td>TRUE</td></tr>" +
    "<tr><td>P4</td><td>Dina</td><td>Greens</td><td>35</td><td>TRUE</td></tr>" +
    "<tr><td>P5</td><td>Eli</td><td>Blues</td><td>60</td><td>TRUE</td></tr></table>";
  function sql(s){ return "<pre class='ln-pre'>" + s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;") + "</pre>"; }
  var LESSONS = [

  { id:"9.1a", code:"9.1", title:"Tables, fields and records",
    video:{ id:DB, start:31, label:"Video: what a database is (flat file)" },
    concept:
      "<p>A <b>database</b> is an organised collection of data. In this course you only work with a <b>single-table</b> database, also called a flat file.</p>" +
      "<ul><li>A <b>table</b> holds data about one type of thing (players, books, orders).</li><li>A <b>field</b> is one column: one piece of data about each item, e.g. <i>Name</i> or <i>Points</i>.</li><li>A <b>record</b> is one row: all the data about a single item, e.g. everything about one player.</li></ul>" +
      "<p>The field names are the column headings. Each record has a value for every field.</p>",
    example: PLAYERS +
      "<p>This table has <b>5 fields</b> (ID, Name, Team, Points, Active) and <b>5 records</b> (one per player). The record for Chen is the whole row <code>P3, Chen, Reds, 51, TRUE</code>.</p>",
    checks:[
      mc("In a database table that stores book loans, what is the term for one column, such as 'Due date'?", "A field", ["A record","A table","A primary key"], "A field is one column, holding one piece of data about each record."),
      mc("A school's database has the fields StudentName, Form and Mark, with 200 rows of data. How many records does it hold?", "200", ["3","203","600"], "Each row is one record, so the table holds 200 records. The 3 column headings are the fields."),
      mc("What does one record in a database table represent?", "All the data about one single item, held across one row", ["All the data about one single field, held across one column","The name given to the whole table","A single piece of data within one field"], "A record is one complete row, holding every field's value for a single item."),
      mc("A library database stores Title, Author, ISBN and Available. Which of these is a field in this table?", "Author", ["The whole row for one book","The entire table of books","The database itself"], "Author is one column heading, so it is a field. The whole row would be a record.")
    ] },

  { id:"9.1b", code:"9.1", title:"Validation in a database",
    concept:
      "<p>When defining a table you also decide how each field is <b>validated</b>, so that only sensible data can be entered. Validation checks that data is <b>reasonable</b>; it cannot prove it is correct.</p>" +
      "<ul><li><b>Presence check</b>: the field must not be left empty.</li><li><b>Range check</b>: the value must be between limits, e.g. Points from 0 to 100.</li><li><b>Length check</b>: the right number of characters, e.g. a 6-digit code.</li><li><b>Type check</b>: the right data type, e.g. only digits.</li><li><b>Format check</b>: the right pattern, e.g. <code>P</code> then a number.</li></ul>",
    example:
      "<p>For the Players table a designer could choose:</p><table class='ln-table'><tr><th>Field</th><th>Validation</th></tr><tr><td>ID</td><td>Presence check and format check (starts with P)</td></tr><tr><td>Points</td><td>Range check (0 to 100) and type check (integer)</td></tr></table><p>An entry of 250 points would be rejected, but 99 would be accepted even if the real score was 98.</p>",
    checks:[
      mc("A field called Quantity must contain a whole number between 1 and 50. Which validation checks are being used?", "Range check and type check", ["Presence check and length check","Format check only","Length check and range check"], "A range check ensures the value lies between 1 and 50, and a type check ensures it is a whole number (integer)."),
      mc("A field for a UK postcode is checked to ensure it follows a specific pattern of letters and numbers. Which validation check is this?", "Format check", ["Presence check","Range check","Length check"], "A format check ensures data follows a required pattern, such as the structure of a postcode."),
      mc("Why can validation not guarantee that data entered into a database is correct?", "It only checks that data is reasonable, not that it is true", ["It always rejects every value that is entered","It only works with numeric data types","It can only be applied to primary key fields"], "Validation checks data is sensible (in range, in the right format), but cannot know whether it is actually true."),
      mc("A field called MemberID must never be left empty when a new record is created. Which validation check ensures this?", "Presence check", ["Length check","Range check","Format check"], "A presence check makes sure a value has been entered and the field is not left blank.")
    ] },

  { id:"9.2", code:"9.2", title:"Database data types",
    video:{ id:DB, start:119, label:"Video: field data types" },
    concept:
      "<p>Each field has a <b>data type</b> that decides what it can hold. The six types in the syllabus are:</p>" +
      "<table class='ln-table' style='text-align:left'><tr><th>Type</th><th>Holds</th><th>Example</th></tr>" +
      "<tr><td><b>Text / alphanumeric</b></td><td>Letters, digits and symbols</td><td>\"Hello\", \"2JK8D\"</td></tr>" +
      "<tr><td><b>Character</b></td><td>One letter, digit or symbol</td><td>\"B\"</td></tr>" +
      "<tr><td><b>Boolean</b></td><td>Only two values (True/False or Yes/No)</td><td>True</td></tr>" +
      "<tr><td><b>Integer</b></td><td>A whole number</td><td>42</td></tr>" +
      "<tr><td><b>Real</b></td><td>A number with a decimal part</td><td>9.99</td></tr>" +
      "<tr><td><b>Date/time</b></td><td>A date and/or a time</td><td>14/10/2026</td></tr></table>" +
      "<p>Numbers that are never calculated with (phone numbers, ID codes) are stored as <b>text</b>, so a leading zero is kept.</p>",
    example:
      "<table class='ln-table'><tr><th>Field</th><th>Sensible type</th><th>Why</th></tr><tr><td>Surname</td><td>Text</td><td>Letters</td></tr><tr><td>Grade (A, B, C)</td><td>Character</td><td>One character</td></tr><tr><td>Has paid?</td><td>Boolean</td><td>Yes or No</td></tr><tr><td>Number of items</td><td>Integer</td><td>Whole number</td></tr><tr><td>Price</td><td>Real</td><td>Has pence</td></tr><tr><td>Date of birth</td><td>Date/time</td><td>A date</td></tr></table>",
    checks:[
      mc("A field called DateJoined stores values such as 03/09/2026. Which data type is most suitable?", "Date/time", ["Text","Integer","Character"], "DateJoined stores a calendar date, so the date/time data type is most suitable."),
      mc("A field called Grade stores a single letter, such as A, B or C. Which data type is most suitable?", "Character", ["Text","Boolean","Integer"], "A field holding exactly one letter, digit or symbol should use the character data type."),
      mc("A field called PostCode stores values such as 'SW1A 1AA', which is never used in a calculation. Why is it stored as text rather than a numeric type?", "So that any leading characters or letters are not lost or misinterpreted", ["So that it can be used in arithmetic calculations","So that it takes up less storage space than a numeric type","So that it can act as the table's primary key automatically"], "Numbers that are never calculated with, and that may contain letters, are stored as text so nothing is lost or misread."),
      mc("Which data type should be used for a field called InStock that only ever holds the value True or False?", "Boolean", ["Character","Integer","Real"], "A field with exactly two possible values should use the Boolean data type.")
    ] },

  { id:"9.3", code:"9.3", title:"Primary keys",
    video:{ id:DB, start:148, label:"Video: primary key" },
    concept:
      "<p>A <b>primary key</b> is a field whose value is <b>unique</b> for every record, so it identifies exactly one record. It can never be repeated or left empty.</p>" +
      "<p>To choose a primary key, ask: <i>could two records ever have the same value in this field?</i> If yes, it is not suitable.</p>" +
      "<ul><li>Names, teams and scores can repeat, so they are poor keys.</li><li>An <b>ID number</b> given to each record is a good key.</li></ul>",
    example: PLAYERS +
      "<p><b>Name</b> could repeat (two players called Chen). <b>Team</b> repeats (two Reds). <b>Points</b> repeats (35 appears twice). <b>ID</b> is different for every player, so <b>ID</b> is the best primary key.</p>",
    checks:[
      mc("A table stores Name, DateOfBirth and HouseGroup for students. Which of these fields is least suitable as a primary key?", "HouseGroup, because many students can share the same house group", ["Name, because it is always unique for every student","DateOfBirth, because it is always unique for every student","All three fields are equally suitable"], "Several students can belong to the same house group, so it cannot guarantee a unique value for every record."),
      mc("What must be true of the value in a primary key field for every record in a table?", "It must be unique and never left empty", ["It must always be a whole number","It must always be exactly 8 characters long","It must be the first field listed in the table"], "A primary key value must be unique to one record and must never be left blank."),
      mc("A new field, OrderRef, is added to a table of customer orders, with a different value generated for every order. Why is this a good choice of primary key?", "Its value is guaranteed to be unique for every record", ["It is shorter than the other fields in the table","It is always a Boolean data type","It is always entered by the customer, not the system"], "A field created specifically so that no two records share the same value makes a reliable primary key."),
      mc("Can two different records in the same table share the same primary key value?", "No, a primary key value must be unique to one record", ["Yes, as long as the values are in different fields","Yes, but only if the table has more than one key field","Yes, as long as no validation checks are applied"], "A primary key must identify exactly one record, so its value can never be repeated.")
    ] },

  { id:"9.4a", code:"9.4", title:"SQL: SELECT and FROM",
    video:{ id:SQ, start:61, label:"Video: SELECT and FROM" },
    concept:
      "<p><b>SQL</b> (structured query language) is used to ask questions of a database. A <b>query</b> chooses which fields (columns) to show.</p>" +
      sql("SELECT field1, field2\nFROM table") +
      "<ul><li><code>SELECT</code> lists the fields to display, separated by commas.</li><li><code>FROM</code> names the table.</li><li><code>SELECT *</code> shows every field.</li></ul>" +
      "<p>Without a WHERE clause, <b>every record</b> is returned, but only the chosen fields, in the order you list them.</p>",
    example: PLAYERS + sql("SELECT Name, Points\nFROM Players") +
      "<p>Output (every record, two fields): <b>Asha 42, Ben 35, Chen 51, Dina 35, Eli 60</b>.</p>",
    checks:[
      mc("Which part of an SQL query lists the fields that should be displayed in the output?", "SELECT", ["FROM","WHERE","ORDER BY"], "SELECT lists the fields to be shown, separated by commas."),
      mc("What does the query <code>SELECT * FROM Books</code> display?", "Every field and every record in the Books table", ["Only the field names in the Books table, with no data","Only the first record in the Books table","Every field, but only for records that meet a condition"], "SELECT * shows every field, and with no WHERE clause every record is returned."),
      fill("Complete the SQL to show the <b>Title</b> and <b>Author</b> of every book in the table <b>Books</b>.",
        "{1} Title, Author\n{2} Books",
       [["SELECT", ["GET", "SHOW", "FIND"]],
        ["FROM", ["IN", "TABLE", "WHERE"]]],
        "SELECT lists the fields to show; FROM names the table they come from."),
      mc("Using a table Books with fields Title, Author and Price, how many fields does <code>SELECT Title, Price FROM Books</code> return for each record?", "2", ["3","1","All the fields in the table"], "SELECT lists exactly which fields to display; here Title and Price are listed, so 2 fields are returned.")
    ] },

  { id:"9.4b", code:"9.4", title:"SQL: WHERE",
    video:{ id:SQ, start:77, label:"Video: WHERE" },
    concept:
      "<p><code>WHERE</code> filters the records, so only those that meet a condition are returned.</p>" +
      sql("SELECT fields\nFROM table\nWHERE condition") +
      "<p>Conditions use these operators: <code>=</code> equal, <code>&lt;&gt;</code> not equal, <code>&lt;</code> less than, <code>&lt;=</code> less than or equal, <code>&gt;</code> greater than, <code>&gt;=</code> greater than or equal.</p>" +
      "<p>Text values go in quotes, e.g. <code>Team = \"Reds\"</code>. Numbers do not.</p>",
    example: PLAYERS + sql("SELECT Name\nFROM Players\nWHERE Points > 40") +
      "<p>Which players have more than 40 points? Asha (42), Chen (51) and Eli (60). Output: <b>Asha, Chen, Eli</b>. Ben and Dina have 35, so they are left out.</p>",
    checks:[
      mc("Which operator means 'not equal to' in an SQL WHERE clause?", "<>", ["=","=>","=="], "The operator <> means not equal to; = tests for equality."),
      mc("Using the Players table (points 42, 35, 51, 35, 60), what does <code>SELECT Name FROM Players WHERE Points &lt; 40</code> output?", "Ben, Dina", ["Asha, Chen","Eli only","Asha, Chen, Eli"], "Ben (35) and Dina (35) are the only players with fewer than 40 points."),
      mc("In an SQL query, text values used in a WHERE condition must be written:", "Inside quotation marks", ["Inside square brackets","In capital letters only","Inside round brackets"], "Text values are placed in quotation marks, for example Team = \"Reds\"; numbers are not."),
      fill("Complete the SQL to show the names of players in the <b>Greens</b> team.",
        "SELECT {1}\nFROM Players\nWHERE Team {2} \"Greens\"",
       [["Name", ["Players", "Points", "*"]],
        ["=", ["<", ">", "<>"]]],
        "SELECT the field to display (Name). WHERE Team = \"Greens\" filters to only the matching records.")
    ] },

  { id:"9.4c", code:"9.4", title:"SQL: ORDER BY",
    video:{ id:SQ, start:277, label:"Video: ORDER BY ascending / descending" },
    concept:
      "<p><code>ORDER BY</code> sorts the results. It goes at the end of the query.</p>" +
      sql("SELECT fields\nFROM table\nORDER BY field ASC") +
      "<ul><li><code>ASC</code> (ascending): smallest to largest, or A to Z.</li><li><code>DESC</code> (descending): largest to smallest, or Z to A.</li></ul>" +
      "<p>It can be combined with WHERE; the order is SELECT, FROM, WHERE, then ORDER BY.</p>",
    example: PLAYERS + sql("SELECT Name, Points\nFROM Players\nORDER BY Points DESC") +
      "<p>Highest points first: <b>Eli 60, Chen 51, Asha 42</b>, then Ben 35 and Dina 35 (a tie, so these two may appear in either order).</p>",
    checks:[
      mc("Which keyword, placed after ORDER BY, sorts text alphabetically from A to Z?", "ASC", ["DESC","UP","ALPHA"], "ASC (ascending) sorts from smallest to largest, or A to Z. DESC sorts the opposite way."),
      mc("Using the Players table (points 42, 35, 51, 35, 60), which player is listed last by <code>SELECT Name FROM Players ORDER BY Points ASC</code>?", "Eli", ["Asha","Ben","Dina"], "ASC sorts from lowest to highest, so the player with the most points, Eli (60), is listed last."),
      mc("In which order must the clauses of an SQL query be written?", "SELECT, FROM, WHERE, ORDER BY", ["FROM, SELECT, ORDER BY, WHERE","ORDER BY, SELECT, FROM, WHERE","SELECT, ORDER BY, FROM, WHERE"], "A valid SQL query lists SELECT first, then FROM, then an optional WHERE, then an optional ORDER BY."),
      fill("Complete the SQL to show <b>Name</b> and <b>Team</b>, sorted alphabetically by <b>Name</b>.",
        "SELECT Name, Team\nFROM Players\n{1} Name {2}",
       [["ORDER BY", ["SORT BY", "GROUP BY", "ARRANGE"]],
        ["ASC", ["DESC", "DOWN", "HIGH"]]],
        "ORDER BY sorts the results; ASC sorts from A to Z (ascending).")
    ] },

  { id:"9.4d", code:"9.4", title:"SQL: AND and OR",
    video:{ id:SQ, start:322, label:"Video: AND and OR" },
    concept:
      "<p>Use <code>AND</code> and <code>OR</code> to combine conditions in a WHERE clause.</p>" +
      "<ul><li><b>AND</b>: a record is returned only if <b>both</b> conditions are true.</li><li><b>OR</b>: a record is returned if <b>at least one</b> condition is true.</li></ul>" +
      "<p>AND gives fewer records; OR gives the same or more. Each condition must be written in full: <code>Team = \"Reds\" OR Team = \"Blues\"</code>.</p>",
    example: PLAYERS +
      sql("SELECT Name\nFROM Players\nWHERE Team = \"Blues\" AND Points > 40") +
      "<p>Ben is Blues but has 35, so he fails the second test. Only <b>Eli</b> passes both.</p>" +
      sql("SELECT Name\nFROM Players\nWHERE Team = \"Greens\" OR Points > 50") +
      "<p>Dina is Greens; Chen (51) and Eli (60) have over 50. Output: <b>Chen, Dina, Eli</b>.</p>",
    checks:[
      mc("Which keyword returns a record if at least one of two conditions is true?", "OR", ["AND","NOT","WHERE"], "OR returns a record when at least one condition is true; AND needs both to be true."),
      mc("Using the Players table, how many records are returned by <code>WHERE Team = \"Blues\" AND Active = TRUE</code>?", "1", ["2","0","5"], "Blues are Ben (Active = FALSE) and Eli (Active = TRUE). Only Eli meets both conditions."),
      mc("A query uses <code>WHERE Points > 50 OR Team = \"Blues\"</code>. Using the Players table, which players are returned?", "Ben, Chen, Eli", ["Chen, Eli","Ben, Eli","Asha, Dina"], "Chen (51) and Eli (60) have more than 50 points; Ben and Eli are in the Blues team. Combined with OR: Ben, Chen, Eli."),
      fill("Complete the SQL to show the names of players who are in the <b>Reds</b> team <b>or</b> have more than 55 points.",
        "SELECT Name\nFROM Players\nWHERE Team = \"Reds\" {1} Points {2} 55",
       [["OR", ["AND", "NOT", "ALSO"]],
        [">", ["<", "=", ">="]]],
        "OR returns a record if at least one condition is true; AND would require both conditions to be met.")
    ] },

  { id:"9.4e", code:"9.4", title:"SQL: SUM and COUNT",
    video:{ id:SQ, start:365, label:"Video: COUNT and SUM" },
    concept:
      "<p>Two functions calculate one answer from many records:</p>" +
      "<ul><li><code>SUM(field)</code> adds up all the values in a numeric field.</li><li><code>COUNT(field)</code> counts how many records are returned.</li></ul>" +
      sql("SELECT SUM(field)\nFROM table\nWHERE condition") +
      "<p>The WHERE clause is applied first, so SUM and COUNT only use the records that match.</p>",
    example: PLAYERS +
      sql("SELECT SUM(Points)\nFROM Players\nWHERE Team = \"Reds\"") +
      "<p>The Reds are Asha (42) and Chen (51): 42 + 51 = <b>93</b>.</p>" +
      sql("SELECT COUNT(ID)\nFROM Players\nWHERE Active = TRUE") +
      "<p>Asha, Chen, Dina and Eli are active, so the output is <b>4</b>.</p>",
    checks:[
      mc("Which SQL function adds together all the values in a numeric field for the matching records?", "SUM", ["COUNT","ORDER BY","TOTAL"], "SUM adds up all the values in a numeric field for the records that are returned."),
      mc("What does <code>SELECT COUNT(ID) FROM Players WHERE Active = TRUE</code> output for the Players table (Asha, Chen, Dina and Eli are active)?", "4", ["5","1","223"], "COUNT gives the number of matching records; four players have Active = TRUE."),
      mc("What is calculated first when a query uses WHERE together with SUM or COUNT?", "The WHERE clause is applied first, to select the matching records", ["SUM or COUNT is applied first, then WHERE removes unwanted totals","Both are calculated at exactly the same time, independently","ORDER BY is always applied before WHERE"], "WHERE filters the records first, and SUM or COUNT is then calculated only from the records that matched."),
      fill("Complete the SQL to find the <b>total</b> of the Points for the Blues team.",
        "SELECT {1}(Points)\nFROM Players\nWHERE Team = \"Blues\"",
       [["SUM", ["COUNT", "TOTAL", "ADD"]]],
        "SUM adds together the values of a field for the matching records; COUNT would only give the number of matching records.")
    ] }

  ];

  var TEST = {
    mcq:[
      mc("In a database table of students, what is a field?", "One column of data for each student", ["All the data about one single student","The whole table of student data","A unique code given to each student"], "A field is a column. A record is a row."),
      mc("Which data type should be used for the field IsMember, which holds Yes or No?", "Boolean", ["Integer","Text","Real"], "Only two possible values means Boolean."),
      mc("A table stores the fields Surname, Form and Mark. A StudentID field is added. Why is StudentID the best primary key?", "Its value is unique for every student", ["It is the shortest field","It is a number","It is always the first field"], "A primary key must never repeat. Surnames, forms and marks all can."),
      mc("What does <code>SELECT COUNT(ID) FROM Players WHERE Points &gt; 40</code> output for the Players table (points 42, 35, 51, 35, 60)?", "3", ["5","2","153"], "Players with more than 40 points are 42, 51 and 60, so the count is 3."),
      mc("Which query lists the names of the players in alphabetical order?", "SELECT Name FROM Players ORDER BY Name ASC", ["SELECT Name FROM Players WHERE Name ASC","ORDER BY Name FROM Players SELECT Name","SELECT Name ORDER Players BY ASC"], "SELECT, FROM and then ORDER BY with ASC for A to Z.")
    ],
    typed:[
      { q:"Explain what a primary key is and why it is used.", groups:[["unique","different","no two","never repeat","not repeated"],["field","column","value"],["identify","identifies","find","distinguish"],["record","row"]], need:3, model:"A primary key is a field whose value is unique for every record, so no two records share it. It is used to identify one specific record." },
      { q:"Write an SQL query to display the Name and Points of all players in the Reds team, with the highest points first.", groups:[["select name"],["points"],["from players"],["where"],["reds"],["order by"],["desc"]], need:6, model:"SELECT Name, Points FROM Players WHERE Team = \"Reds\" ORDER BY Points DESC" }
    ]
  };

  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat(LESSONS);
  (root.ILEARN_TESTS = root.ILEARN_TESTS || {})[9] = TEST;
})(typeof window !== "undefined" ? window : this);

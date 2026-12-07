/* ============================================================
   learn-data.js  --  iLearn lessons (Cambridge IGCSE Computer Science 0478, 2026-2028)
   Each lesson teaches ONE idea from ONE syllabus objective:
     concept -> worked example -> 1-2 mastery questions.
   code  : syllabus objective (see syllabus-objectives.js), e.g. "1.1.2"
   id    : unique lesson id (a code with several ideas has several lessons)
   Lessons are listed in syllabus order. Objectives with no lesson yet are
   shown in the journey as "Coming soon", in the right place.
   ============================================================ */
(function(root){
  "use strict";
  var LESSONS = [

  // ===================== 1.1 Number systems =====================
  { id:"1.1.1", code:"1.1.1", title:"Why computers use binary",
    video:{ id:"pol5ado7YCc", label:"Video: number systems" },
    concept:
      "<p>A computer is built from billions of tiny electronic switches. A switch has only two states, <b>on</b> or <b>off</b>, so a computer can only work with two values. We write these two values as <b>1</b> (on) and <b>0</b> (off). This is <b>binary</b>.</p>" +
      "<p>Because of this, <b>any form of data</b> (numbers, text, sound, images and even the program instructions) has to be <b>converted to binary</b> before the computer can process it. Inside the computer the binary data is processed using <b>logic gates</b> and is stored in <b>registers</b>.</p>",
    example:
      "<p>The letter <b>A</b> cannot be stored as a letter. It is stored as a binary pattern, for example <code>01000001</code>.</p>" +
      "<ul><li>A photo is stored as a long list of binary numbers, one for the colour of each pixel.</li><li>A song is stored as a long list of binary numbers measuring the sound wave.</li><li>The instruction to add two numbers is also stored as binary.</li></ul>",
    checks:[
      { q:"Which statement best explains why a computer's components can only directly work with two values?", options:["Electronic switches inside the computer only have two states, on and off","Binary calculations always produce a more accurate result than denary ones","Programmers find it easier to debug programs written in binary","Binary uses fewer characters than denary numbers, so typing is faster"], correct:0, explain:"Electronic switches have only two states, which are represented as 1 and 0, so all processing must use these two values." },
      { q:"A microphone turns a voice recording into digital data for a computer. In what form must this data be stored and processed?", options:["As printed text characters","As hexadecimal digits","As binary digits (1s and 0s)","As denary numbers"], correct:2, explain:"Any form of data, including sound, must be converted into binary before a computer can store or process it." },
      { q:"Which of these is processed and stored inside a computer using logic gates and registers?", options:["Only numerical data, because text cannot be converted to binary","Every type of data, including instructions, once converted to binary","Only image data, because sound cannot be represented digitally","Only program instructions, because data values are stored differently"], correct:1, explain:"All data and instructions are converted to binary, which is then processed using logic gates and stored in registers." },
      { q:"A games console must display video, play sound and run program code at the same time. Why can all of these be processed by the same hardware?", options:["They are compressed into a single hexadecimal file before processing","They are converted into ASCII character codes before processing","They are all converted into binary, which the console's switches and logic gates can process","The console uses a separate number system for each type of data"], correct:2, explain:"Every type of data is represented as binary, so the same electronic switches and logic gates can process video, sound and instructions alike." }
    ] },

  { id:"1.1.2a", code:"1.1.2", title:"Denary, binary and hexadecimal",
    video:{ id:"pol5ado7YCc", label:"Video: number systems" },
    concept:
      "<p>A <b>number system</b> has a <b>base</b>: the number of different digits it uses. Each column is worth the base times more than the column to its right.</p>" +
      "<table class='ln-table'><tr><th>System</th><th>Base</th><th>Digits used</th><th>Column values (right to left)</th></tr>" +
      "<tr><td><b>Denary</b></td><td>10</td><td>0 to 9</td><td>1, 10, 100, 1000 ...</td></tr>" +
      "<tr><td><b>Binary</b></td><td>2</td><td>0 and 1</td><td>1, 2, 4, 8, 16 ...</td></tr>" +
      "<tr><td><b>Hexadecimal</b></td><td>16</td><td>0 to 9, then A to F</td><td>1, 16, 256 ...</td></tr></table>" +
      "<p>Hexadecimal needs 16 digits but we only have the ten symbols 0 to 9, so the letters <b>A to F</b> stand for the values 10 to 15.</p>",
    example:
      "<table class='ln-table'><tr><th>Denary</th><td>0</td><td>1</td><td>2</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td></tr>" +
      "<tr><th>Binary</th><td>0</td><td>1</td><td>10</td><td>1001</td><td>1010</td><td>1011</td><td>1100</td><td>1101</td><td>1110</td><td>1111</td></tr>" +
      "<tr><th>Hex</th><td>0</td><td>1</td><td>2</td><td>9</td><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td></tr></table>" +
      "<p>Notice that the largest single hexadecimal digit, <b>F</b>, is 15, and 15 in binary is <code>1111</code> (four bits).</p>",
    checks:[
      { q:"What is the base of the binary number system?", options:["2","8","10","16"], correct:0, explain:"Binary uses only two digits, 0 and 1, so it is base 2." },
      { q:"Which set of digits is used in the denary (base 10) number system?", options:["0 and 1","0 to 7","0 to 9","0 to 9 and A to F"], correct:2, explain:"Denary is base 10, so it uses the ten digits 0 to 9." },
      { q:"In the hexadecimal number system, which denary value does the digit C represent?", options:["11","12","13","10"], correct:1, explain:"A = 10, B = 11, C = 12, D = 13, so C has the denary value 12." },
      { q:"Which number system has column values, from right to left, of 1, 2, 4, 8, 16 ...?", options:["Denary","Binary","Hexadecimal","ASCII"], correct:1, explain:"Binary column values double each time because its base is 2, giving 1, 2, 4, 8, 16 and so on." }
    ] },

  { id:"1.1.2b", code:"1.1.2", title:"Converting between binary and denary",
    video:{ id:"4ZfqXkptPus", label:"Video: binary numbers" },
    concept:
      "<p>Write the column headings for an 8-bit binary number, from right to left, doubling each time:</p>" +
      "<table class='ln-table'><tr><td>128</td><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td><td>2</td><td>1</td></tr></table>" +
      "<p><b>Binary to denary:</b> add up the column headings that have a 1 under them.</p>" +
      "<p><b>Denary to binary:</b> work from the left. If the heading fits into what is left, write 1 and subtract it. If not, write 0.</p>" +
      "<p>In the exam, numbers can be up to 16 bits long. The headings simply carry on doubling to the left (256, 512 ... up to 32768).</p>",
    example:
      "<p><b>Binary to denary:</b> <code>10101100</code></p>" +
      "<table class='ln-table'><tr><td>128</td><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td><td>2</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td></tr></table>" +
      "<p>128 + 32 + 8 + 4 = <b>172</b></p>" +
      "<p><b>Denary to binary:</b> 189</p>" +
      "<p>189 &minus; 128 = 61 (write 1). 64 does not fit (0). 61 &minus; 32 = 29 (1). 29 &minus; 16 = 13 (1). 13 &minus; 8 = 5 (1). 5 &minus; 4 = 1 (1). 2 does not fit (0). 1 &minus; 1 = 0 (1).</p>" +
      "<p>Answer: <code>10111101</code></p>",
    checks:[
      { q:"What is the 8-bit binary number 01011010 in denary?", options:["90","88","82","74"], correct:0, explain:"64 + 16 + 8 + 2 = 90." },
      { q:"What is the denary number 215 written as an 8-bit binary number?", options:["11010110","11011011","11010111","10010111"], correct:2, explain:"215 = 128 + 64 + 16 + 4 + 2 + 1, so the 1s are under 128, 64, 16, 4, 2 and 1: 11010111." },
      { q:"Which column headings are used for an 8-bit binary number, from left to right?", options:["256, 128, 64, 32, 16, 8, 4, 2","128, 64, 32, 16, 8, 4, 2, 1","1, 2, 4, 8, 16, 32, 64, 128","100, 80, 60, 40, 20, 10, 5, 1"], correct:1, explain:"Each column from the left is half the one before it: 128, 64, 32, 16, 8, 4, 2, 1." },
      { q:"What is the 8-bit binary number 00100111 in denary?", options:["39","37","47","35"], correct:0, explain:"32 + 4 + 2 + 1 = 39." }
    ] },

  { id:"1.1.2c", code:"1.1.2", title:"Converting between hexadecimal and denary",
    concept:
      "<p>A two-digit hexadecimal number has two columns: the <b>16s</b> column on the left and the <b>1s</b> column on the right.</p>" +
      "<p><b>Hex to denary:</b> multiply the left digit by 16, then add the right digit. (Remember A = 10 ... F = 15.)</p>" +
      "<p><b>Denary to hex:</b> divide by 16. The whole-number answer is the left digit, the remainder is the right digit. Change any value from 10 to 15 into a letter.</p>",
    example:
      "<p><b>Hex to denary:</b> <code>3E</code></p>" +
      "<p>3 &times; 16 = 48, and E = 14, so 48 + 14 = <b>62</b>.</p>" +
      "<p><b>Denary to hex:</b> 173</p>" +
      "<p>173 &divide; 16 = 10 remainder 13. 10 is A and 13 is D, so the answer is <code>AD</code>.</p>" +
      "<p>Check: 10 &times; 16 = 160, and 160 + 13 = 173. &#10003;</p>",
    checks:[
      { q:"What is the hexadecimal number 4B in denary?", options:["75","64","79","70"], correct:0, explain:"4 x 16 = 64, and B = 11, so 64 + 11 = 75." },
      { q:"What is the denary number 142 written in hexadecimal?", options:["E8","8E","9D","7E"], correct:1, explain:"142 divided by 16 is 8 remainder 14, so the left digit is 8 and the right digit is E (14): 8E." },
      { q:"What is the hexadecimal number A7 in denary?", options:["167","170","157","177"], correct:0, explain:"A = 10, so 10 x 16 = 160, and 160 + 7 = 167." },
      { q:"Which calculation correctly converts the hexadecimal number 5C to denary?", options:["(5 x 16) + 16","(5 x 16) + 12","(12 x 16) + 5","(5 x 10) + 12"], correct:1, explain:"The left digit (5) is multiplied by 16 and the right digit (C = 12) is added: (5 x 16) + 12 = 92." }
    ] },

  { id:"1.1.2d", code:"1.1.2", title:"Converting between hexadecimal and binary",
    concept:
      "<p>One hexadecimal digit is exactly <b>4 binary bits</b> (a nibble), because 4 bits can hold the values 0 to 15. That makes this conversion very quick:</p>" +
      "<p><b>Binary to hex:</b> split the binary number into groups of 4 bits, starting from the right. Convert each group to one hex digit.</p>" +
      "<p><b>Hex to binary:</b> write each hex digit as a 4-bit group, then join the groups together.</p>",
    example:
      "<p><b>Binary to hex:</b> <code>10111110</code></p>" +
      "<p>Split: <code>1011</code> <code>1110</code>. 1011 = 11 = B and 1110 = 14 = E. Answer: <code>BE</code>.</p>" +
      "<p><b>Hex to binary:</b> <code>3E</code></p>" +
      "<p>3 = <code>0011</code> and E = <code>1110</code>, so the answer is <code>00111110</code>.</p>",
    checks:[
      { q:"What is the hexadecimal number 9A written as an 8-bit binary number?", options:["10011010","10011001","01101001","10010110"], correct:0, explain:"9 = 1001 and A (10) = 1010, so 9A = 10011010." },
      { q:"What is the binary number 01110011 written in hexadecimal?", options:["73","37","7C","3E"], correct:0, explain:"Split into 0111 and 0011. 0111 = 7 and 0011 = 3, so the answer is 73." },
      { q:"Why can each hexadecimal digit be converted directly to a group of exactly 4 binary bits?", options:["Because a byte always contains exactly 2 hexadecimal digits","Because 4 bits can represent all 16 possible hexadecimal digit values (0 to 15)","Because hexadecimal numbers never need more than 8 bits","Because each hexadecimal digit is worth twice the value of a binary digit"], correct:1, explain:"4 bits can represent 2^4 = 16 different values, which exactly matches the 16 possible hexadecimal digits." },
      { q:"What is the hexadecimal number F3 written as an 8-bit binary number?", options:["11110011","11110001","01111100","11100011"], correct:0, explain:"F = 1111 and 3 = 0011, so F3 = 11110011." }
    ] },

  { id:"1.1.3", code:"1.1.3", title:"Why hexadecimal is used",
    concept:
      "<p>Computers work in binary, but long binary numbers are hard for people to read, copy and remember. <b>Hexadecimal</b> is a shorter way to write the same binary value, because <b>one hex digit stands for 4 bits</b>. So an 8-bit byte needs only <b>2 hex digits</b>.</p>" +
      "<p>Hexadecimal is <b>easier for humans to understand</b> than binary and it is <b>less likely that mistakes</b> are made when typing or reading it. The computer still stores everything in binary.</p>" +
      "<p>Places where hexadecimal is used include: <b>colour codes</b> in web pages (HTML), <b>MAC addresses</b>, <b>IPv6 addresses</b>, memory addresses and error codes.</p>",
    example:
      "<table class='ln-table'><tr><th>Binary (8 bits)</th><th>Hexadecimal</th></tr><tr><td><code>11111111</code></td><td><code>FF</code></td></tr><tr><td><code>10111110</code></td><td><code>BE</code></td></tr></table>" +
      "<p>A web colour such as <code>#FF0000</code> means: red = FF (255), green = 00, blue = 00, which is pure red. Writing it as 24 binary bits would be much harder to read.</p>" +
      "<p>A MAC address such as <code>3A-7F-C2-19-0B-E4</code> is also written in hexadecimal.</p>",
    checks:[
      { q:"Why is a MAC address usually written in hexadecimal rather than binary?", options:["It is a much shorter, easier to read representation of the same binary value","Hexadecimal numbers take up less storage inside the computer","A MAC address cannot be converted into binary","Network hardware can only process hexadecimal digits"], correct:0, explain:"Hexadecimal gives the same value as binary but in far fewer digits, making it easier for people to read and copy correctly." },
      { q:"How many hexadecimal digits are needed to represent one byte (8 bits)?", options:["1","2","4","8"], correct:1, explain:"Each hex digit represents 4 bits, so an 8-bit byte needs exactly 2 hex digits." },
      { q:"Which of these is an example of hexadecimal being used in computing?", options:["A sample rate for a sound recording","An IPv6 address","A file's compression ratio","The number of records in a database table"], correct:1, explain:"IPv6 addresses, like MAC addresses and colour codes, are written in hexadecimal." },
      { q:"A programmer reads an error code written as 1F. Why might hexadecimal be chosen for this instead of binary?", options:["It is shorter and less likely to be misread or mistyped by a person","Hexadecimal error codes execute faster than binary ones","The computer cannot generate an error code in binary","Hexadecimal is the only number system that can represent negative values"], correct:0, explain:"Hexadecimal gives a much shorter representation than binary, reducing the chance of a person making a reading or typing mistake." }
    ] },

  { id:"1.1.4a", code:"1.1.4", title:"Adding binary numbers",
    concept:
      "<p>Add two binary numbers column by column, from <b>right to left</b>, just like denary addition. There are only four things that can happen in a column:</p>" +
      "<table class='ln-table'><tr><th>Column sum</th><th>Write</th><th>Carry</th></tr><tr><td>0 + 0</td><td>0</td><td>0</td></tr><tr><td>0 + 1</td><td>1</td><td>0</td></tr><tr><td>1 + 1</td><td>0</td><td>1</td></tr><tr><td>1 + 1 + 1 (with a carry)</td><td>1</td><td>1</td></tr></table>" +
      "<p>Remember: 1 + 1 = 10 in binary (write 0, carry 1).</p>",
    example:
      "<p>Add <code>00110101</code> (53) and <code>01001110</code> (78).</p>" +
      "<pre class='ln-pre'>  0 0 1 1 0 1 0 1\n+ 0 1 0 0 1 1 1 0\n-----------------\n  1 0 0 0 0 0 1 1</pre>" +
      "<p>Right to left: 1+0 = 1; 0+1 = 1; 1+1 = 0 carry 1; 0+1+1 = 0 carry 1; 1+1+1 = 1 carry 1; 1+0+1 = 0 carry 1; 0+0+1 = 1; 0+1 = 1.</p>" +
      "<p>The answer is <code>10000011</code> = 131, and 53 + 78 = 131. &#10003;</p>",
    checks:[
      { q:"What is 00000111 + 00000011 in binary?", options:["00001010","00001011","00001110","00000100"], correct:0, explain:"7 + 3 = 10, and the carries ripple through the lower bits to give 00001010." },
      { q:"What is the result, in a single binary column, of adding 1 + 1 + 1 (a column that already has a carry in)?", options:["Write 1, carry 0","Write 0, carry 1","Write 1, carry 1","Write 11, carry 1"], correct:2, explain:"1 + 1 + 1 = 3, which is 11 in binary, so write 1 in that column and carry 1 into the next column." },
      { q:"What is 00011011 + 00000101 in binary?", options:["00100001","00100000","00011111","00010000"], correct:1, explain:"27 + 5 = 32, which is 00100000 in 8-bit binary." },
      { q:"When adding two binary numbers, in which direction are the columns added?", options:["From left to right, carrying into the next column on the right","From right to left, carrying into the next column on the left","Both directions at once, then the results are combined","In any order, since binary addition does not use carries"], correct:1, explain:"Binary addition works column by column from right to left, exactly like denary addition, with any carry passed to the column on the left." }
    ] },

  { id:"1.1.4b", code:"1.1.4", title:"Overflow errors",
    concept:
      "<p>A register or device can only store a <b>fixed number of bits</b>, for example 8 bits. The largest value that fits in 8 bits is <b>255</b> (<code>11111111</code>).</p>" +
      "<p>An <b>overflow error</b> happens when the result of a calculation is <b>too big to fit</b> in the available bits. The answer needs a 9th bit, but there is nowhere to store it, so the value that should be returned is outside the limit the computer can represent.</p>" +
      "<p>The same idea applies to other limits, for example a 16-bit register holds values up to 65 535.</p>",
    example:
      "<p>Add <code>11001000</code> (200) and <code>01100100</code> (100) in an 8-bit register.</p>" +
      "<pre class='ln-pre'>  1 1 0 0 1 0 0 0\n+ 0 1 1 0 0 1 0 0\n-------------------\n1 0 0 1 0 1 1 0 0</pre>" +
      "<p>The correct answer is 300, which needs <b>9 bits</b>. An 8-bit register cannot hold the extra left-most bit, so an <b>overflow error</b> occurs.</p>",
    checks:[
      { q:"Two 8-bit binary integers, both representing 150, are added together. What happens?", options:["The result is stored correctly as 300","An overflow error occurs, because the true result needs 9 bits","The register automatically expands to 9 bits","The result is rounded down to 255"], correct:1, explain:"150 + 150 = 300, which needs 9 bits to represent. An 8-bit register cannot store the extra bit, so an overflow error occurs." },
      { q:"What is the largest denary value that can be stored in an unsigned 16-bit register?", options:["65536","65535","32767","99999"], correct:1, explain:"A 16-bit register can hold 2^16 = 65536 different values, from 0 to 65535." },
      { q:"Why can an 8-bit register not store the correct result of 180 + 180?", options:["The result is a negative number, which an 8-bit register cannot store","180 cannot be converted into binary","The result, 360, needs more than 8 bits to represent it","The two numbers are both even, which registers cannot add"], correct:2, explain:"180 + 180 = 360, which exceeds 255, the largest value an 8-bit register can hold, so it needs more than 8 bits." },
      { q:"Which of these additions of two 8-bit binary integers would cause an overflow error?", options:["11111111 + 00000001","00000001 + 00000001","01111111 + 00000000","00000000 + 00000000"], correct:0, explain:"11111111 (255) + 1 = 256, which needs a 9th bit that an 8-bit register cannot store." }
    ] },

  { id:"1.1.5", code:"1.1.5", title:"Logical binary shifts",
    concept:
      "<p>A <b>logical shift</b> moves every bit in a register to the left or to the right.</p>" +
      "<ul><li>Bits that are shifted off the end of the register are <b>lost</b>.</li><li><b>Zeros</b> are shifted in at the opposite end.</li><li>You can shift more than one place (a multiple shift).</li></ul>" +
      "<p>The effect on the value of a positive binary integer:</p>" +
      "<ul><li><b>Left shift</b> by 1 place: the number is <b>multiplied by 2</b> (by 4 for 2 places, by 8 for 3 places ...).</li><li><b>Right shift</b> by 1 place: the number is <b>divided by 2</b> (by 4 for 2 places ...).</li></ul>" +
      "<p>If a 1 is shifted off the left end (the most significant bit), the answer is wrong, because that data is lost.</p>",
    example:
      "<p><code>00001101</code> (13) shifted <b>left 2 places</b>:</p>" +
      "<p>Move every bit 2 places left and add two 0s on the right: <code>00110100</code> = 52, and 13 &times; 4 = 52. &#10003;</p>" +
      "<p><code>00110100</code> (52) shifted <b>right 2 places</b>: <code>00001101</code> = 13, and 52 &divide; 4 = 13. &#10003;</p>" +
      "<p><b>Data lost:</b> <code>10110000</code> shifted left 1 place becomes <code>01100000</code>. The left-most 1 fell off, so the value is not doubled.</p>",
    checks:[
      { q:"The 8-bit binary number 00000011 (denary 3) is shifted 2 places to the left. What is the result?", options:["00001100 and denary 12","00000110 and denary 6","00110000 and denary 48","00001100 and denary 6"], correct:0, explain:"Shifting left 2 places multiplies by 4 (3 x 4 = 12). The bits become 00001100." },
      { q:"The 8-bit binary number 01100000 is shifted 1 place to the left. What happens to its value?", options:["The value doubles exactly, because no bits are lost","The left-most 1 is shifted off the end, so the result is not double the original value","The value is unaffected, because shifting does not change a binary number's value","A new 1 is shifted in on the left to replace the lost bit"], correct:1, explain:"The left-most bit is 1, so shifting left loses it off the end, meaning the value is not simply doubled." },
      { q:"Shifting an 8-bit binary number 3 places to the right has what effect on its denary value?", options:["It divides the value by 3","It multiplies the value by 8","It divides the value by 8","It divides the value by 6"], correct:2, explain:"Each right shift divides the value by 2, so a shift of 3 places divides the value by 2 x 2 x 2 = 8." },
      { q:"What happens to the bits shifted off the end of a register during a logical shift?", options:["They are stored in a separate carry register for later use","They reappear at the opposite end of the register","They are lost","They are automatically converted to hexadecimal"], correct:2, explain:"A logical shift permanently loses any bits shifted off the end of the register; zeros are shifted in at the opposite end." }
    ] },

  { id:"1.1.6", code:"1.1.6", title:"Two's complement",
    concept:
      "<p><b>Two's complement</b> lets us store <b>negative</b> numbers in binary. In an 8-bit two's complement number the left-most bit is a <b>negative</b> column worth <b>&minus;128</b>:</p>" +
      "<table class='ln-table'><tr><td>&minus;128</td><td>64</td><td>32</td><td>16</td><td>8</td><td>4</td><td>2</td><td>1</td></tr></table>" +
      "<p>This gives a range of <b>&minus;128 to +127</b>. Positive numbers look the same as normal binary (they start with 0).</p>" +
      "<p><b>To write a negative number:</b> 1) write the positive number in binary, 2) invert every bit (0 becomes 1, 1 becomes 0), 3) add 1.</p>" +
      "<p><b>To read a two's complement number:</b> add up the column values, using &minus;128 for the left-most column.</p>",
    example:
      "<p><b>Write &minus;42:</b></p>" +
      "<p>42 = <code>00101010</code>. Invert: <code>11010101</code>. Add 1: <code>11010110</code>.</p>" +
      "<p><b>Read <code>11100101</code>:</b> &minus;128 + 64 + 32 + 4 + 1 = <b>&minus;27</b>.</p>",
    checks:[
      { q:"What is the denary number -12 as an 8-bit two's complement binary integer?", options:["11110100","11110011","11110101","00001100"], correct:0, explain:"12 = 00001100. Invert to 11110011, then add 1: 11110100." },
      { q:"What is the denary value of the 8-bit two's complement number 11111000?", options:["-8","8","-7","248"], correct:0, explain:"The left-most bit is worth -128: -128 + 64 + 32 + 16 + 8 = -8." },
      { q:"In an 8-bit two's complement system, what is the value of the left-most bit's column heading?", options:["128","-128","-256","-1"], correct:1, explain:"The left-most column in an 8-bit two's complement number is worth -128, allowing negative values to be represented." },
      { q:"What is the range of values that can be represented by an 8-bit two's complement binary number?", options:["-127 to +127","-128 to +128","-128 to +127","0 to 255"], correct:2, explain:"With a -128 column available, an 8-bit two's complement number can represent every value from -128 to +127." }
    ] },

  // ===================== 1.2 Text, sound and images =====================
  { id:"1.2.1", code:"1.2.1", title:"Representing text: ASCII and Unicode",
    concept:
      "<p>A computer stores text by giving every character (letter, digit, symbol) its own <b>binary code</b>. The list of characters and their codes is called a <b>character set</b>.</p>" +
      "<ul><li><b>ASCII</b> (American Standard Code for Information Interchange) uses 7 bits per character, so it has 128 different characters: English letters, digits and common symbols.</li>" +
      "<li><b>Unicode</b> uses more bits per character (for example 16 or 32), so it can store a <b>far greater range of characters</b>: many different languages, symbols and <b>emojis</b>.</li></ul>" +
      "<p>The trade-off: Unicode needs <b>more bits per character</b>, so text takes more storage.</p>",
    example:
      "<p>In ASCII the letter <b>A</b> has the code 65, <b>B</b> is 66, <b>C</b> is 67 and so on. The lower-case <b>a</b> is 97.</p>" +
      "<p>65 in 7-bit binary is <code>1000001</code>.</p>" +
      "<p>An emoji or a Chinese character cannot be stored in ASCII, because there are only 128 codes. Unicode has enough codes for them.</p>",
    checks:[
      { q:"In ASCII the lower-case letter a has the code 97. What is the ASCII code of the lower-case letter b?", options:["98","99","66","100"], correct:0, explain:"ASCII codes run in sequence through the alphabet, so b is one more than a: 97 + 1 = 98." },
      { q:"Which of these is a correct description of the ASCII character set?", options:["It uses 16 bits per character, giving over 65 000 possible characters","It uses 7 bits per character, giving 128 possible characters","It can represent every character from every language in the world","It stores each character as a decimal value rather than a binary code"], correct:1, explain:"ASCII uses 7 bits per character, which allows for 2^7 = 128 different characters." },
      { q:"A website needs to display text in several languages, including emoji symbols. Which character set should be used, and why?", options:["ASCII, because it uses fewer bits and is therefore sufficient","Unicode, because it uses fewer bits per character than ASCII","ASCII, because every emoji already has an ASCII code","Unicode, because it supports a far wider range of characters than ASCII"], correct:3, explain:"Unicode uses more bits per character than ASCII, which lets it represent many more characters, including other languages and emojis." },
      { q:"What is the main disadvantage of using Unicode instead of ASCII to store text?", options:["Unicode cannot represent standard English letters and digits","Unicode cannot be processed by a computer's logic gates","Unicode needs more bits per character, so text files are larger","Unicode cannot be converted into binary"], correct:2, explain:"Unicode's much larger character set requires more bits per character, so a Unicode file takes up more storage than the same text in ASCII." }
    ] },

  { id:"1.2.2", code:"1.2.2", title:"Representing sound",
    concept:
      "<p>Sound is a continuous wave. To store it, the computer <b>samples</b> the wave: it measures the height of the wave at regular intervals and stores each measurement as a binary number.</p>" +
      "<ul><li><b>Sample rate</b> = the number of samples taken in <b>one second</b> (measured in hertz, Hz).</li><li><b>Sample resolution</b> = the number of <b>bits per sample</b>.</li></ul>" +
      "<p>If the sample rate and the sample resolution <b>increase</b>, the recording is a more <b>accurate</b> copy of the original sound, but the <b>file size also increases</b>.</p>",
    example:
      "<p>A CD recording uses a sample rate of 44 100 Hz (44 100 samples every second) and a sample resolution of 16 bits.</p>" +
      "<p>A phone call uses a much lower sample rate. The sound is less accurate, but the file is much smaller.</p>" +
      "<p>Doubling the sample rate means twice as many samples every second, so the file is twice as large.</p>",
    checks:[
      { q:"A voice recording app lets a user choose a sample rate of either 8000 Hz or 16000 Hz. What is the effect of choosing 16000 Hz instead of 8000 Hz?", options:["Fewer samples are taken each second, giving a smaller, more accurate file","More samples are taken each second, giving a more accurate recording but a larger file","The recording becomes louder but the file size stays the same","The sample resolution automatically decreases to compensate"], correct:1, explain:"A higher sample rate means more samples are taken every second, which improves accuracy but increases the file size." },
      { q:"What is meant by the sample resolution of a sound recording?", options:["The number of samples taken every second","The total length of the recording in seconds","The number of bits used to store each sample","The number of channels used (mono or stereo)"], correct:2, explain:"Sample resolution is the number of bits used for each sample; the number of samples per second is the sample rate." },
      { q:"A sound is sampled 20 000 times per second. What is its sample rate?", options:["20 000 bits","20 Hz","20 000 bytes","20 000 Hz"], correct:3, explain:"The sample rate is measured in hertz (Hz), the number of samples taken in one second." },
      { q:"Why does increasing the sample resolution from 8 bits to 16 bits improve the quality of a recording?", options:["More samples are taken every second","The recording is automatically compressed","The sample rate is doubled at the same time","Each sample can store a more precise measurement of the sound wave's height"], correct:3, explain:"A higher sample resolution means more bits are available to measure the height of the wave at each sample, giving a more accurate recording." }
    ] },

  { id:"1.2.3", code:"1.2.3", title:"Representing images",
    concept:
      "<p>An image is a grid of tiny squares called <b>pixels</b>. Each pixel's colour is stored as a binary number.</p>" +
      "<ul><li><b>Resolution</b> = the number of pixels in the image (for example 800 &times; 600).</li><li><b>Colour depth</b> = the number of <b>bits used for each pixel</b>. With a colour depth of <i>n</i> bits an image can use 2<sup><i>n</i></sup> different colours.</li></ul>" +
      "<p>If the resolution and the colour depth <b>increase</b>, the <b>quality</b> of the image gets better but the <b>file size</b> also increases.</p>",
    example:
      "<table class='ln-table'><tr><th>Colour depth</th><th>Number of colours</th></tr><tr><td>1 bit</td><td>2 (for example black and white)</td></tr><tr><td>2 bits</td><td>4</td></tr><tr><td>8 bits</td><td>256</td></tr><tr><td>24 bits</td><td>16 777 216</td></tr></table>" +
      "<p>A picture with more pixels shows finer detail. A picture with a higher colour depth shows smoother shades of colour. Both need more bits to store.</p>",
    checks:[
      { q:"An image has a colour depth of 2 bits. How many different colours can each pixel show?", options:["2","4","8","16"], correct:1, explain:"With 2 bits there are 2 x 2 = 4 different patterns, so 4 colours." },
      { q:"An image's resolution is increased from 400 x 300 to 800 x 600, with colour depth unchanged. What is the effect?", options:["The image shows finer detail but the file size decreases","The image becomes blurrier but the file size increases","The image shows finer detail but the file size increases","Neither the detail nor the file size changes"], correct:2, explain:"More pixels give finer detail, and more pixels means more bits are needed to store the image, so the file size increases." },
      { q:"What is meant by the resolution of a bitmap image?", options:["The number of bits used to store each pixel's colour","The number of pixels that make up the image","The number of different colours the image can display","The physical size of the image when printed"], correct:1, explain:"Resolution is the number of pixels in the image. The number of bits per pixel is the colour depth." },
      { q:"A designer reduces an image's colour depth from 24 bits to 8 bits per pixel. What is the most likely effect?", options:["The file size increases but fewer colours can be shown","The file size decreases but more colours can be shown","The file size decreases but fewer colours can be shown","The resolution of the image automatically increases"], correct:2, explain:"Fewer bits per pixel means fewer colours are possible, and less data is needed to store each pixel, so the file size decreases." }
    ] },

  // ===================== 1.3 Data storage and compression =====================
  { id:"1.3.1", code:"1.3.1", title:"Measuring data storage",
    concept:
      "<p>The smallest unit of data is the <b>bit</b> (a single 0 or 1). Bigger units are built from it. In computing each unit is <b>1024</b> times the one before it (not 1000).</p>" +
      "<table class='ln-table'><tr><th>Unit</th><th>How much</th></tr>" +
      "<tr><td>bit</td><td>a single 0 or 1</td></tr><tr><td>nibble</td><td>4 bits</td></tr><tr><td>byte</td><td>8 bits</td></tr>" +
      "<tr><td>kibibyte (KiB)</td><td>1024 bytes</td></tr><tr><td>mebibyte (MiB)</td><td>1024 KiB</td></tr><tr><td>gibibyte (GiB)</td><td>1024 MiB</td></tr>" +
      "<tr><td>tebibyte (TiB)</td><td>1024 GiB</td></tr><tr><td>pebibyte (PiB)</td><td>1024 TiB</td></tr><tr><td>exbibyte (EiB)</td><td>1024 PiB</td></tr></table>",
    example:
      "<p>How many KiB are in 3 MiB? 3 &times; 1024 = <b>3072 KiB</b>.</p>" +
      "<p>How many bytes are in 2 KiB? 2 &times; 1024 = <b>2048 bytes</b>.</p>" +
      "<p>How many bits are in 5 bytes? 5 &times; 8 = <b>40 bits</b>.</p>" +
      "<p>To go <b>up</b> a unit, divide by 1024 (or by 8 from bits to bytes). To go <b>down</b>, multiply.</p>",
    checks:[
      { q:"How many bytes are there in one kibibyte (KiB)?", options:["1000","1024","512","8"], correct:1, explain:"In computing, each unit is 1024 times the one below it, so 1 KiB = 1024 bytes." },
      { q:"How many bits are there in 3 bytes?", options:["16","24","32","3"], correct:1, explain:"A byte is 8 bits, so 3 bytes is 3 x 8 = 24 bits." },
      { q:"How many kibibytes (KiB) are there in 2 mebibytes (MiB)?", options:["2000","1024","4096","2048"], correct:3, explain:"1 MiB = 1024 KiB, so 2 MiB = 2 x 1024 = 2048 KiB." },
      { q:"Which unit is exactly 4 bits?", options:["A byte","A nibble","A kibibyte","A bit"], correct:1, explain:"A nibble is 4 bits; a byte, made of two nibbles, is 8 bits." }
    ] },

  { id:"1.3.2", code:"1.3.2", title:"Calculating file sizes",
    concept:
      "<p>Use these formulas, then convert to the unit the question asks for:</p>" +
      "<ul><li><b>Image</b> file size (bits) = number of pixels &times; colour depth <br>(pixels = width &times; height)</li><li><b>Sound</b> file size (bits) = sample rate &times; sample resolution &times; length in seconds</li></ul>" +
      "<p>Then convert: <b>bits &divide; 8 = bytes</b>, <b>bytes &divide; 1024 = KiB</b>, KiB &divide; 1024 = MiB. Always use 1024, not 1000, and give the answer in the unit asked for. Show every step: method marks are awarded.</p>",
    example:
      "<p><b>Image:</b> 64 &times; 64 pixels, colour depth 8 bits.</p>" +
      "<p>64 &times; 64 = 4096 pixels. 4096 &times; 8 = 32 768 bits. &divide; 8 = 4096 bytes. &divide; 1024 = <b>4 KiB</b>.</p>" +
      "<p><b>Sound:</b> sample rate 8000 Hz, resolution 16 bits, length 4 seconds.</p>" +
      "<p>8000 &times; 16 &times; 4 = 512 000 bits. &divide; 8 = 64 000 bytes. &divide; 1024 = <b>62.5 KiB</b>.</p>",
    checks:[
      { q:"An image is 50 pixels wide and 40 pixels high, with a colour depth of 8 bits. What is its file size in bytes?", options:["2000 bytes","16 000 bytes","250 bytes","2048 bytes"], correct:0, explain:"50 x 40 = 2000 pixels. 2000 x 8 = 16 000 bits. / 8 = 2000 bytes." },
      { q:"A sound file has a sample rate of 2000 Hz, a sample resolution of 8 bits, and is 4 seconds long. What is its file size in bytes?", options:["64 000 bytes","1000 bytes","16 000 bytes","8000 bytes"], correct:3, explain:"2000 x 8 x 4 = 64 000 bits. / 8 = 8000 bytes." },
      { q:"Which formula correctly calculates the file size, in bits, of a bitmap image?", options:["width x height x sample rate","number of pixels x colour depth","colour depth / number of pixels","resolution x compression ratio"], correct:1, explain:"Each pixel needs colour depth bits, so the total file size in bits is the number of pixels multiplied by the colour depth." },
      { q:"A 10 second sound recording has a sample rate of 16 000 Hz and a sample resolution of 16 bits. What is its file size in KiB?", options:["320 KiB","160 KiB","625 KiB","312.5 KiB"], correct:3, explain:"16 000 x 16 x 10 = 2 560 000 bits. / 8 = 320 000 bytes. / 1024 = 312.5 KiB." }
    ] },

  { id:"1.3.3", code:"1.3.3", title:"Why data is compressed",
    concept:
      "<p><b>Data compression</b> reduces the size of a file. Files are compressed because smaller files:</p>" +
      "<ul><li>need <b>less storage space</b> on the device or server,</li><li>need <b>less bandwidth</b> to send,</li><li>take a <b>shorter time to transmit</b> (upload, download or stream).</li></ul>",
    example:
      "<p>A 12 MiB photo is compressed to 3 MiB before it is emailed. The email uses less bandwidth, arrives sooner and the recipient's mailbox uses less storage.</p>" +
      "<p>Streaming services compress video so that it can be sent quickly enough to play without long pauses.</p>",
    checks:[
      { q:"A company reduces the size of its video files before storing them on a server. Which of these is a direct benefit?", options:["The videos automatically become higher resolution","Less storage space is needed on the server","The videos can no longer be edited","The videos are automatically protected from hackers"], correct:1, explain:"Compressed files are smaller, so they need less storage space on the server." },
      { q:"Why might a streaming service compress an audio file before sending it to a listener's phone?", options:["It becomes impossible for anyone to copy the file","The sample rate of the audio automatically increases","It needs less bandwidth and so can be transmitted more quickly","Compression removes the need for any error checking"], correct:2, explain:"A smaller, compressed file needs less bandwidth and takes less time to transmit." },
      { q:"What is compression?", options:["A process that encrypts a file so it cannot be read","A process that converts a file into binary","A process that reduces the size of a file","A process that validates the data in a file"], correct:2, explain:"Compression is the process of reducing the size of a file." },
      { q:"A user has limited storage on their phone. How does compressing their photos help?", options:["The compressed photos automatically back up to the cloud","The compressed photos display in a higher resolution","The compressed photos become immune to data loss","The compressed photos take up less storage space"], correct:3, explain:"Compressing a file reduces its size, so it needs less storage space on the device." }
    ] },

  { id:"1.3.4", code:"1.3.4", title:"Lossy and lossless compression",
    concept:
      "<p>There are two ways to compress a file:</p>" +
      "<ul><li><b>Lossy</b> compression reduces the file size by <b>permanently removing data</b>, for example by reducing the resolution or colour depth of an image, or the sample rate or sample resolution of a sound. The removed data cannot be restored.</li>" +
      "<li><b>Lossless</b> compression reduces the file size <b>without permanent loss of data</b>. The original can be rebuilt exactly. An example is <b>run length encoding (RLE)</b>.</li></ul>" +
      "<p><b>RLE</b> replaces a run of identical items with a <b>count and the item</b>.</p>",
    example:
      "<p>RLE of the text <code>AAAABBBCC</code>:</p>" +
      "<p>4 As, 3 Bs, 2 Cs &rarr; <code>4A3B2C</code>. The 9 characters become 6, and the original can be rebuilt exactly.</p>" +
      "<p>RLE works well for an image with large blocks of the same colour. It does not help much when neighbouring items are all different.</p>",
    checks:[
      { q:"What is the run length encoding (RLE) of the data XXXXXYYZZZZ?", options:["5X2Y4Z","5X2YZ4","X5Y2Z4","4X2Y5Z"], correct:0, explain:"There are 5 Xs, 2 Ys and 4 Zs, so it is written as a count then the item for each run in turn: 5X2Y4Z." },
      { q:"Which type of compression permanently removes some data so the file cannot be restored exactly?", options:["Lossless","Lossy","Run length encoding","Checksum"], correct:1, explain:"Lossy compression permanently removes data to reduce file size; lossless methods keep all the data and can rebuild the original exactly." },
      { q:"Why is run length encoding described as lossless?", options:["It never increases the size of any file","It removes repeated data permanently","It only works on image files","The original data can be rebuilt exactly from the compressed version"], correct:3, explain:"Lossless compression methods, including RLE, allow the original file to be rebuilt exactly, with no data permanently lost." },
      { q:"A photo editor reduces a photo's colour depth to shrink its file size, and the original colours cannot be recovered. What type of compression is this?", options:["Lossless","Run length encoding","Validation","Lossy"], correct:3, explain:"Permanently removing data, such as reducing colour depth so the original cannot be restored, is lossy compression." }
    ] }

  ];

  root.ILEARN_LESSONS = LESSONS;
})(typeof window !== "undefined" ? window : this);

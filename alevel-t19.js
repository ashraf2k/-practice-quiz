/* iLearn A Level topic 19: Computational thinking and problem-solving (Cambridge 9618, section 19)
   Textbook: Hodder "Cambridge International AS & A Level Computer Science", chapter 19 (pages 450-497).
   Past-paper style: 9618/31 Q10 (insertion sort on two arrays, O(n^2)), 9618/33 Q10 (binary search function, O(log n)),
   9618/41-43 (queue, linked list in arrays, binary tree in arrays, insertion sort).
   All traces and tables on this page are produced by running the algorithms in code. */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx, fill = root.ILQ.fill;
  function tbl(heads, rows){
    return "<table class='ln-table'><tr>" + heads.map(function(h){ return "<th>" + h + "</th>"; }).join("") + "</tr>" +
      rows.map(function(r){ return "<tr>" + r.map(function(c){ return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
  }
  function pre(s){ return "<pre class='ln-pre'>" + s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</pre>"; }
  function pesc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  // Pseudocode with addressable lines: lines is an array of [text, key-or-null]. A visualizer can then
  // highlight the exact line(s) that just ran by toggling .hi on [data-k="key"] inside #id.
  function pcode(id, lines){
    return "<pre class='vpre' id='" + id + "'>" + lines.map(function(ln){
      var text = pesc(ln[0]);
      return ln[1] ? "<span class='pcl' data-k='" + ln[1] + "'>" + text + "</span>" : text;
    }).join("\n") + "</pre>";
  }
  function steps(list){ return "<ol>" + list.map(function(s){ return "<li>" + s + "</li>"; }).join("") + "</ol>"; }
  var LEFT = "←";

  /* ---------- helpers that run the algorithms ---------- */
  var SORTED = [16, 19, 21, 27, 36, 42, 55, 67, 76, 89];
  function binarySearch(a, item){
    var lo = 0, hi = a.length - 1, rows = [], found = -1;
    while(lo <= hi){
      var mid = Math.floor((lo + hi) / 2);
      rows.push([lo, hi, mid, a[mid]]);
      if(a[mid] === item){ found = mid; break; }
      else if(a[mid] < item) lo = mid + 1; else hi = mid - 1;
    }
    return { rows: rows, found: found, comps: rows.length };
  }
  function linearComps(a, item){ for(var i = 0; i < a.length; i++){ if(a[i] === item) return i + 1; } return a.length; }
  var BS19 = binarySearch(SORTED, 19), BS77 = binarySearch(SORTED, 77);

  var DATA = [27, 19, 36, 42, 16, 89, 21, 17, 55];
  function bubble(list){
    var a = list.slice(), passes = [], top = a.length - 1, swapped = true, swaps = 0;
    while(swapped && top > 0){
      swapped = false;
      for(var i = 0; i < top; i++){ if(a[i] > a[i + 1]){ var t = a[i]; a[i] = a[i + 1]; a[i + 1] = t; swapped = true; swaps++; } }
      passes.push(a.slice()); top--;
    }
    return { passes: passes, swaps: swaps, result: a };
  }
  function insertion(list){
    var a = list.slice(), rows = [], moves = 0;
    for(var i = 1; i < a.length; i++){
      var key = a[i], j = i - 1;
      while(j >= 0 && a[j] > key){ a[j + 1] = a[j]; j--; moves++; }
      a[j + 1] = key;
      rows.push([i, key, a.slice()]);
    }
    return { rows: rows, moves: moves, result: a };
  }
  var BUB = bubble(DATA), INS = insertion(DATA);

  /* circular queue of size 5 */
  function makeQueue(n){ return { q: new Array(n).fill("-"), front: 0, rear: -1, len: 0, n: n }; }
  function enq(Q, x){ if(Q.len === Q.n) return false; Q.rear = (Q.rear + 1) % Q.n; Q.q[Q.rear] = x; Q.len++; return true; }
  function deq(Q){ if(Q.len === 0) return null; var x = Q.q[Q.front]; Q.q[Q.front] = "-"; Q.front = (Q.front + 1) % Q.n; Q.len--; return x; }
  function qrow(label, Q){ return [label, Q.q.join(" | "), Q.front, Q.rear, Q.len]; }
  var Q = makeQueue(5), QROWS = [];
  [["Start", null]].forEach(function(){ QROWS.push(qrow("Empty queue", Q)); });
  enq(Q, 7); QROWS.push(qrow("Enqueue 7", Q)); enq(Q, 32); QROWS.push(qrow("Enqueue 32", Q)); enq(Q, 5); QROWS.push(qrow("Enqueue 5", Q));
  deq(Q); QROWS.push(qrow("Dequeue (gives 7)", Q)); enq(Q, 9); QROWS.push(qrow("Enqueue 9", Q)); enq(Q, 12); QROWS.push(qrow("Enqueue 12", Q)); enq(Q, 4); QROWS.push(qrow("Enqueue 4 (wraps round)", Q));

  /* linked list in arrays (as in the textbook) */
  function makeLL(n){ var p = []; for(var i = 0; i < n; i++) p.push(i + 1); p[n - 1] = -1; return { d: new Array(n).fill(""), p: p, start: -1, heap: 0 }; }
  function llAdd(L, x){ if(L.heap === -1) return false; var t = L.start; L.start = L.heap; L.heap = L.p[L.heap]; L.d[L.start] = x; L.p[L.start] = t; return true; }
  function llFind(L, x){ var i = L.start; while(i !== -1){ if(L.d[i] === x) return i; i = L.p[i]; } return -1; }
  function llDelete(L, x){
    if(L.start === -1) return false;
    var idx = L.start, old = -1;
    while(idx !== -1 && L.d[idx] !== x){ old = idx; idx = L.p[idx]; }
    if(idx === -1) return false;
    var nxt = L.p[idx];
    if(old === -1) L.start = nxt; else L.p[old] = nxt;
    L.d[idx] = ""; L.p[idx] = L.heap; L.heap = idx; return true;
  }
  function llTable(L){
    return tbl(["Index", "Data", "Pointer"], L.d.map(function(d, i){ return [i, d === "" ? "&nbsp;" : d, L.p[i]]; })) + "<p>startPointer = <b>" + L.start + "</b>, heapStartPointer = <b>" + L.heap + "</b></p>";
  }
  function llOrder(L){ var out = [], i = L.start; while(i !== -1){ out.push(L.d[i]); i = L.p[i]; } return out; }
  function llChainIdx(L){ var out = [], i = L.start; while(i !== -1){ out.push(i); i = L.p[i]; } return out; }
  // Classic "node and pointer" box diagram for the worked example: a rectangle per node, split into a
  // data cell and a pointer cell, joined by arrows in list order (not raw array order), ending in NULL.
  function llBoxes(L, hlIdx){
    var order = llChainIdx(L), n = order.length, bw = 72, bh = 42, gap = 50, x0 = 16, y0 = 34, H = 96, h = "";
    if(!n) return "<div class='ln-pre' style='text-align:center'>StartPointer = <b>&minus;1</b> (the list is empty)</div>";
    var step = bw + gap, W = Math.max(600, x0 + (n - 1) * step + bw + 92);
    h += '<text class="sm b" x="' + x0 + '" y="14">Start</text>';
    h += '<line class="wr" x1="' + (x0 + 14) + '" y1="18" x2="' + (x0 + 14) + '" y2="' + (y0 - 2) + '"/>';
    h += '<polygon points="' + (x0 + 8) + ',' + (y0 - 2) + ' ' + (x0 + 20) + ',' + (y0 - 2) + ' ' + (x0 + 14) + ',' + (y0 + 7) + '" fill="var(--muted)"/>';
    order.forEach(function(idx, i){
      var x = x0 + i * step, divX = x + 46, dotX = x + 59, midY = y0 + bh / 2, endX = (i < n - 1) ? (x + step) : (x + bw + 36);
      h += '<rect class="' + (hlIdx === idx ? "ac" : "bx") + '" x="' + x + '" y="' + y0 + '" width="' + bw + '" height="' + bh + '"/>';
      h += '<line class="wr" x1="' + divX + '" y1="' + y0 + '" x2="' + divX + '" y2="' + (y0 + bh) + '"/>';
      h += '<text class="mid b" x="' + (x + 23) + '" y="' + (midY + 5) + '">' + pesc(L.d[idx]) + '</text>';
      h += '<circle class="bx" cx="' + dotX + '" cy="' + midY + '" r="4"/>';
      h += '<text class="sm mu mid" x="' + (x + bw / 2) + '" y="' + (y0 + bh + 15) + '">[' + idx + ']</text>';
      h += '<line class="wr" x1="' + dotX + '" y1="' + midY + '" x2="' + (endX - 10) + '" y2="' + midY + '"/>';
      h += '<polygon points="' + (endX - 10) + ',' + (midY - 5) + ' ' + endX + ',' + midY + ' ' + (endX - 10) + ',' + (midY + 5) + '" fill="var(--muted)"/>';
      if(i === n - 1) h += '<text class="sm mu" x="' + (endX + 6) + '" y="' + (midY + 4) + '">NULL</text>';
    });
    return "<div class='vsvg-wrap'><svg class='vsvg' viewBox='0 0 " + W + " " + H + "' role='img' xmlns='http://www.w3.org/2000/svg'>" + h + "</svg></div>";
  }
  var LL = makeLL(8);
  [27, 19, 36, 42, 16].forEach(function(x){ llAdd(LL, x); });
  var LL_BEFORE = llTable(LL), LL_BEFORE_BOX = llBoxes(LL), LL_ORDER1 = llOrder(LL).join(", ");
  llAdd(LL, 18); var LL_AFTERADD = llTable(LL), LL_AFTERADD_BOX = llBoxes(LL, LL.start), LL_ORDER2 = llOrder(LL).join(", ");
  llDelete(LL, 36); var LL_AFTERDEL = llTable(LL), LL_AFTERDEL_BOX = llBoxes(LL), LL_ORDER3 = llOrder(LL).join(", ");

  // Same box diagram, but overlays small numbered badges on each node a search pointer visits, in
  // the order it visits them, so a reader can trace LinkedListAdd/Find/LinkedListDelete alongside
  // their pseudocode. matchIdx (if given) is drawn in the "found" colour; leave it out/null to show
  // the pointer running off the end of the list without a match.
  function llBoxesTrace(L, visited, matchIdx){
    var order = llChainIdx(L), n = order.length, bw = 72, bh = 42, gap = 50, x0 = 16, y0 = 54, H = 118, h = "";
    var step = bw + gap, W = Math.max(600, x0 + (n - 1) * step + bw + 92);
    h += '<text class="sm b" x="' + x0 + '" y="14">Start</text>';
    h += '<line class="wr" x1="' + (x0 + 14) + '" y1="18" x2="' + (x0 + 14) + '" y2="' + (y0 - 2) + '"/>';
    h += '<polygon points="' + (x0 + 8) + ',' + (y0 - 2) + ' ' + (x0 + 20) + ',' + (y0 - 2) + ' ' + (x0 + 14) + ',' + (y0 + 7) + '" fill="var(--muted)"/>';
    var endX2, midY2;
    order.forEach(function(idx, i){
      var x = x0 + i * step, divX = x + 46, dotX = x + 59, midY = y0 + bh / 2, endX = (i < n - 1) ? (x + step) : (x + bw + 36);
      h += '<rect class="' + (matchIdx === idx ? "ac" : "bx") + '" x="' + x + '" y="' + y0 + '" width="' + bw + '" height="' + bh + '"/>';
      h += '<line class="wr" x1="' + divX + '" y1="' + y0 + '" x2="' + divX + '" y2="' + (y0 + bh) + '"/>';
      h += '<text class="mid b" x="' + (x + 23) + '" y="' + (midY + 5) + '">' + pesc(L.d[idx]) + '</text>';
      h += '<circle class="bx" cx="' + dotX + '" cy="' + midY + '" r="4"/>';
      h += '<text class="sm mu mid" x="' + (x + bw / 2) + '" y="' + (y0 + bh + 15) + '">[' + idx + ']</text>';
      h += '<line class="wr" x1="' + dotX + '" y1="' + midY + '" x2="' + (endX - 10) + '" y2="' + midY + '"/>';
      h += '<polygon points="' + (endX - 10) + ',' + (midY - 5) + ' ' + endX + ',' + midY + ' ' + (endX - 10) + ',' + (midY + 5) + '" fill="var(--muted)"/>';
      if(i === n - 1){ h += '<text class="sm mu" x="' + (endX + 6) + '" y="' + (midY + 4) + '">NULL</text>'; endX2 = endX; midY2 = midY; }
      var vi = visited.indexOf(idx);
      if(vi !== -1){
        var bx2 = x + bw / 2, by = y0 - 22, bcls = (matchIdx === idx) ? "ok" : "bx";
        h += '<circle class="' + bcls + '" cx="' + bx2 + '" cy="' + by + '" r="11"/>';
        h += '<text class="mid b" x="' + bx2 + '" y="' + (by + 4) + '">' + (vi + 1) + '</text>';
      }
    });
    if(matchIdx === null || matchIdx === undefined) h += '<text class="sm b" x="' + (endX2 + 6) + '" y="' + (midY2 - 10) + '" style="fill:var(--incorrect)">&times; not found</text>';
    return "<div class='vsvg-wrap'><svg class='vsvg' viewBox='0 0 " + W + " " + H + "' role='img' xmlns='http://www.w3.org/2000/svg'>" + h + "</svg></div>";
  }
  // A small, separate 3-node list used to trace the three procedures right next to their pseudocode
  // in the "idea" explanation (kept deliberately smaller than the worked-example list above).
  var CL = makeLL(5);
  llAdd(CL, 5); llAdd(CL, 9); // list is now: 9, 5
  var CL_BEFORE_BOX = llBoxes(CL);
  var CL_TEMP1 = CL.start, CL_HEAP1 = CL.heap; // values LinkedListAdd(7) will read as it starts
  llAdd(CL, 7); // list is now: 7, 9, 5
  var CL_AFTERADD_BOX = llBoxes(CL, CL.start), CL_NEWIDX = CL.start, CL_HEAP2 = CL.heap;
  var CL_FINDOK_PATH = [], p1 = CL.start; while(p1 !== -1 && CL.d[p1] !== 9){ CL_FINDOK_PATH.push(p1); p1 = CL.p[p1]; } CL_FINDOK_PATH.push(p1);
  var CL_FINDOK_BOX = llBoxesTrace(CL, CL_FINDOK_PATH, CL_FINDOK_PATH[CL_FINDOK_PATH.length - 1]);
  var CL_FINDNO_PATH = [], p2 = CL.start; while(p2 !== -1){ CL_FINDNO_PATH.push(p2); p2 = CL.p[p2]; }
  var CL_FINDNO_BOX = llBoxesTrace(CL, CL_FINDNO_PATH, null);
  var CL_DELIDX = llFind(CL, 9); // node Index will reach when deleting 9
  var CL_DELPATH = [], p3 = CL.start; while(p3 !== -1 && CL.d[p3] !== 9){ CL_DELPATH.push(p3); p3 = CL.p[p3]; } CL_DELPATH.push(p3);
  var CL_DEL_SEARCH_BOX = llBoxesTrace(CL, CL_DELPATH, CL_DELPATH[CL_DELPATH.length - 1]);
  llDelete(CL, 9); // list is now: 7, 5
  var CL_AFTERDEL_BOX = llBoxes(CL);
  // A second, even smaller pair showing the special case: deleting the first item (OldIndex stays
  // the null pointer, so StartPointer itself is changed, exactly as the "Note" below explains).
  var CL2 = makeLL(5); llAdd(CL2, 5); llAdd(CL2, 9); llAdd(CL2, 7); // list is now: 7, 9, 5
  var CL2_BEFORE_BOX = llBoxes(CL2);
  llDelete(CL2, 7);
  var CL2_AFTERDEL_BOX = llBoxes(CL2);

  /* binary tree in arrays */
  function makeTree(n){ return { item: new Array(n).fill(""), l: new Array(n).fill(-1), r: new Array(n).fill(-1), root: -1, next: 0 }; }
  function treeAdd(T, x){
    var me = T.next++; T.item[me] = x;
    if(T.root === -1){ T.root = me; return; }
    var cur = T.root;
    while(true){
      if(x < T.item[cur]){ if(T.l[cur] === -1){ T.l[cur] = me; return; } cur = T.l[cur]; }
      else { if(T.r[cur] === -1){ T.r[cur] = me; return; } cur = T.r[cur]; }
    }
  }
  function inorder(T, i, out){ if(i === -1) return out; inorder(T, T.l[i], out); out.push(T.item[i]); inorder(T, T.r[i], out); return out; }
  function preorder(T, i, out){ if(i === -1) return out; out.push(T.item[i]); preorder(T, T.l[i], out); preorder(T, T.r[i], out); return out; }
  function postorder(T, i, out){ if(i === -1) return out; postorder(T, T.l[i], out); postorder(T, T.r[i], out); out.push(T.item[i]); return out; }
  function treeFind(T, x){ var cur = T.root, cmp = []; while(cur !== -1){ cmp.push(T.item[cur]); if(T.item[cur] === x) return { at: cur, path: cmp }; cur = x < T.item[cur] ? T.l[cur] : T.r[cur]; } return { at: -1, path: cmp }; }
  var TR = makeTree(9);
  DATA.forEach(function(x){ treeAdd(TR, x); });
  var TREE_TABLE = tbl(["Index", "Item", "Left", "Right"], TR.item.map(function(x, i){ return [i, x, TR.l[i], TR.r[i]]; }));
  var IN = inorder(TR, TR.root, []), PRE = preorder(TR, TR.root, []), POST = postorder(TR, TR.root, []);
  var F55 = treeFind(TR, 55), F75 = treeFind(TR, 75);

  /* recursion */
  function fact(n){ return n === 0 ? 1 : n * fact(n - 1); }
  function fib(n){ return n <= 1 ? n : fib(n - 1) + fib(n - 2); }
  var FIBS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(fib);

  var LESSONS = [

  /* ===================== 19.1 Algorithms ===================== */
  { id:"19.1a", code:"19.1.1", title:"Linear search",
    concept:
      "<p>A <b>linear search</b> checks each item in turn, from the first to the last, until the item is found or the end of the list is reached. The list <b>does not need to be sorted</b>. With n items, the worst case is n comparisons, so the time grows in proportion to n: <b>O(n)</b>.</p>" +
      pre("DECLARE MyList : ARRAY[0:9] OF INTEGER\nDECLARE Index : INTEGER\nDECLARE Found : BOOLEAN\n\nFound " + LEFT + " FALSE\nIndex " + LEFT + " 0\nOUTPUT \"Enter the item to find\"\nINPUT Item\nWHILE Index <= 9 AND NOT Found DO\n    IF MyList[Index] = Item THEN\n        Found " + LEFT + " TRUE\n    ELSE\n        Index " + LEFT + " Index + 1\n    ENDIF\nENDWHILE\nIF Found THEN\n    OUTPUT \"Found at \", Index\nELSE\n    OUTPUT \"Not found\"\nENDIF"),
    example:
      "<p>The same in Python:</p>" +
      pre("my_list = [4, 2, 8, 17, 9, 3, 7, 12, 34, 21]\nitem = int(input(\"Enter the item to find: \"))\nfound = False\nindex = 0\nwhile index < len(my_list) and not found:\n    if my_list[index] == item:\n        found = True\n    else:\n        index = index + 1\nprint(\"Found at\", index if found else \"nowhere\")") +
      "<p>Searching for 9 takes " + linearComps([4, 2, 8, 17, 9, 3, 7, 12, 34, 21], 9) + " comparisons; searching for 21 takes " + linearComps([4, 2, 8, 17, 9, 3, 7, 12, 34, 21], 21) + " (the worst case); searching for 100 also takes 10 (not found).</p>",
    checks:[
      mc("A linear search is carried out on a list of 15 unsorted items. What is the maximum possible number of comparisons needed?", "15", ["1", "8", "14"], "If the item is last, or not present at all, every item must be checked."),
      mc("Which of these is true about the data a linear search can be used on?", "It can be used on a list in any order, sorted or not", ["It only works if the list is sorted ascending", "It only works if the list is sorted descending", "It only works if every item is unique"], "A linear search simply checks each item in turn regardless of order."),
      mc("What is the best-case time complexity of a linear search, if the item being searched for happens to be the very first item checked?", "O(1)", ["O(n)", "O(log n)", "O(n²)"], "Only a single comparison is needed in that particular case, even though the worst case remains O(n)."),
      fill("Complete the linear search loop over a list of 15 items (indices 0 to 14).", "Index " + LEFT + " 0\nWHILE Index <= 14 {1} NOT Found DO\n    IF StudentList[Index] {2} Target THEN\n        Found " + LEFT + " TRUE\n    ELSE\n        Index " + LEFT + " Index {3} 1\n    ENDIF\nENDWHILE", [["AND", ["OR", "NOT", "XOR"]], ["=", ["<>", "<", ">"]], ["+", ["-", "*", "DIV"]]], "Keep going while there are items left AND the item has not been found; compare for equality; move to the next index."),
      tx("Explain why a linear search may be preferred over a binary search for a small list that changes frequently. [2]", [["small","few items","short list"],["not sorted","unsorted","unordered","overhead of sorting","does not need sorting","kept sorted","re-sorting"]], 2, "For a small list, the time saved by a binary search is negligible, and a linear search does not require the list to be kept sorted, avoiding the overhead of re-sorting every time the list changes.")
    ] },

  { id:"19.1b", code:"19.1.1", title:"Binary search",
    concept:
      "<p>A <b>binary search</b> needs the data to be <b>sorted</b> (and in an array, so any item can be reached directly by its index). It compares with the <b>middle</b> item and throws away the half that cannot contain the item, repeating on the remaining half.</p>" +
      pre("FUNCTION BinarySearch(Target : INTEGER) RETURNS INTEGER\n    DECLARE Left, Right, Mid : INTEGER\n    Left " + LEFT + " 0\n    Right " + LEFT + " 9\n    WHILE Left <= Right\n        Mid " + LEFT + " (Left + Right) DIV 2\n        IF MyList[Mid] = Target THEN\n            RETURN Mid\n        ELSE\n            IF MyList[Mid] < Target THEN\n                Left " + LEFT + " Mid + 1\n            ELSE\n                Right " + LEFT + " Mid - 1\n            ENDIF\n        ENDIF\n    ENDWHILE\n    RETURN -1\nENDFUNCTION") +
      "<p>The number of comparisons grows <b>logarithmically</b>: doubling the number of items adds only one comparison. The worst case is <b>O(log n)</b>. For 1024 items the maximum is about 10 comparisons (a linear search could need 1024).</p>",
    example:
      "<p>Sorted data: " + SORTED.join(", ") + " (indexes 0 to 9). Search for <b>19</b>:</p>" +
      tbl(["Left", "Right", "Mid", "MyList[Mid]"], BS19.rows) +
      "<p>Found at index " + BS19.found + " after " + BS19.comps + " comparisons (a linear search needs " + linearComps(SORTED, 19) + ").</p>" +
      "<p>Search for <b>77</b>:</p>" + tbl(["Left", "Right", "Mid", "MyList[Mid]"], BS77.rows) +
      "<p>Not found after " + BS77.comps + " comparisons: Left becomes greater than Right, so the function returns -1.</p>" +
      "<p><b>Exam link (June 2026 Paper 3):</b> a function to search a sorted array of 1 000 000 part names, using Left, Right and Mid, returning the index or -1.</p>",
    checks:[
      mc("A dataset must satisfy which condition before a binary search can be applied to it?", "It must be sorted and stored so any item can be reached directly by its index", ["Every value in it must be unique", "It must contain only numeric values", "It must have an even number of items"], "Discarding half the data on each step relies on the data being in order and directly indexable."),
      mc("A sorted list of 13 items has values 3, 7, 12, 18, 24, 31, 39, 45, 52, 60, 68, 75, 84 (indices 0 to 12). How many comparisons does a binary search need to find 45?", "3", ["1", "4", "7"], "Mid indexes tested are 6 (value 39), 9 (value 60), then 7 (value 45): found on the third comparison."),
      mc("Using the same list, what index is the first Mid tested at, when Left = 0 and Right = 12?", "6", ["5", "12", "0"], "(0 + 12) DIV 2 = 6."),
      mc("A binary search on 500 items takes at most 9 comparisons. Approximately how many comparisons would it take for 1000 items?", "10", ["18", "20", "5"], "Because the time is O(log n), doubling the number of items adds only about one extra comparison."),
      tx("Explain why a binary search cannot be applied directly to a linked list, even if the data it holds is sorted. [2]", [["direct access","index","middle item","random access","any position","jump straight"],["linked list","sequential","follow pointers","cannot jump","pointer to pointer"]], 2, "A binary search needs to jump straight to the middle item using its index (direct access), but a linked list can only be accessed sequentially by following pointers from the start, so the middle item cannot be reached directly.")
    ] },

  { id:"19.1c", code:"19.1.2", title:"Bubble sort",
    concept:
      "<p>A <b>bubble sort</b> repeatedly passes through the list, comparing <b>adjacent items</b> and swapping them if they are in the wrong order. After each pass the largest unsorted item has 'bubbled' to the end, so each pass can stop one place earlier. The sort ends when a pass makes <b>no swaps</b>.</p>" +
      pre("DECLARE Swapped : BOOLEAN\nDECLARE Top, Index, Temp : INTEGER\nTop " + LEFT + " 8\nREPEAT\n    Swapped " + LEFT + " FALSE\n    FOR Index " + LEFT + " 0 TO Top - 1\n        IF MyList[Index] > MyList[Index + 1] THEN\n            Temp " + LEFT + " MyList[Index]\n            MyList[Index] " + LEFT + " MyList[Index + 1]\n            MyList[Index + 1] " + LEFT + " Temp\n            Swapped " + LEFT + " TRUE\n        ENDIF\n    NEXT Index\n    Top " + LEFT + " Top - 1\nUNTIL NOT Swapped OR Top = 0") +
      "<p><b>Note:</b> the Swapped flag is reset to FALSE <b>before</b> each pass, not inside the FOR loop. The time complexity is <b>O(n²)</b>, and it is slow for large lists.</p>",
    example:
      "<p>Data: " + DATA.join(", ") + ". The list after each pass:</p>" +
      tbl(["Pass", "List after the pass"], BUB.passes.map(function(p, i){ return [i + 1, p.join(", ")]; })) +
      "<p>Result: " + BUB.result.join(", ") + ", using " + BUB.swaps + " swaps in " + BUB.passes.length + " passes (the last pass made no swaps, which stopped the sort).</p>",
    checks:[
      mc("After one full pass of a bubble sort over an unsorted list, which item is guaranteed to be in its final, correct position?", "The largest unsorted item, now at the end of the unsorted section", ["The smallest item, now at the very start", "The item that was originally in the middle", "No item is guaranteed to be correctly placed yet"], "Each pass 'bubbles' the largest remaining item to the end."),
      mc("A bubble sort is applied to the list 5, 2, 9, 1, 6. What is the list after the first pass?", "2, 5, 1, 6, 9", ["5, 2, 9, 1, 6", "1, 2, 5, 6, 9", "2, 1, 5, 6, 9"], "Comparing adjacent pairs and swapping: (5,2)→swap, (5,9)→no swap, (9,1)→swap, (9,6)→swap, giving 2, 5, 1, 6, 9."),
      mc("How many passes does a bubble sort need to fully sort the list 5, 2, 9, 1, 6?", "4", ["3", "5", "2"], "The list becomes 2,5,1,6,9 then 2,1,5,6,9 then 1,2,5,6,9, and a fourth pass with no swaps confirms it is sorted."),
      mc("What is the total number of swaps needed to sort the list 5, 2, 9, 1, 6 using a bubble sort?", "5", ["3", "4", "6"], "Pass 1 makes 3 swaps, pass 2 makes 1 swap, pass 3 makes 1 swap, and pass 4 makes none."),
      tx("Explain why a bubble sort's best-case time complexity can be as low as O(n), even though its worst case is O(n²). [2]", [["already sorted","no swaps needed","sorted already"],["swapped flag","stop early","one pass","terminate"]], 2, "If the list is already sorted, the first pass makes no swaps, so the Swapped flag stays FALSE and the algorithm stops after a single pass through the list, giving O(n) rather than the O(n²) needed when many swaps are required.")
    ] },

  { id:"19.1d", code:"19.1.2", title:"Insertion sort",
    concept:
      "<p>An <b>insertion sort</b> takes each item in turn (from the second) and <b>inserts it into its correct place</b> in the already-sorted part at the start of the list, by shifting larger items one place to the right.</p>" +
      pre("DECLARE Count, Insert, Temp : INTEGER\nFOR Count " + LEFT + " 1 TO 8\n    Temp " + LEFT + " MyList[Count]\n    Insert " + LEFT + " Count - 1\n    WHILE Insert >= 0 AND MyList[Insert] > Temp\n        MyList[Insert + 1] " + LEFT + " MyList[Insert]\n        Insert " + LEFT + " Insert - 1\n    ENDWHILE\n    MyList[Insert + 1] " + LEFT + " Temp\nNEXT Count") +
      "<p>When sorting <b>two parallel arrays</b> (for example MemberID and Names), every move and the final insertion are done on <b>both</b> arrays, comparing only on the sort key. This was the exam question in June 2026 Paper 3 (array of 500 elements, sort on MemberID).</p>" +
      "<p><b>Performance:</b> the more items, the longer it takes; it is quicker if the list is already <b>partly sorted</b>. Worst case <b>O(n²)</b>.</p>",
    example:
      "<p>Data: " + DATA.join(", ") + ". After each outer loop (the item inserted, then the list):</p>" +
      tbl(["Count", "Item inserted", "List after insertion"], INS.rows) +
      "<p>Items shifted in total: " + INS.moves + ". The bubble sort used " + BUB.swaps + " swaps on the same data. The insertion sort moves items about the same distance directly into place.</p>",
    checks:[
      mc("An insertion sort processes the list 8, 3, 11, 2, 9. What is Temp set to when Count points to the third item (value 11, index 2)?", "11", ["3", "2", "8"], "Temp always holds the value of the item currently being inserted, here the item at the current Count position."),
      mc("Tracing the same list (8, 3, 11, 2, 9), what is the sorted part of the list after the items at Count = 1 and Count = 2 have both been inserted?", "3, 8, 11", ["8, 3, 11", "3, 11, 8", "2, 3, 8"], "Inserting 3 gives 3, 8; inserting 11 (already larger than 8) leaves 3, 8, 11 unchanged in order."),
      fill("Complete the inner loop of an insertion sort on ScoreList.", "WHILE Insert >= 0 {1} ScoreList[Insert] {2} Temp\n    ScoreList[Insert + 1] " + LEFT + " ScoreList[Insert]\n    Insert " + LEFT + " Insert {3} 1\nENDWHILE\nScoreList[Insert + 1] " + LEFT + " Temp", [["AND", ["OR", "NOT", "THEN"]], [">", ["<", "=", "<>"]], ["-", ["+", "*", "DIV"]]], "Shift larger items right while still inside the array and the item to the left is bigger than Temp."),
      mc("Sorting the full list 8, 3, 11, 2, 9 with an insertion sort, how many total item-shifts (moves) are made?", "5", ["3", "4", "7"], "Inserting 3 needs 1 shift, inserting 11 needs 0, inserting 2 needs 3, and inserting 9 needs 1, giving 5 in total."),
      tx("Explain why an insertion sort performs significantly fewer shifts when applied to a list that is already almost sorted. [2]", [["few items","smaller distance","little shifting","not far from its place","close to its correct position","few or no shifts"],["already","almost sorted","partly sorted","few out of place"]], 2, "In an almost-sorted list, each new item is usually already close to its correct position, so the inner WHILE loop exits after very few, or no, shifts, making the sort much faster than its O(n²) worst case.")
    ] },

  { id:"19.1e", code:"19.1.3", title:"Stacks",
    concept:
      "<p>A <b>stack</b> is a <b>last in, first out (LIFO)</b> abstract data type. Items are added (<b>push</b>) and removed (<b>pop</b>) at the same end, the <b>top</b>. A stack stored in an array uses a <b>top pointer</b> (index of the top item; -1 when empty) and checks for full/empty. Try the animation beside this pseudocode: each line that runs lights up as you Push or Pop.</p>" +
      pcode("stk-pcode", [
        ["CONSTANT StackSize = 10", null],
        ["DECLARE Stack : ARRAY[0:9] OF INTEGER", null],
        ["DECLARE TopPointer : INTEGER", null],
        ["TopPointer " + LEFT + " -1", null],
        ["", null],
        ["PROCEDURE Push(Item : INTEGER)", null],
        ["    IF TopPointer = StackSize - 1 THEN", "push-check"],
        ["        OUTPUT \"Stack is full\"", "push-full"],
        ["    ELSE", null],
        ["        TopPointer " + LEFT + " TopPointer + 1", "push-inc"],
        ["        Stack[TopPointer] " + LEFT + " Item", "push-store"],
        ["    ENDIF", null],
        ["ENDPROCEDURE", null],
        ["", null],
        ["FUNCTION Pop() RETURNS INTEGER", null],
        ["    IF TopPointer = -1 THEN", "pop-check"],
        ["        OUTPUT \"Stack is empty\"", "pop-empty"],
        ["        RETURN -1", null],
        ["    ELSE", null],
        ["        Item " + LEFT + " Stack[TopPointer]", "pop-read"],
        ["        TopPointer " + LEFT + " TopPointer - 1", "pop-dec"],
        ["        RETURN Item", "pop-return"],
        ["    ENDIF", null],
        ["ENDFUNCTION", null]
      ]),
    example:
      "<p>Python version of the same ADT:</p>" +
      pre("stack = [None] * 10\ntop = -1\n\ndef push(item):\n    global top\n    if top == len(stack) - 1:\n        print(\"Stack is full\")\n    else:\n        top += 1\n        stack[top] = item\n\ndef pop():\n    global top\n    if top == -1:\n        print(\"Stack is empty\")\n        return None\n    item = stack[top]\n    top -= 1\n    return item") +
      "<p><b>Uses:</b> undo in an editor, evaluating RPN expressions, storing return addresses for subroutine calls and recursion, back button in a browser. Push 5, push 8, pop gives <b>8</b> (the last in is the first out).</p>",
    checks:[
      mc("Items are pushed onto a stack in the order 15, 8, 23. What is returned by the first pop?", "23", ["15", "8", "Nothing"], "LIFO: the item pushed most recently is removed first."),
      mc("A stack is implemented in an array of 20 locations (indices 0 to 19). After exactly 5 successful pushes and no pops, what is TopPointer?", "4", ["5", "19", "0"], "TopPointer gives the index of the top item, so after 5 pushes it is at index 4 (0, 1, 2, 3, 4)."),
      mc("Which of these is an appropriate use of a stack rather than a queue?", "Maintaining the undo history in a text editor", ["Printing documents in the order they were submitted", "Serving customers at a bank in the order they arrived", "Processing print jobs on a shared office printer"], "Undo must remove the most recent action first, which is LIFO behaviour."),
      mc("A stack's TopPointer is currently 2. What will TopPointer become immediately after one further successful Push?", "3", ["1", "2", "4"], "Push increments TopPointer by 1 before storing the new item."),
      tx("Explain why a stack-based approach is suitable for storing the return addresses of nested subroutine calls. [2]", [["last in first out","lifo","last called","most recently"],["first to return","completed first","innermost","finishes first","first to finish","next one needed"]], 2, "Subroutine calls are nested, so the most recently called subroutine must be the first to finish and return; a stack's last-in-first-out behaviour matches this exactly, since the most recent return address is always the next one needed.")
    ] },

  { id:"19.1f", code:"19.1.3", title:"Queues",
    concept:
      "<p>A <b>queue</b> is a <b>first in, first out (FIFO)</b> abstract data type. Items are added at the <b>rear</b> (<b>enqueue</b>) and removed from the <b>front</b> (<b>dequeue</b>). A <b>circular queue</b> held in an array uses a <b>front pointer</b>, a <b>rear pointer</b> and a <b>count</b>; when a pointer reaches the end of the array it <b>wraps round</b> to index 0, so freed space at the start is reused.</p>" +
      pre("CONSTANT QueueSize = 5\nDECLARE Queue : ARRAY[0:4] OF INTEGER\nDECLARE FrontPointer, RearPointer, Length : INTEGER\nFrontPointer " + LEFT + " 0\nRearPointer " + LEFT + " -1\nLength " + LEFT + " 0\n\nPROCEDURE Enqueue(Item : INTEGER)\n    IF Length = QueueSize THEN\n        OUTPUT \"Queue is full\"\n    ELSE\n        IF RearPointer = QueueSize - 1 THEN\n            RearPointer " + LEFT + " 0\n        ELSE\n            RearPointer " + LEFT + " RearPointer + 1\n        ENDIF\n        Queue[RearPointer] " + LEFT + " Item\n        Length " + LEFT + " Length + 1\n    ENDIF\nENDPROCEDURE\n\nFUNCTION Dequeue() RETURNS INTEGER\n    IF Length = 0 THEN\n        OUTPUT \"Queue is empty\"\n        RETURN -1\n    ELSE\n        Item " + LEFT + " Queue[FrontPointer]\n        IF FrontPointer = QueueSize - 1 THEN\n            FrontPointer " + LEFT + " 0\n        ELSE\n            FrontPointer " + LEFT + " FrontPointer + 1\n        ENDIF\n        Length " + LEFT + " Length - 1\n        RETURN Item\n    ENDIF\nENDFUNCTION"),
    example:
      "<p>Trace of a queue of 5 places (generated by running the algorithm):</p>" +
      tbl(["Operation", "Queue contents (index 0 to 4)", "Front", "Rear", "Length"], QROWS) +
      "<p>The last enqueue wraps round: the rear pointer goes from 4 back to 0, reusing the space freed by the dequeue. <b>Uses:</b> print queues, keyboard buffers, scheduling (ready queue).</p>",
    checks:[
      mc("Items 10, 20 and 30 are enqueued onto a queue, and then one item is dequeued. Which item is removed?", "10", ["30", "20", "All three"], "FIFO: the first item added is the first one removed."),
      mc("A circular queue has 4 locations (indices 0 to 3). After enqueuing 10, 20 and 30, dequeuing once, then enqueuing 40 and 50 in turn, what is the Rear pointer's final value?", "0", ["3", "4", "1"], "Rear moves 0,1,2 for the first three items, then 3 for 40, then wraps from 3 back to 0 for 50."),
      mc("In the queue trace above, why does enqueuing the final item (50) succeed even though the array has only 4 locations?", "The queue was not full; the space freed at the front by the earlier dequeue is reused by wrapping round", ["The array automatically expands to fit new items", "The oldest item in the queue is simply overwritten without being removed first", "Two items are now allowed to share the same location"], "A circular queue reuses freed space by wrapping the rear pointer back to index 0."),
      mc("What is the Length of the queue at the end of the trace above (after enqueuing 10, 20, 30, dequeuing once, then enqueuing 40 and 50)?", "4", ["3", "5", "2"], "Three items enqueued, one dequeued, then two more enqueued: 3 − 1 + 2 = 4, and the array holds 4 locations, so it is now full."),
      tx("Explain why a circular queue is more efficient than a simple queue in an array that never reuses space freed at the front. [2]", [["reuse","wrap","wraps round","freed space","reused"],["without shifting","avoids shifting","no need to move","not shift the items","shift"]], 2, "A circular queue wraps the front and rear pointers back round to index 0 when they reach the end of the array, reusing space freed by earlier dequeues without needing to shift any of the remaining items along.")
    ] },

  { id:"19.1g", code:"19.1.3", title:"Linked lists",
    concept:
      "<p>A <b>linked list</b> is a list where each item holds a <b>pointer</b> to the next item, so the items can be stored anywhere and a new one can be added without shifting the others. When it is implemented with two arrays:</p>" +
      "<ul><li><code>MyLinkedList[i]</code> holds the data and <code>MyLinkedListPointers[i]</code> holds the index of the next item (-1 = null pointer, end of list).</li><li><code>StartPointer</code> gives the first item (-1 when the list is empty).</li><li>The unused locations form a second linked list, the <b>heap</b>, starting at <code>HeapStartPointer</code>.</li></ul>" +
      pre("// Add an item at the start of the list\nPROCEDURE LinkedListAdd(ItemAdd : INTEGER)\n    IF HeapStartPointer = NullPointer THEN\n        OUTPUT \"Linked list full\"\n    ELSE\n        TempPointer " + LEFT + " StartPointer\n        StartPointer " + LEFT + " HeapStartPointer\n        HeapStartPointer " + LEFT + " MyLinkedListPointers[HeapStartPointer]\n        MyLinkedList[StartPointer] " + LEFT + " ItemAdd\n        MyLinkedListPointers[StartPointer] " + LEFT + " TempPointer\n    ENDIF\nENDPROCEDURE") +
      "<p><b>Trace of LinkedListAdd(7)</b>, starting from the list <b>9, 5</b> (StartPointer = " + CL_TEMP1 + ", HeapStartPointer = " + CL_HEAP1 + "):</p>" + CL_BEFORE_BOX +
      "<ol style='margin:0 0 12px 20px;padding:0'>" +
        "<li><code>TempPointer " + LEFT + " StartPointer</code> &rarr; TempPointer = <b>" + CL_TEMP1 + "</b> (remembers the old start).</li>" +
        "<li><code>StartPointer " + LEFT + " HeapStartPointer</code> &rarr; StartPointer = <b>" + CL_NEWIDX + "</b> (the new node takes the first free location).</li>" +
        "<li><code>HeapStartPointer " + LEFT + " MyLinkedListPointers[HeapStartPointer]</code> &rarr; HeapStartPointer = <b>" + CL_HEAP2 + "</b> (moves on to the next free location).</li>" +
        "<li><code>MyLinkedList[StartPointer] " + LEFT + " ItemAdd</code> &rarr; location " + CL_NEWIDX + " now holds <b>7</b>.</li>" +
        "<li><code>MyLinkedListPointers[StartPointer] " + LEFT + " TempPointer</code> &rarr; location " + CL_NEWIDX + "'s pointer is set to <b>" + CL_TEMP1 + "</b>, the old start, so the new node links to the rest of the list.</li>" +
      "</ol>" +
      "<p>After: list <b>7, 9, 5</b> (new node highlighted):</p>" + CL_AFTERADD_BOX +
      pre("FUNCTION Find(ItemSearch : INTEGER) RETURNS INTEGER\n    ItemPointer " + LEFT + " StartPointer\n    WHILE ItemPointer <> NullPointer AND MyLinkedList[ItemPointer] <> ItemSearch DO\n        ItemPointer " + LEFT + " MyLinkedListPointers[ItemPointer]\n    ENDWHILE\n    RETURN ItemPointer    // -1 if not found\nENDFUNCTION") +
      "<p><b>Trace of Find(9)</b> on the list <b>7, 9, 5</b>: ItemPointer starts at StartPointer and follows the pointers, shown as numbered steps. It stops as soon as it finds a match:</p>" + CL_FINDOK_BOX +
      "<p>Step 1: ItemPointer = " + CL_FINDOK_PATH[0] + " (data <b>7</b>) &ne; 9, so the loop continues. Step 2: ItemPointer = " + CL_FINDOK_PATH[1] + " (data <b>9</b>) = 9, so the loop stops and <b>" + CL_FINDOK_PATH[1] + "</b> is returned.</p>" +
      "<p><b>Trace of Find(40)</b>, a value that is not in the list: ItemPointer visits every node, never matches, and finally becomes the null pointer:</p>" + CL_FINDNO_BOX +
      "<p>Steps 1&ndash;3 check 7, 9 and 5 in turn &mdash; none match. Step 4: ItemPointer " + LEFT + " MyLinkedListPointers[" + CL_FINDNO_PATH[CL_FINDNO_PATH.length - 1] + "] = <b>&minus;1</b>, so the WHILE loop's <code>ItemPointer &lt;&gt; NullPointer</code> condition is now false, the loop ends, and <b>&minus;1</b> (not found) is returned.</p>" +
      pre("PROCEDURE LinkedListDelete(ItemDelete : INTEGER)\n    IF StartPointer = NullPointer THEN\n        OUTPUT \"Linked list empty\"\n    ELSE\n        Index " + LEFT + " StartPointer\n        OldIndex " + LEFT + " NullPointer\n        WHILE Index <> NullPointer AND MyLinkedList[Index] <> ItemDelete DO\n            OldIndex " + LEFT + " Index\n            Index " + LEFT + " MyLinkedListPointers[Index]\n        ENDWHILE\n        IF Index = NullPointer THEN\n            OUTPUT \"Item not found\"\n        ELSE\n            TempPointer " + LEFT + " MyLinkedListPointers[Index]\n            MyLinkedListPointers[Index] " + LEFT + " HeapStartPointer\n            HeapStartPointer " + LEFT + " Index\n            IF OldIndex = NullPointer THEN\n                StartPointer " + LEFT + " TempPointer\n            ELSE\n                MyLinkedListPointers[OldIndex] " + LEFT + " TempPointer\n            ENDIF\n        ENDIF\n    ENDIF\nENDPROCEDURE") +
      "<p><b>Trace of LinkedListDelete(9)</b> on the list <b>7, 9, 5</b>. First the WHILE loop searches exactly as Find does, but this time it also keeps <b>OldIndex</b> one step behind <b>Index</b>:</p>" + CL_DEL_SEARCH_BOX +
      "<p>Step 1: Index = " + CL_DELPATH[0] + " (<b>7</b>) &ne; 9, so OldIndex " + LEFT + " " + CL_DELPATH[0] + " and Index moves on. Step 2: Index = " + CL_DELPATH[1] + " (<b>9</b>) = 9, the loop stops with Index = <b>" + CL_DELPATH[1] + "</b> and OldIndex = <b>" + CL_DELPATH[0] + "</b>.</p>" +
      "<p>Since OldIndex is not the null pointer, the item being deleted is not the first item: <code>MyLinkedListPointers[OldIndex] " + LEFT + " TempPointer</code> makes location " + CL_DELPATH[0] + "'s pointer skip straight over location " + CL_DELPATH[1] + " to what it used to point to. Location " + CL_DELPATH[1] + " itself is handed back to the heap. After:</p>" + CL_AFTERDEL_BOX +
      "<p><b>Note:</b> the delete procedure handles the case where the item to delete is the <b>first</b> item (OldIndex is still the null pointer), by moving StartPointer. The textbook version does not handle this case. For example, deleting <b>7</b> (the first item) from the list <b>7, 9, 5</b>:</p>" + CL2_BEFORE_BOX +
      "<p>Here the WHILE loop's condition is false immediately (<code>MyLinkedList[Index] = 7 = ItemDelete</code>), so the loop body never runs and OldIndex stays the null pointer. Because of this, <code>StartPointer " + LEFT + " TempPointer</code> runs instead, and StartPointer itself is updated to point straight to the old second node:</p>" + CL2_AFTERDEL_BOX,
    example:
      "<p>A list with 8 locations after adding 27, 19, 36, 42 and 16 in that order (each new item goes to the front):</p>" + LL_BEFORE +
      "<p>Reading from the start pointer: <b>" + LL_ORDER1 + "</b>. Drawn as a chain of <b>nodes</b> &mdash; a data cell and a pointer cell, joined by arrows &mdash; this is the same list in the order it is actually read, not the order it happens to sit in the array:</p>" + LL_BEFORE_BOX +
      "<p>After adding <b>18</b>: it takes the next free location from the heap, points to the old start, and StartPointer moves to it (highlighted):</p>" + LL_AFTERADD + LL_AFTERADD_BOX + "<p>List: <b>" + LL_ORDER2 + "</b>.</p>" +
      "<p>After deleting <b>36</b>: its location is returned to the heap and the pointer of the item before it in the chain (42) is changed to skip it:</p>" + LL_AFTERDEL + LL_AFTERDEL_BOX + "<p>List: <b>" + LL_ORDER3 + "</b>.</p>",
    checks:[
      mc("In a linked list held in two arrays, MyLinkedListPointers[3] = -1. What does this tell you about the item stored at index 3?", "It is the last item in the list", ["It has been deleted", "It is the first item in the list", "The array is now completely full"], "-1 is used as the null pointer, marking the end of the chain."),
      mc("Items 50, 30 and 70 are added, in that order, to an empty linked list, with each new item placed at the front (the start pointer). What is the resulting order of the list, read from the start pointer?", "70, 30, 50", ["50, 30, 70", "30, 50, 70", "70, 50, 30"], "Each new item becomes the new start, so the most recently added item (70) comes first."),
      mc("Using the list 70, 30, 50 from the previous question, item 30 is then deleted. What is the list afterwards?", "70, 50", ["30, 50", "70, 30", "50, 70"], "The pointer of the node before 30 in the chain (70) is changed to skip over it and point directly to 50."),
      mc("When a node is deleted from the middle of a linked list, which pointer is changed so the chain skips over it?", "The pointer of the node immediately before it in the list", ["StartPointer, regardless of the node's position", "HeapStartPointer only", "The pointer of the node immediately after it"], "The previous node's pointer is redirected to what the deleted node used to point to."),
      tx("Explain why deleting an item from the middle of a linked list does not require shifting any other items in memory. [2]", [["pointer","pointers","change the pointer","update the pointer","redirect"],["skip","bypass","point past","points past","point around","point to the next"]], 2, "Only the pointer of the node before the deleted item needs to be changed, so that it points past the deleted node to the one after it; the other items stay exactly where they are in memory and do not need to be shifted.")
    ] },

  { id:"19.1h", code:"19.1.3", title:"Binary trees",
    concept:
      "<p>A <b>binary tree</b> is a hierarchical structure in which every node has at most <b>two children</b> (left and right). In an <b>ordered binary tree</b> (binary search tree): items smaller than a node go in its <b>left</b> subtree, items greater than or equal go in its <b>right</b> subtree.</p>" +
      "<p>It can be held in an array of records with fields Item, LeftPointer and RightPointer (-1 = null) plus a RootPointer and a NextFreePointer.</p>" +
      pre("TYPE Node\n    DECLARE Item : INTEGER\n    DECLARE LeftPointer : INTEGER\n    DECLARE RightPointer : INTEGER\nENDTYPE\nDECLARE MyTree : ARRAY[0:11] OF Node\n\nFUNCTION Find(ItemSearch : INTEGER) RETURNS INTEGER\n    ItemPointer " + LEFT + " RootPointer\n    WHILE ItemPointer <> NullPointer AND MyTree[ItemPointer].Item <> ItemSearch DO\n        IF ItemSearch < MyTree[ItemPointer].Item THEN\n            ItemPointer " + LEFT + " MyTree[ItemPointer].LeftPointer\n        ELSE\n            ItemPointer " + LEFT + " MyTree[ItemPointer].RightPointer\n        ENDIF\n    ENDWHILE\n    RETURN ItemPointer\nENDFUNCTION") +
      "<p><b>To insert</b>, search down as if finding the item until a null pointer is reached, store the new item in the next free node, and set that null pointer to the new node.</p>" +
      "<p><b>Traversals:</b> <b>in-order</b> (left, node, right) gives the items in <b>sorted order</b>; <b>pre-order</b> (node, left, right) is used to copy a tree; <b>post-order</b> (left, right, node) gives <b>Reverse Polish</b> when the tree holds an expression.</p>",
    example:
      "<p>Items added in the order " + DATA.join(", ") + " give this array (root pointer = " + TR.root + "):</p>" + TREE_TABLE +
      "<p>Shape: root " + TR.item[TR.root] + "; left child " + TR.item[TR.l[TR.root]] + ", right child " + TR.item[TR.r[TR.root]] + ".</p>" +
      "<p><b>In-order:</b> " + IN.join(", ") + " (sorted).<br><b>Pre-order:</b> " + PRE.join(", ") + ".<br><b>Post-order:</b> " + POST.join(", ") + ".</p>" +
      "<p>Searching for 55: nodes visited " + F55.path.join(" → ") + " (found at index " + F55.at + "). Searching for 75: nodes visited " + F75.path.join(" → ") + " (returns " + F75.at + ", not found).</p>" +
      "<p><b>Expression tree:</b> (A + B) * (C − A) has * as the root, + (A, B) on the left and − (C, A) on the right. Post-order gives <code>A B + C A − *</code>, the RPN.</p>",
    checks:[
      mc("In an ordered binary tree, where is a value placed if it is greater than or equal to the current node?", "In the right subtree", ["In the left subtree", "At the root", "In a brand new tree"], "Smaller values go left; values greater than or equal to the node go right."),
      mc("Items 50, 30, 70, 20, 40, 60, 80 are inserted into an empty ordered binary tree in that order. What is the pre-order traversal of the resulting tree?", "50, 30, 20, 40, 70, 60, 80", ["20, 30, 40, 50, 60, 70, 80", "20, 40, 30, 60, 80, 70, 50", "50, 70, 80, 60, 30, 40, 20"], "Pre-order visits the node, then its left subtree, then its right subtree, starting at the root 50."),
      mc("Using the same tree (built from 50, 30, 70, 20, 40, 60, 80), what is its post-order traversal?", "20, 40, 30, 60, 80, 70, 50", ["20, 30, 40, 50, 60, 70, 80", "50, 30, 20, 40, 70, 60, 80", "80, 70, 60, 50, 40, 30, 20"], "Post-order visits the left subtree, then the right subtree, then the node itself, so the root 50 is output last."),
      mc("Using the same tree, how many nodes are visited while searching for the value 60?", "3", ["1", "7", "2"], "The search visits 50, then 70, then 60, comparing at each node before moving left or right."),
      mc("A binary tree stores the expression (A + B) * (C − A). Which traversal gives the Reverse Polish form?", "Post-order", ["In-order", "Pre-order", "Level-order"], "Post-order gives A B + C A − *."),
      tx("Explain why an in-order traversal of an ordered binary tree always outputs the items in sorted order. [2]", [["left subtree","smaller items","left first","left before"],["right subtree","larger items","node between","then the node"]], 2, "In-order traversal visits a node's entire left subtree, which contains only smaller values, before the node itself, and then its entire right subtree, which contains only larger or equal values, so the items are always output in ascending order.")
    ] },

  { id:"19.1i", code:"19.1.4", title:"Graphs, dictionaries and implementing one ADT from another",
    concept:
      "<p>An <b>abstract data type</b> is a set of data with the operations that can be performed on it, without saying how it is stored. An ADT can be <b>implemented</b> using built-in types or another ADT:</p>" +
      tbl(["ADT", "Can be implemented using"], [
        ["<b>Stack</b>", "A 1D array and a top pointer; or a linked list (push and pop at the start of the list)"],
        ["<b>Queue</b>", "A 1D array with front and rear pointers (circular); or a linked list (add at the end, remove from the front)"],
        ["<b>Linked list</b>", "Two arrays (data and pointers) with a heap of free nodes; or an array of records"],
        ["<b>Binary tree</b>", "An array of records (Item, LeftPointer, RightPointer); or linked nodes"],
        ["<b>Dictionary</b>", "Pairs of a <b>key</b> and a <b>value</b> in two parallel arrays, an array of records, or a hash table; the key is used to find the value"],
        ["<b>Graph</b>", "An adjacency matrix (2D array) or an adjacency list"]]) +
      "<p>A <b>dictionary</b> stores key–value pairs and finds a value quickly from its key (e.g. a Python <code>dict</code>). A <b>graph</b> is a non-linear structure of nodes and edges (see topic 18).</p>",
    example:
      "<p>A <b>stack implemented from a linked list</b>: push = add a node at the start of the list (the start pointer is the top); pop = read the item at the start pointer and move the start pointer to the next node.</p>" +
      pre("# a dictionary in Python\nages = {\"Aisha\": 17, \"Omar\": 16}\nages[\"Sara\"] = 17          # add a pair\nprint(ages[\"Omar\"])         # 16: look up by key\ndel ages[\"Aisha\"]           # delete a pair"),
    checks:[
      mc("Which ADT could be implemented using an array of records, each holding a key and its corresponding value?", "A dictionary", ["A stack", "A queue", "A circular queue"], "A dictionary's job is to find a value quickly from its key."),
      mc("A stack is implemented using a linked list rather than an array. Where is a new item added for a push operation?", "At the start of the linked list", ["At the end of the linked list", "At a randomly chosen position", "It cannot be added to a linked list"], "Adding and removing at the start of the list gives last-in, first-out behaviour without shifting any items."),
      mc("Which of these correctly matches an ADT to a possible underlying implementation?", "Binary tree — an array of records with Item, LeftPointer and RightPointer fields", ["Stack — an adjacency matrix", "Queue — a hash table with no pointers", "Dictionary — a single stack of values only"], "This is exactly how a binary tree can be stored in an array-based structure."),
      mc("What is the main purpose of defining an ADT in terms of its operations rather than its storage?", "It specifies what can be done with the data without fixing how it is actually stored", ["It guarantees the fastest possible implementation in every case", "It means the data can never be changed once created", "It removes the need for any programming language at all"], "An ADT is an abstract specification; the same ADT can be implemented in more than one way."),
      tx("Explain how a dictionary ADT can be implemented using two parallel arrays. [2]", [["key","keys"],["value","values","corresponding"]], 2, "One array stores the keys and a second, parallel array stores the corresponding values at the same index, so a value is found by searching the key array and reading the value at the matching position.")
    ] },

  { id:"19.1j", code:"19.1.5", title:"Comparing algorithms: Big O notation",
    concept:
      "<p>Different algorithms for the same task can be compared by the <b>time taken</b> and the <b>memory used</b>. <b>Big O notation</b> describes how these grow as the number of data items <b>n</b> increases, in the worst case, ignoring constants.</p>" +
      tbl(["Big O", "Name", "Growth", "Example"], [
        ["O(1)", "constant", "Always the same time", "Reading an array element by index; push or pop"],
        ["O(log n)", "logarithmic", "Time rises slowly; doubling n adds one step", "Binary search"],
        ["O(n)", "linear", "Time grows in proportion to n", "Linear search"],
        ["O(n²)", "polynomial (quadratic)", "Time grows with the square of n", "Bubble sort, insertion sort (nested loops)"],
        ["O(2ⁿ)", "exponential", "Time doubles for each extra item", "Recursive Fibonacci"]]) +
      "<p>Space complexity: O(1) for a few variables; O(n) for algorithms that use an array of n items.</p>",
    example:
      "<p>How the number of steps grows (n items):</p>" +
      tbl(["n", "O(1)", "O(log₂ n)", "O(n)", "O(n²)"], [10, 100, 1000, 1024].map(function(n){ return [n, 1, Math.ceil(Math.log(n) / Math.LN2), n, n * n]; })) +
      "<p>Doubling n: O(n) doubles the time, O(n²) makes it <b>four</b> times as long, O(log n) adds one step. <b>Exam rule:</b> the notation must be completely correct, including brackets: <i>O(n²)</i> and <i>O(log n)</i>.</p>",
    checks:[
      mc("A linear search takes 4 seconds to run on a list of 1000 items. Approximately how long would it take on a list of 2000 items?", "About 8 seconds", ["About 4 seconds", "About 16 seconds", "About 2 seconds"], "Linear search is O(n), so doubling the number of items roughly doubles the time taken."),
      mc("An algorithm has time complexity O(2ⁿ). What happens to its running time when just one more item is added to its input?", "The running time roughly doubles", ["The running time stays almost the same", "The running time increases by a single extra step", "The running time increases by exactly n"], "Exponential growth means each additional item can double the amount of work."),
      mc("Which of these everyday operations is an example of O(1), constant time complexity?", "Reading a specific element of an array using its index", ["Searching an unsorted list for a given value", "Sorting an unsorted list into order", "Traversing a linked list from the start to the end"], "Direct indexed access takes the same time regardless of the array's size."),
      mc("A binary search takes 6 comparisons at most for a sorted list of 50 items. Approximately how many comparisons at most would it need for a sorted list of 100 items?", "7", ["12", "50", "3"], "Binary search is O(log n): doubling the number of items adds only about one more comparison."),
      tx("Explain why Big O notation describes the worst case for an algorithm and ignores constant factors. [2]", [["worst case","guarantee","upper bound","maximum time"],["ignore constants","constant factors","large n","growth rate","ignores"]], 2, "Big O notation gives an upper bound on how the time taken could grow, guaranteeing the algorithm will not perform worse than this in the worst case; it ignores constant factors because, for large enough n, it is the rate of growth that matters, not fixed multipliers.")
    ] },

  /* ===================== 19.2 Recursion ===================== */
  { id:"19.2a", code:"19.2.1", title:"Recursion: base case and general case",
    concept:
      "<p>A <b>recursive</b> subroutine is one that <b>calls itself</b>. Every recursive definition needs:</p>" +
      "<ul><li>a <b>base case</b>: a solution that does not need a further recursive call (this stops the recursion);</li><li>a <b>general case</b>: the problem written in terms of a smaller version of itself, which must move <b>closer to the base case</b> at each call.</li></ul>" +
      pre("FUNCTION Factorial(Number : INTEGER) RETURNS INTEGER\n    IF Number = 0 THEN\n        RETURN 1                          // base case\n    ELSE\n        RETURN Number * Factorial(Number - 1)   // general case\n    ENDIF\nENDFUNCTION") +
      "<p>The same in Python: <code>def factorial(n): return 1 if n == 0 else n * factorial(n - 1)</code>.</p>" +
      "<p>While the function keeps calling itself it is <b>winding</b>; once the base case is reached the results are returned and combined in the <b>unwinding</b> phase.</p>",
    example:
      "<p>Tracing <code>Factorial(3)</code>:</p>" +
      tbl(["Call", "Phase", "Working"], [["Factorial(3)", "winding", "3 * Factorial(2)"], ["Factorial(2)", "winding", "2 * Factorial(1)"], ["Factorial(1)", "winding", "1 * Factorial(0)"], ["Factorial(0)", "base case", "returns 1"], ["Factorial(1)", "unwinding", "1 * 1 = 1"], ["Factorial(2)", "unwinding", "2 * 1 = 2"], ["Factorial(3)", "unwinding", "3 * 2 = " + fact(3)]]) +
      "<p>Factorial(5) = " + fact(5) + ". If the base case is missing, or the argument does not get closer to it, the function calls itself forever and the program fails with a <b>stack overflow</b>.</p>",
    checks:[
      mc("A function Power(Base, Exp) returns 1 when Exp = 0 and Base * Power(Base, Exp - 1) otherwise. What is the purpose of the general case here?", "It expresses the problem in terms of a smaller version of itself, moving closer to Exp = 0", ["It stops the recursion as soon as it is reached", "It stores every stack frame created so far", "It defines the data type the function returns"], "The general case reduces the exponent by 1 on each call, approaching the base case."),
      mc("Using the function above, what is the value of Power(2, 4)?", "16", ["8", "32", "4"], "2 × 2 × 2 × 2 × Power(2,0) = 16, since Power(2,0) = 1."),
      mc("In the function Power(Base, Exp) defined above, which line is the base case?", "RETURN 1 (when Exp = 0)", ["RETURN Base * Power(Base, Exp - 1)", "IF Exp = 0 THEN (the check itself)", "ENDFUNCTION"], "It is the only branch that does not make a further recursive call."),
      mc("What happens if the general case of a recursive function never moves the argument closer to the base case?", "The recursion never terminates, and the program eventually fails with a stack overflow", ["The function simply returns 0 immediately", "The function behaves exactly like a FOR loop", "The compiler automatically fixes the error"], "Without progress towards the base case, each call keeps adding frames to the stack indefinitely."),
      tx("Define the terms winding and unwinding as they apply to a recursive function. [2]", [["winding","calls itself","repeated calls","pushed"],["unwinding","returns","combines","unwinds back","popped"]], 2, "Winding is the phase in which the function repeatedly calls itself, pushing a new stack frame each time, until the base case is reached; unwinding is the phase in which the calls return in turn, most recent first, combining the returned values to produce the final result.")
    ] },

  { id:"19.2b", code:"19.2.1", title:"Writing and tracing recursive algorithms",
    concept:
      "<p>Method for writing a recursive subroutine:</p>" +
      steps(["Decide the <b>base case</b> (the smallest problem with a known answer).", "Write the <b>general case</b> using the same subroutine on a smaller input.", "Check the input gets <b>closer to the base case</b> every time.", "Trace with a small example."]) +
      "<p><b>Examples:</b></p>" +
      pre("// Fibonacci: 0, 1, 1, 2, 3, 5, 8, ...\nFUNCTION Fib(N : INTEGER) RETURNS INTEGER\n    IF N <= 1 THEN\n        RETURN N\n    ELSE\n        RETURN Fib(N - 1) + Fib(N - 2)\n    ENDIF\nENDFUNCTION\n\n// Compound interest: Total(0) = Principal; Total(n) = Total(n-1) * Rate\nFUNCTION Total(Principal : REAL, Rate : REAL, Years : INTEGER) RETURNS REAL\n    IF Years = 0 THEN\n        RETURN Principal\n    ELSE\n        RETURN Total(Principal, Rate, Years - 1) * Rate\n    ENDIF\nENDFUNCTION") +
      "<p><b>When recursion is beneficial:</b> problems defined in terms of themselves (tree traversals, divide and conquer, factorial, Fibonacci). Recursive code is short and clear. <b>Disadvantages:</b> uses more memory (a stack frame per call), can overflow the stack, and is often slower than a loop (recursive Fibonacci repeats work: O(2ⁿ)).</p>",
    example:
      "<p>Fib(0) to Fib(9) = " + FIBS.join(", ") + ".</p>" +
      "<p>Trace of <code>Fib(4)</code>: Fib(4) = Fib(3) + Fib(2); Fib(3) = Fib(2) + Fib(1); Fib(2) = Fib(1) + Fib(0) = 1 + 0 = 1; so Fib(3) = 1 + 1 = 2; Fib(2) again = 1; Fib(4) = 2 + 1 = <b>" + fib(4) + "</b>. Note Fib(2) is calculated twice, which is why recursive Fibonacci is slow.</p>" +
      "<p><b>Recursive in-order traversal</b> of a binary tree:</p>" +
      pre("PROCEDURE InOrder(Pointer : INTEGER)\n    IF Pointer <> NullPointer THEN\n        InOrder(MyTree[Pointer].LeftPointer)\n        OUTPUT MyTree[Pointer].Item\n        InOrder(MyTree[Pointer].RightPointer)\n    ENDIF\nENDPROCEDURE"),
    checks:[
      mc("A function Bacteria(Hours) returns 5 when Hours = 0, and Bacteria(Hours − 1) * 2 otherwise. What is Bacteria(4)?", "80", ["40", "20", "160"], "Starting from 5 and doubling 4 times: 5, 10, 20, 40, 80."),
      mc("Which is a disadvantage of using a recursive solution instead of an equivalent loop-based (iterative) one?", "It typically uses more memory, since every call needs its own stack frame", ["It can never be traced or tested step by step", "It can only ever be written for numerical problems", "It never requires a base case to be defined"], "Each nested call adds a stack frame that must be kept until it returns."),
      mc("Which of these problems is most naturally suited to a recursive solution?", "Traversing every node of a binary tree", ["Reading a single value typed at the keyboard", "Adding two given integers together", "Declaring a constant at the start of a program"], "Tree traversal is naturally defined in terms of smaller sub-trees, which fits recursion well."),
      fill("Complete the recursive function that counts down from N to 1, outputting each value.", "PROCEDURE CountDown(N : INTEGER)\n    IF N {1} 0 THEN\n        OUTPUT N\n        CALL CountDown(N {2} 1)\n    {3}\nENDPROCEDURE", [[">", ["<", "=", ">="]], ["-", ["+", "*", "DIV"]], ["ENDIF", ["ENDWHILE", "ENDFOR", "ELSE"]]], "The base case is reached once N is no longer greater than 0; the general case outputs N and calls itself with N − 1."),
      tx("Explain why recursive calculation of Fibonacci numbers is considered inefficient for large values of N. [2]", [["repeat","recalculate","same values","duplicate work","calculated more than once"],["exponential","o(2^n)","slow","grows quickly","many calls"]], 2, "The recursive definition recalculates the same smaller Fibonacci values many times over, because each call branches into two further calls; this duplicated work means the number of calls grows exponentially, O(2ⁿ), as N increases.")
    ] },

  { id:"19.2c", code:"19.2.2", title:"How a compiler implements recursion",
    concept:
      "<p>When a subroutine is called, the system uses a <b>stack</b>. For each call a <b>stack frame</b> is pushed holding the <b>return address</b>, the <b>parameters</b> and the <b>local variables</b>. A recursive function therefore has several frames on the stack at the same time, one for each unfinished call.</p>" +
      steps(["<b>Winding</b>: each recursive call pushes a new frame, until the base case is reached.", "The base case returns a value: its frame is popped.", "<b>Unwinding</b>: each earlier frame is popped in turn (last in, first out); the returned value is used to finish that call's calculation, and execution returns to the stored return address."]) +
      "<p>If the recursion is too deep (or has no base case) the stack runs out of space: <b>stack overflow</b>. For example <code>Factorial(100)</code> needs 100 frames before it can start to unwind.</p>",
    example:
      "<p>Stack for <code>Factorial(3)</code> at its deepest point (top of stack first):</p>" +
      tbl(["Frame (top first)", "Number", "Waiting to calculate"], [["Factorial(0)", "0", "returns 1 (base case)"], ["Factorial(1)", "1", "1 * result"], ["Factorial(2)", "2", "2 * result"], ["Factorial(3)", "3", "3 * result"]]) +
      "<p>Frames are popped in order Factorial(0), (1), (2), (3), giving 1, 1, 2, 6.</p>" +
      "<p>The compiler (or interpreter) must therefore generate code that <b>pushes</b> and <b>pops</b> return addresses, parameters and local variables on each call and return.</p>",
    checks:[
      mc("Which of the following is NOT normally stored in a stack frame when a subroutine is called?", "A complete copy of the whole program's source code", ["The return address", "The values of the parameters", "The subroutine's local variables"], "A stack frame holds only what that one call needs: the return address, parameters and local variables."),
      mc("During the unwinding phase of a recursive function, in what order do the stack frames return their values?", "The most recently created frame returns first", ["The oldest frame returns first", "Frames return in a random order", "The frame with the largest value returns first"], "The stack is last-in-first-out (LIFO), so unwinding proceeds in reverse order of the calls."),
      mc("A recursive function is called with deeply nested calls and no effective base case. Which error eventually results?", "Stack overflow", ["A syntax error reported by the compiler", "A divide-by-zero error", "A file-not-found error"], "The stack runs out of space to hold the growing number of frames."),
      mc("A function Power(Base, Exp) calls Power(Base, Exp - 1) repeatedly until Exp = 0. How many stack frames exist at the deepest point when Power(2, 3) is called?", "4", ["3", "2", "5"], "Frames exist for Power(2,3), Power(2,2), Power(2,1) and Power(2,0), the base case."),
      tx("Describe what happens to the stack when a recursive function's base case is finally reached. [2]", [["frame","popped","removed","returns a value"],["unwind","previous call","resume","continue","return address"]], 2, "The base case returns its value and its stack frame is popped from the stack; execution then resumes in the previous (unfinished) call at its stored return address, which uses the returned value to complete its own calculation, and this continues (unwinding) until all the frames have been popped.")
    ] }

  ];

  var TEST = {
    mcq:[
      mc("Which search needs the data to be sorted?", "Binary search", ["Linear search", "Both", "Neither"], "A binary search discards half the list using the order."),
      mc("What is the maximum number of comparisons for a binary search of 1000 items (nearest whole number)?", "10", ["100", "500", "1000"], "2^10 = 1024, so about 10 halvings."),
      mc("Which sort moves each item directly into place in a sorted part of the list?", "Insertion sort", ["Bubble sort", "Linear search", "Binary search"], "Items to the left are shifted to make room."),
      mc("Items 3, 8 and 5 are pushed onto a stack then popped once. What is returned?", "5", ["3", "8", "Nothing"], "Last in, first out."),
      mc("Items 3, 8 and 5 are enqueued then dequeued once. What is returned?", "3", ["5", "8", "Nothing"], "First in, first out."),
      mc("Which traversal of an ordered binary tree gives sorted output?", "In-order", ["Pre-order", "Post-order", "Breadth-first"], "Left, node, right."),
      mc("What is the time complexity of a bubble sort?", "O(n²)", ["O(n)", "O(log n)", "O(2n)"], "Nested loops."),
      mc("What is the value of Fib(7) if Fib(0) = 0 and Fib(1) = 1?", String(fib(7)), ["8", "21", "11"], "0, 1, 1, 2, 3, 5, 8, 13.")
    ],
    typed:[
      { q:"Describe two differences between a stack and a queue. [2]", groups:[["lifo","last in first out","last in, first out","last in"],["fifo","first in first out","first in, first out","first in"],["one end","top","same end","front and rear","both ends","two ends","push","pop","enqueue","dequeue"]], need:2, model:"A stack is last in, first out (LIFO) with items added and removed at the same end (the top); a queue is first in, first out (FIFO) with items added at the rear and removed from the front." },
      { q:"Explain what is meant by winding and unwinding in recursion. [2]", groups:[["winding","calls itself","repeated calls","until the base case","pushed","calls are made"],["unwinding","returns","values are returned","popped","after the base case","back up","combined"]], need:2, model:"Winding is the repeated recursive calls (each pushed on the stack) until the base case is reached; unwinding is when the calls return in turn, most recent first, and the returned values are used to complete the earlier calls." },
      { q:"State two situations in which a linear search is more suitable than a binary search. [2]", groups:[["not sorted","unsorted","not in order","unordered"],["small","few items","linked list","not an array","sequential","file","no direct access"]], need:2, model:"When the data is not sorted, or when the list is very small (or held in a structure that does not allow direct access to the middle item, such as a linked list or serial file)." }
    ]
  };

  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat(LESSONS);
  (root.ILEARN_TESTS = root.ILEARN_TESTS || {})[19] = TEST;
})(typeof window !== "undefined" ? window : this);

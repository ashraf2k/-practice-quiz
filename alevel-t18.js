/* iLearn A Level topic 18: Artificial intelligence (Cambridge 9618, section 18)
   Textbook: Hodder "Cambridge International AS & A Level Computer Science", chapter 18 (pages 425-449).
   Past-paper style: 9618/31 Q9 (supervised v unsupervised), 9618/32 Q9 (deep learning, A* v Dijkstra), 9618/33 Q9 (regression).
   The Dijkstra and A* tables on this page are produced by running the algorithms in code, not typed by hand. */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx, fill = root.ILQ.fill;
  function tbl(heads, rows){
    return "<table class='ln-table'><tr>" + heads.map(function(h){ return "<th>" + h + "</th>"; }).join("") + "</tr>" +
      rows.map(function(r){ return "<tr>" + r.map(function(c){ return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
  }
  function pre(s){ return "<pre class='ln-pre'>" + s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</pre>"; }
  function steps(list){ return "<ol>" + list.map(function(s){ return "<li>" + s + "</li>"; }).join("") + "</ol>"; }

  /* ---------- graph used for Dijkstra (the textbook's route map, vertices A to G) ---------- */
  var EDGES1 = [["A","B",5],["A","C",6],["B","D",4],["B","E",6],["C","E",7],["C","F",6],["D","E",11],["D","G",12],["E","F",5],["E","G",6],["F","G",8]];
  function adj(edges){
    var g = {};
    edges.forEach(function(e){ (g[e[0]] = g[e[0]] || {})[e[1]] = e[2]; (g[e[1]] = g[e[1]] || {})[e[0]] = e[2]; });
    return g;
  }
  function dijkstra(g, start){
    var names = Object.keys(g).sort(), work = {}, fin = {}, prev = {}, order = [], log = [];
    names.forEach(function(n){ work[n] = Infinity; });
    work[start] = 0;
    while(order.length < names.length){
      var best = null;
      names.forEach(function(n){ if(!fin[n] && work[n] < Infinity && (best === null || work[n] < work[best])) best = n; });
      if(best === null) break;
      fin[best] = true; order.push(best);
      var changed = [];
      Object.keys(g[best]).sort().forEach(function(m){
        if(fin[m]) return;
        var d = work[best] + g[best][m];
        if(d < work[m]){ work[m] = d; prev[m] = best; changed.push(m + " = " + d); }
      });
      log.push([order.length, best, work[best], changed.length ? changed.join(", ") : "(no changes)"]);
    }
    return { final: work, prev: prev, order: order, log: log };
  }
  function pathTo(res, end){ var p = [end]; while(res.prev[p[0]]) p.unshift(res.prev[p[0]]); return p; }
  var D1 = dijkstra(adj(EDGES1), "A"), D1PATH = pathTo(D1, "G");

  /* ---------- graph used for A*: edges and heuristic (h never over-estimates) ---------- */
  var EDGES2 = [["S","A",2],["S","B",4],["A","C",3],["A","D",6],["B","D",2],["C","G",7],["D","G",3]];
  var H2 = { S:8, A:7, B:4, C:6, D:2, G:0 };
  function astar(g, h, start, goal){
    var open = {}, closed = {}, gv = {}, prev = {}, log = [];
    open[start] = true; gv[start] = 0;
    while(Object.keys(open).length){
      var cur = null;
      Object.keys(open).sort().forEach(function(n){
        var f = gv[n] + h[n];
        if(cur === null || f < gv[cur] + h[cur] || (f === gv[cur] + h[cur] && h[n] < h[cur])) cur = n;
      });
      delete open[cur]; closed[cur] = true;
      log.push([cur, gv[cur], h[cur], gv[cur] + h[cur]]);
      if(cur === goal) break;
      Object.keys(g[cur]).sort().forEach(function(m){
        if(closed[m]) return;
        var ng = gv[cur] + g[cur][m];
        if(gv[m] === undefined || ng < gv[m]){ gv[m] = ng; prev[m] = cur; open[m] = true; }
      });
    }
    var p = [goal]; while(prev[p[0]]) p.unshift(prev[p[0]]);
    return { log: log, path: p, cost: gv[goal] };
  }
  var G2 = adj(EDGES2), A2 = astar(G2, H2, "S", "G"), D2 = dijkstra(G2, "S");

  /* tables built from the results */
  function dijTable(res){
    return tbl(["Step", "Vertex made final", "Final value", "Working values set or improved"], res.log.map(function(r){ return [r[0], "<b>" + r[1] + "</b>", r[2], r[3]]; }));
  }
  function matrix(names, edges){
    var g = adj(edges);
    return tbl([""].concat(names), names.map(function(a){ return ["<b>" + a + "</b>"].concat(names.map(function(b){ return g[a] && g[a][b] ? g[a][b] : "–"; })); }));
  }
  function adjList(names, edges){
    var g = adj(edges);
    return pre(names.map(function(a){ return a + " → " + Object.keys(g[a]).sort().map(function(b){ return b + "(" + g[a][b] + ")"; }).join(", "); }).join("\n"));
  }
  function edgeList(edges){ return edges.map(function(e){ return e[0] + "–" + e[1] + " = " + e[2]; }).join(", "); }

  var LESSONS = [

  { id:"18.1a", code:"18.1.1", title:"Graphs: vertices, edges and weights",
    concept:
      "<p>A <b>graph</b> is an abstract data type used to model a set of objects and the links between them. It is widely used in AI for route finding, networks and game states.</p>" +
      "<ul><li><b>Vertex (node)</b>: an object, e.g. a town, a junction, a router.</li><li><b>Edge (arc)</b>: a link between two vertices.</li><li><b>Weight</b>: a value on an edge, e.g. distance, time or cost.</li><li><b>Directed graph</b>: edges can only be travelled one way (shown with arrows). <b>Undirected</b>: both ways.</li></ul>" +
      "<p>A graph is stored using an <b>adjacency matrix</b> (a 2D array; the entry for row A, column B holds the weight of the edge, or 0/blank if none) or an <b>adjacency list</b> (for each vertex a list of the vertices next to it). A matrix is quick to look up but wastes space for graphs with few edges; a list uses less space for sparse graphs.</p>",
    example:
      "<p>The route map used in the next lessons has edges: " + edgeList(EDGES1) + ".</p>" +
      "<p><b>Adjacency matrix</b> (symmetrical because the graph is undirected):</p>" + matrix(["A", "B", "C", "D", "E", "F", "G"], EDGES1) +
      "<p><b>Adjacency list:</b></p>" + adjList(["A", "B", "C", "D", "E", "F", "G"], EDGES1),
    checks:[
      mc("A graph has a directed edge from vertex P to vertex Q. Can it always be used to travel from Q back to P?", "No, only if a separate edge from Q to P also exists", ["Yes, every directed edge works both ways", "Only if the graph is stored as an adjacency matrix", "Only if the edge has a weight attached"], "A directed edge can be travelled in one direction only, unlike an undirected edge."),
      mc("A network of 4 routers is stored as an adjacency matrix. How many entries does the matrix contain in total?", "16", ["8", "12", "4"], "A matrix for n vertices has n × n entries, so 4 × 4 = 16."),
      mc("Which structure is generally more efficient for storing a sparse graph, one with relatively few edges compared with its vertices?", "Adjacency list", ["Adjacency matrix", "Binary search tree", "Stack"], "A list stores only the edges that actually exist, so it wastes less space than a matrix on a sparse graph."),
      mc("What is the term for the value attached to an edge representing the cost of travelling along it?", "Weight", ["Vertex", "Degree", "Index"], "A weight might represent distance, time or cost."),
      tx("Explain one advantage of an adjacency list over an adjacency matrix for a sparse graph. [2]", [["less memory","less space","sparse","few edges","wastes less"],["only stores","actual edges","neighbours","connections that exist","edges that exist"]], 2, "An adjacency list only stores the edges that actually exist for each vertex, so for a sparse graph it uses far less memory than an adjacency matrix, which must store an entry for every possible pair of vertices.")
    ] },

  { id:"18.1b", code:"18.1.1", title:"Dijkstra's shortest path algorithm",
    concept:
      "<p><b>Dijkstra's algorithm</b> finds the <b>shortest path from a start vertex to every other vertex</b> in a weighted graph. It does not use any idea of direction: it just always expands the closest unvisited vertex.</p>" +
      steps(["Give the start vertex a <b>final value</b> of 0.", "For each vertex joined to the vertex just made final, work out (final value + edge weight) and give it as a <b>working value</b>. If a vertex already has a working value, replace it only if the new value is <b>smaller</b>.", "Among all vertices without a final value, make the one with the <b>smallest working value</b> final.", "Repeat steps 2 and 3 until the end vertex has a final value (or all vertices are final).", "Trace the route back from the end vertex: choose the edge where the difference between the final values equals the edge weight."]),
    example:
      "<p>Shortest path from <b>A</b> to <b>G</b> on the route map (generated by running the algorithm):</p>" + dijTable(D1) +
      "<p>The final value of G is <b>" + D1.final.G + "</b>. Tracing back from G: the route is <b>" + D1PATH.join(" → ") + "</b> (check: the final values differ by exactly the edge weights: " + D1PATH.slice(1).map(function(v, i){ return D1PATH[i] + "→" + v + " = " + (D1.final[v] - D1.final[D1PATH[i]]); }).join(", ") + ").</p>" +
      "<p><b>Rule:</b> a path edge always has weight = difference between the final values at its ends.</p>" +
      "<p><b>Applications:</b> GPS and online maps, IP routing, modelling the spread of infectious diseases.</p>",
    checks:[
      mc("In Dijkstra's algorithm, when is a vertex's working value replaced by a newly calculated candidate value?", "Only when the new candidate value is smaller than the current working value", ["Every time a neighbouring vertex is made final", "Only when the vertex has no working value at all yet", "Never, once a working value has first been set"], "A working value is only ever reduced, never increased, keeping it an upper bound on the true shortest distance."),
      mc("A graph has edges X–Y 3, X–Z 8, Y–Z 2, Y–W 7, Z–W 1. What is the shortest distance from X to W using Dijkstra's algorithm?", "6", ["8", "10", "7"], "X→Y→Z→W = 3 + 2 + 1 = 6, which is shorter than X→Y→W = 10 or X→Z→W = 9."),
      mc("Using the same graph (X–Y 3, X–Z 8, Y–Z 2, Y–W 7, Z–W 1), what is the shortest route from X to W?", "X → Y → Z → W", ["X → Z → W", "X → Y → W", "X → Z → Y → W"], "3 + 2 + 1 = 6 is the smallest total; the direct X→Z→W route totals 9."),
      mc("In this graph, vertex Z is first given the working value 8 (direct from X). Later Y is made final with value 3, and edge Y–Z = 2. What happens to Z's working value?", "It is updated to 5, because 3 + 2 = 5 is smaller than 8", ["It stays at 8, because 8 was set first", "It becomes 2, the edge weight alone", "It becomes 11, the sum of both routes"], "A working value is replaced only when a smaller candidate value is found."),
      tx("Explain why Dijkstra's algorithm still finds the correct shortest path even though a vertex's working value may be updated more than once before it is made final. [2]", [["smaller","only replaced","lower","reduced"],["final","fixed","confirmed","not changed again","permanent"]], 2, "A working value is only ever replaced by a smaller candidate value, so it always represents the best route found so far; once a vertex is made final its value cannot be improved on, because all remaining routes to it would have to pass through a vertex with an equal or larger working value.")
    ] },

  { id:"18.1c", code:"18.1.1", title:"The A* algorithm",
    concept:
      "<p>Dijkstra explores in every direction, even away from the goal. <b>A*</b> adds a <b>heuristic (h)</b>: an informed guess of how far a node is from the goal (for a grid, the Manhattan distance; for a map, the straight-line distance). For each node:</p>" +
      "<ul><li><b>g</b> = the cost of the path from the start to this node</li><li><b>h</b> = estimated cost from this node to the goal (heuristic)</li><li><b>f = g + h</b> = estimated total cost through this node</li></ul>" +
      "<p>The algorithm keeps an <b>open list</b> (nodes found but not yet expanded) and a <b>closed list</b> (expanded). At each step it expands the open node with the <b>lowest f</b>; it records the previous node so the path can be traced back; it stops when the goal is taken from the open list. For the answer to be the shortest path, h must never <b>over-estimate</b> the real distance.</p>" +
      "<p><b>A* v Dijkstra:</b> A* uses heuristics (intelligent guesses) to head towards the goal and does not necessarily visit every node, so it is usually faster for a single destination. Dijkstra finds the shortest paths to all nodes.</p>",
    example:
      "<p>Graph: " + edgeList(EDGES2) + ". Heuristic h: " + Object.keys(H2).map(function(k){ return k + " = " + H2[k]; }).join(", ") + ". Find the shortest path from S to G.</p>" +
      "<p><b>A*</b> (each row is the node expanded, lowest f first):</p>" +
      tbl(["Node expanded", "g", "h", "f = g + h"], A2.log.map(function(r){ return ["<b>" + r[0] + "</b>", r[1], r[2], r[3]]; })) +
      "<p>Shortest path: <b>" + A2.path.join(" → ") + "</b>, cost <b>" + A2.cost + "</b>. A* expanded only " + A2.log.length + " nodes (" + A2.log.map(function(r){ return r[0]; }).join(", ") + ") and never needed C.</p>" +
      "<p><b>Dijkstra</b> on the same graph made " + D2.order.length + " vertices final (" + D2.order.join(", ") + ") before the answer was known for all vertices; it found the same cost for G (" + D2.final.G + ").</p>",
    checks:[
      mc("What should the heuristic estimate h equal for a node that is exactly at the goal?", "0", ["Equal to its g value", "A negative number", "It is undefined at the goal"], "There is no remaining distance to estimate once the goal itself has been reached."),
      mc("A graph has edges M–N 2, M–O 5, N–P 6, O–P 1, with heuristic values M = 6, N = 5, O = 1, P = 0 (P is the goal). Which node does A* expand immediately after M?", "O", ["N", "P", "Neither N nor O"], "f(N) = 2 + 5 = 7 but f(O) = 5 + 1 = 6, so O has the lower f value and is expanded next."),
      mc("Using the same graph, what is the total cost of the shortest path A* finds from M to P?", "6", ["8", "7", "11"], "M → O → P = 5 + 1 = 6, which is less than M → N → P = 2 + 6 = 8."),
      mc("Compared with Dijkstra's algorithm on this same graph, what does A* avoid doing?", "Expanding node N, which does not lie on the shortest path", ["Expanding node M, the start node", "Calculating any g values at all", "Finding the correct shortest path"], "A* uses the heuristic to steer towards the goal, so it can avoid expanding nodes that Dijkstra's algorithm would still have to visit."),
      tx("Explain why the heuristic used in A* must never over-estimate the true remaining distance to the goal. [2]", [["over-estimate","overestimate","too high","larger than the actual","more than"],["guarantee","optimal","shortest path","incorrect path","miss","not guaranteed"]], 2, "If the heuristic over-estimated the true remaining distance, a node on the actual shortest path could be given a higher f value than a node on a longer path, causing A* to expand the wrong nodes first and so fail to guarantee finding the shortest path.")
    ] },

  { id:"18.1d", code:"18.1.3", title:"AI, machine learning and deep learning",
    concept:
      "<p><b>Artificial intelligence (AI)</b> is a machine that shows cognitive abilities such as problem solving, learning from examples, reasoning, speech and sight. Types of AI:</p>" +
      tbl(["Type", "Meaning"], [["<b>Narrow AI</b>", "Better than a human at one specific task (e.g. chess)"], ["<b>General AI</b>", "As good as a human at any intellectual task"], ["<b>Strong AI</b>", "Better than a human at many tasks"]]) +
      "<p><b>Machine learning (ML)</b> is a subset of AI: systems that <b>learn from data and past experience</b> without being explicitly programmed for each case. <b>Deep learning (DL)</b> is a subset of machine learning that uses <b>artificial neural networks</b> with many layers.</p>" +
      "<p>AI &#8835; machine learning &#8835; deep learning.</p>" +
      "<p><b>Examples:</b> spam filters and search engines (ML), voice assistants such as Alexa and Siri, chatbots, recommendation systems, medical image diagnosis, turning black and white photos into colour (deep learning).</p>",
    example:
      tbl(["Machine learning", "Deep learning"], [
        ["Can work with a small amount of data", "Needs very large amounts of data to train"],
        ["Features of the data are identified in advance by people", "Learns the features from the data itself"],
        ["Problem solved in modules which are then combined", "Problem solved from start to finish as one whole"],
        ["Testing can take a long time", "Testing takes less time"],
        ["Clear rules explain each decision", "Decisions are hard to explain: a 'black box'"]]) +
      "<p><b>Exam link (June 2026 Paper 3):</b> 'Identify the type of machine learning that uses artificial neural networks' (deep learning; 'machine learning' alone is not accepted as not all ML uses neural networks).</p>",
    checks:[
      mc("A chess-playing program outperforms every human at chess but cannot perform any other task at all. Which type of AI is this?", "Narrow AI", ["General AI", "Strong AI", "Deep learning"], "Narrow AI exceeds human performance at one specific task only."),
      mc("Which statement correctly describes the relationship between AI, machine learning and deep learning?", "Deep learning is a subset of machine learning, which is itself a subset of AI", ["Machine learning is a subset of deep learning, which is a subset of AI", "AI is a subset of machine learning, which is a subset of deep learning", "The three terms describe exactly the same technology"], "AI is the broadest term, containing machine learning, which in turn contains deep learning."),
      mc("A system automatically identifies which features of raw photographs matter, without a programmer specifying them in advance. This system is most likely using ...", "deep learning", ["machine learning without neural networks", "narrow AI only", "general AI"], "Learning the features from the data itself is characteristic of deep learning."),
      mc("Which of these specifically needs deep learning rather than simpler machine learning, according to how the two are compared in this topic?", "Converting a black-and-white photograph into colour", ["Filtering emails using a short list of banned words", "Sorting a list of names alphabetically", "Looking up a value in a simple table"], "This is one of the deep-learning examples requiring large data sets and learned features."),
      tx("State one difference between machine learning and deep learning, other than the amount of training data each needs. [1]", [["features","identified in advance","learns features itself","automatically","by people"],["explain","black box","easy to explain","clear rules","hard to explain"]], 1, "In machine learning the features of the data are identified in advance by people, whereas deep learning learns the features itself from the data; as a result, machine learning's decisions are easier to explain, while deep learning behaves more like a 'black box'.")
    ] },

  { id:"18.1e", code:"18.1.2", title:"Artificial neural networks",
    concept:
      "<p>An <b>artificial neural network (ANN)</b> is a network of interconnected <b>nodes (neurons)</b> modelled on the connections between neurons in the human brain. It is arranged in layers:</p>" +
      "<ul><li>an <b>input layer</b> that receives the data;</li><li>one or more <b>hidden layers</b> that process it (a network with many hidden layers is a <b>deep</b> network);</li><li>an <b>output layer</b> that gives the result.</li></ul>" +
      "<p>Each connection has a <b>weight</b> (a number that shows how strongly one node affects the next). A node adds up its weighted inputs and passes the result on. At the start the weights are <b>random</b>; <b>training</b> adjusts them until the output is correct (see back propagation in 18.1h).</p>" +
      "<p><b>How ANNs have helped machine learning:</b> they can learn complex, non-linear patterns (e.g. recognising faces, speech, handwriting) from large data sets without the programmer writing rules; their accuracy <b>improves with more data</b>; and they can handle unstructured data like images and sound.</p>",
    example:
      "<p>To recognise a handwritten digit, the input layer receives the 784 pixel values. The hidden layers combine pixels into strokes and shapes. The output layer has 10 nodes (0 to 9); the node with the highest value is the answer. No programmer wrote 'a 7 has a horizontal bar on top': the network learned it from thousands of labelled examples.</p>",
    checks:[
      mc("Which layer of an artificial neural network receives the raw input data first?", "The input layer", ["A hidden layer", "The output layer", "The weight layer"], "Data enters through the input layer before being processed by any hidden layers."),
      mc("What happens to the weights of a neural network during training?", "They are adjusted so that the network's output becomes more accurate", ["They are permanently deleted once training starts", "They stay fixed at their original random values", "They are converted directly into the input layer"], "Training repeatedly adjusts the weights to reduce the error between actual and expected output."),
      mc("A network with many hidden layers, rather than just one, is best described as a ...", "deep network", ["shallow network", "narrow network", "output network"], "Many hidden layers is what makes a network 'deep', giving deep learning its name."),
      mc("What does a node in a hidden layer do with the values it receives from the previous layer?", "It combines its weighted inputs and passes on a result", ["It stores them permanently without any further processing", "It deletes the smallest of the input values", "It outputs them completely unweighted and unchanged"], "Each node sums its weighted inputs before passing a result onward."),
      tx("Explain why the weights in an artificial neural network are initially set to random values. [2]", [["unknown","do not know","not known in advance","best values are not known"],["training","adjust","adjusted","learn","improve","correct"]], 2, "The best weights for the task are not known in advance, so they are initially set to random values and are then adjusted gradually during training until the network produces accurate output.")
    ] },

  { id:"18.1f", code:"18.1.3", title:"Supervised, unsupervised and reinforcement learning",
    concept:
      "<p><b>Labelled data</b> has known target answers (e.g. photos tagged 'cat' or 'dog'). <b>Unlabelled data</b> has no answers attached.</p>" +
      tbl(["Type", "Data", "How it learns", "Example"], [
        ["<b>Supervised</b>", "<b>Labelled</b> training data (inputs and correct outputs)", "Learns the link between inputs and outputs from past data, then <b>predicts</b> outcomes for new data; checks its results against the expected output and is refined if wrong", "Marking emails spam or not; predicting house prices"],
        ["<b>Unsupervised</b>", "<b>Unlabelled</b> data with no instructions or correct answers", "Searches for <b>hidden patterns, structures, similarities or outliers</b> (e.g. clustering)", "Grouping customers with similar buying behaviour"],
        ["<b>Reinforcement</b>", "No training data", "Learns by <b>trial and error</b> using <b>reward and punishment</b> feedback to find the best action", "Game-playing systems, robots"],
        ["<b>Semi-supervised</b>", "A small amount of labelled with a large amount of unlabelled data", "Cheaper than labelling everything", "Classifying web pages found by a web crawler"]]),
    example:
      "<p><b>Exam link (June 2026 Paper 3):</b> 'Describe the difference between supervised and unsupervised learning.' The mark points: supervised uses labelled training data to predict future events from past outcomes; unsupervised uses unlabelled data with no 'right answers', searching for hidden patterns, relationships or outliers.</p>" +
      "<p><b>Remember:</b> in supervised learning the 'supervisor' is the label: a person has already provided the right answer for every training example.</p>",
    checks:[
      mc("A streaming service groups its viewers into clusters based on viewing habits, with no predefined categories given to the system in advance. Which type of learning is this?", "Unsupervised learning", ["Supervised learning", "Reinforcement learning", "Semi-supervised learning"], "It searches for hidden patterns in unlabelled data with no instructions on what the groups should be."),
      mc("A robot vacuum cleaner improves its cleaning route over time, receiving a positive signal when it cleans efficiently and a negative signal when it collides with furniture. Which type of learning is this?", "Reinforcement learning", ["Supervised learning", "Unsupervised learning", "Semi-supervised learning"], "It learns by trial and error from reward and punishment feedback, with no training data supplied in advance."),
      mc("Which of these best describes labelled data?", "Data where the correct output is already known for each training example", ["Data that has no structure of any kind", "Data that has never been checked for errors", "Data that is stored in a completely random order"], "A label is the known, correct answer attached to each example."),
      mc("A system is trained using 100 photographs that have been labelled by a person and 10 000 further photographs that have not, because labelling every photograph would be too expensive. Which type of learning is this?", "Semi-supervised learning", ["Supervised learning", "Unsupervised learning", "Reinforcement learning"], "It combines a small amount of labelled data with a much larger amount of unlabelled data."),
      tx("Explain why reinforcement learning does not require any training data to be provided in advance. [2]", [["trial and error","trial-and-error","its own actions","by acting","experience"],["reward","punishment","feedback","positive","negative"]], 2, "A reinforcement learning system has no training data; instead it learns by trial and error, taking actions and receiving reward or punishment feedback, gradually discovering which actions give the best outcome.")
    ] },

  { id:"18.1g", code:"18.1.4", title:"Back propagation and regression",
    concept:
      "<p><b>Back propagation of errors</b> is how a neural network is trained:</p>" +
      steps(["The weights start as <b>random</b> values.", "Training inputs are passed through the network to give <b>actual outputs</b>.", "The actual outputs are compared with the <b>expected outputs</b> and the <b>error</b> is calculated.", "The error is passed <b>backwards</b> through the network and calculus is used to find the <b>error gradient</b>, showing how to change each weight.", "The weights are <b>adjusted</b> to reduce the error.", "Repeat until the error is <b>minimised</b> (within acceptable limits)."]) +
      "<p>Two types: <b>static</b> back propagation (maps a fixed input to a fixed output; instant) and <b>recurrent</b> back propagation (activation is fed forward until a fixed value is reached; harder to train).</p>" +
      "<p><b>Regression</b> is a <b>supervised learning</b> technique that finds a mathematical function (a best-fit line or curve) showing how <b>independent variables</b> (cause) affect a <b>dependent variable</b> (effect). It is used for <b>forecasting trends and predicting outcomes</b> (e.g. weather, sales, house prices), after being trained on past data.</p>",
    example:
      "<p>A network that predicts exam grades has the expected output 80 but gives 65. The error 15 is propagated back; the weights that contributed most are changed a little. After many rounds of training the outputs match the expected results.</p>" +
      "<p><b>Regression example:</b> a graph of hours revised (independent) against exam mark (dependent). The best-fit line is used to predict that 6 hours will give about 72 marks.</p>" +
      "<p><b>Exam link (June 2026 Paper 3):</b> 'Describe regression in machine learning' (3 marks): a supervised technique; finds a function/best-fit line; maps how independent variables influence a dependent variable; used for forecasting.</p>",
    checks:[
      mc("A neural network's actual output for a training example is 0.3 but the expected output is 0.9. What is done with this difference during back propagation?", "It is propagated backwards through the network so the weights can be adjusted", ["It is ignored because the network has already finished training", "It is stored unchanged as the next training input", "It permanently replaces the expected output value"], "The error drives the weight adjustments in back propagation."),
      mc("Which mathematical technique is used to calculate the error gradient during back propagation, showing how each weight should change?", "Calculus", ["Boolean algebra", "Modular arithmetic", "Set theory"], "Calculus is used to find the gradient that shows how to adjust each weight to reduce the error."),
      mc("A supermarket uses past sales figures and advertising spend to predict future sales revenue. Which machine learning technique is this?", "Regression", ["Clustering", "Reinforcement learning", "Hashing"], "Regression finds a function linking independent variables to a predicted dependent variable, used for forecasting."),
      mc("In a regression model where advertising spend is the independent variable, what role does sales revenue play?", "It is the dependent variable", ["It is also an independent variable", "It is the error term", "It is one of the network's weights"], "The dependent variable is the value being predicted or affected by the independent variables."),
      tx("Describe the difference between static and recurrent back propagation. [2]", [["static","fixed input","fixed output","instant","maps directly","one pass"],["recurrent","fed forward","fixed value","repeated","harder to train","until"]], 2, "Static back propagation maps a fixed input directly to a fixed output and gives an answer instantly, whereas recurrent back propagation feeds activation forward repeatedly until a fixed value is reached, which makes it harder to train.")
    ] }

  ];

  var TEST = {
    mcq:[
      mc("What is the shortest distance from A to G in the route map (edges A–B 5, A–C 6, B–D 4, B–E 6, C–E 7, C–F 6, D–E 11, D–G 12, E–F 5, E–G 6, F–G 8)?", String(D1.final.G), ["19", "20", "21"], "A→B→E→G = 17."),
      mc("What is the final value of vertex F in Dijkstra's algorithm from A?", String(D1.final.F), ["11", "6", "17"], "F is reached via C: 6 + 6 = 12. Via E it would be 11 + 5 = 16."),
      mc("In A*, f = ...", "g + h", ["g − h", "g × h", "h − g"], "Cost so far plus the heuristic estimate."),
      mc("Which statement about A* is true?", "It uses a heuristic and need not search every node", ["It always finds longer paths than Dijkstra", "It searches every node first", "It cannot be used on a graph"], "A* heads towards the goal."),
      mc("Which type of learning is trained on labelled data?", "Supervised", ["Unsupervised", "Reinforcement", "None"], "Labelled = known answers."),
      mc("What does back propagation adjust?", "The weights of the neural network", ["The input data", "The number of users", "The graph edges"], "It updates the weights to minimise the error."),
      mc("Which is a subset of machine learning?", "Deep learning", ["Narrow AI", "Strong AI", "Databases"], "Deep learning uses ANNs."),
      mc("Regression is used to ...", "predict an outcome from the relationship between variables", ["compress data", "encrypt data", "store records"], "It forecasts trends.")
    ],
    typed:[
      { q:"Explain why the A* algorithm may find a route faster than Dijkstra's algorithm. [2]", groups:[["heuristic","guess","estimate","h value"],["not all nodes","fewer nodes","towards the goal","does not search all","not necessarily","direction"]], need:2, model:"A* uses a heuristic (an estimate of the distance to the goal) to choose the next node, so it moves towards the goal and does not have to search all nodes, whereas Dijkstra's algorithm searches outwards in every direction." },
      { q:"Describe what is meant by reinforcement learning. [3]", groups:[["trial and error","trial-and-error"],["reward","punishment","feedback","positive","negative"],["no training","not trained","no labelled","best action","optimal","optimise"]], need:2, model:"Reinforcement learning has no training data. The system learns by trial and error, receiving rewards for good actions and punishments for bad ones, so it learns which actions give the best outcome." },
      { q:"State two differences between machine learning and deep learning. [2]", groups:[["neural network","neural networks","layers","ann"],["more data","large amounts of data","vast","small amount","less data"],["features","identified in advance","manually","modular","black box","explain"]], need:2, model:"Deep learning uses artificial neural networks and needs very large amounts of data, learning the features itself; other machine learning can work with less data and needs features identified in advance." }
    ]
  };

  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat(LESSONS);
  (root.ILEARN_TESTS = root.ILEARN_TESTS || {})[18] = TEST;
})(typeof window !== "undefined" ? window : this);

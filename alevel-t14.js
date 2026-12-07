/* iLearn A Level topic 14: Communication and internet technologies (Cambridge International AS & A Level Computer Science 9618, section 14)
   Textbook: Hodder "Cambridge International AS & A Level Computer Science", chapter 14 (pages 328-345).
   Past-paper style: 9618/31, /32 and /33 May/June 2026 mark schemes (TCP/IP layers and the protocol stack). */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx, fill = root.ILQ.fill;
  function tbl(heads, rows){
    return "<table class='ln-table'><tr>" + heads.map(function(h){ return "<th>" + h + "</th>"; }).join("") + "</tr>" +
      rows.map(function(r){ return "<tr>" + r.map(function(c){ return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
  }
  function pre(s){ return "<pre class='ln-pre'>" + s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</pre>"; }

  var LESSONS = [

  /* ===================== 14.1 Protocols ===================== */
  { id:"14.1a", code:"14.1.1", title:"Why a protocol is essential",
    concept:
      "<p>A <b>protocol</b> is a set of <b>rules</b> that both the sender and the receiver agree to follow so that they can communicate. Without an agreed protocol, a receiver would not know how to interpret what it receives.</p>" +
      "<p>A protocol defines things such as:</p>" +
      "<ul><li>the <b>format</b> of the data and of the messages (headers, packet sizes);</li><li>how the sender and receiver <b>start and end</b> a communication (handshaking);</li><li>how <b>errors</b> are detected and handled (checksums, retransmission);</li><li>the <b>order</b> of the data and how it is <b>acknowledged</b>.</li></ul>" +
      "<p>Many different protocols exist because the internet carries many different kinds of communication (web pages, email, files, video).</p>",
    example:
      "<p>Parity checking is a simple example. Before data is sent, sender and receiver must agree whether <b>even</b> or <b>odd</b> parity is being used. If the sender uses even parity but the receiver checks for odd parity, every byte is wrongly reported as an error. The agreement is the <b>protocol</b>.</p>" +
      "<p>Two computers from different manufacturers can communicate because both follow the same published protocol, such as HTTP.</p>",
    checks:[
      mc("What is a protocol?", "A set of rules agreed by the sender and the receiver", ["A physical type of network cable", "The maximum speed of a connection", "A program that encrypts transmitted data"], "A protocol is an agreed set of rules governing communication."),
      mc("Two computers are set up with different settings for how errors are to be detected in transmitted data. What is the most likely result?", "Data received by one computer may be wrongly reported as containing errors", ["The two computers will automatically agree on a single setting", "The connection speed between them will increase", "No effect, because error detection settings never need to match"], "Error detection is one of the rules a protocol defines; if sender and receiver disagree on this rule, as with mismatched parity, correctly received data can be wrongly flagged as erroneous."),
      mc("Which of these is defined by a communication protocol?", "The format of messages and how errors are handled", ["The physical colour of the network cable", "The price charged by an internet service provider", "The brand of computer used by the sender"], "A protocol specifies rules such as message format, handshaking, error handling and acknowledgement, not physical appearance or commercial details."),
      tx("Explain why a protocol is essential for two computers to communicate. [2]", [["rules","agreed","agree","standard"],["format","understand","interpret","errors","order","same way","compatible","both"]], 2, "A protocol is a set of rules that both sender and receiver agree to, so that data is sent in a format the receiver can interpret, and both devices handle things like errors and order in the same way.")
    ] },

  { id:"14.1b", code:"14.1.2", title:"Protocols as a stack of layers",
    concept:
      "<p>The implementation of a protocol suite is viewed as a <b>stack</b> of layers. Each layer:</p>" +
      "<ul><li>has its <b>own specific functionality</b>;</li><li>can only communicate with the <b>adjacent</b> layers (the one above and the one below);</li><li>is implemented in software and can be changed without changing the other layers.</li></ul>" +
      "<p>This is <b>decomposition</b>: the job of communicating is broken into manageable, self-contained modules, which makes it easier to develop and to make hardware and software from different makers compatible.</p>" +
      "<p>When data is <b>sent</b> it passes <b>down</b> the stack (layer 4 to layer 1); when data is <b>received</b> it passes <b>up</b> the stack (layer 1 to layer 4). User interaction is with the <b>highest</b> layer (the application layer).</p>",
    example:
      "<p>In a stack of four layers, the transport layer never talks directly to the link layer. It passes its data to the internet layer, which adds its own header and passes the result down to the link layer.</p>" +
      "<p><b>Exam link:</b> a past-paper gap-fill said: <i>The implementation of a protocol suite can be viewed as a stack. Each layer of the stack has its own specific functionality and can only communicate with adjacent layers. User interaction is associated with the highest level of the stack, which is the Application layer.</i></p>",
    checks:[
      mc("In a protocol stack, each layer can communicate with ...", "only the adjacent layers", ["any other layer", "only the top layer", "only the bottom layer"], "Each layer talks only to the layer above and the layer below it."),
      mc("A manufacturer wants to change the algorithm used inside the internet layer of a protocol stack, without affecting the application or link layers. Why is this normally possible?", "Each layer is self-contained and can be changed without changing the other layers", ["Every layer in the stack must use identical code", "Changing one layer automatically changes all the others to match", "Layers cannot be changed once a protocol suite is published"], "Because the stack decomposes the task of communication into independent, self-contained layers, one layer can be modified internally as long as it still communicates correctly with its adjacent layers."),
      mc("With which level of the protocol stack does the user directly interact?", "The highest layer (the application layer)", ["The lowest layer (the link layer)", "Every layer equally", "None of the layers directly"], "User interaction is associated with the highest level of the stack, the application layer, since this is where programs such as browsers and email clients run."),
      tx("Give two benefits of using a layered protocol stack. [2]", [["decomposition","self-contained","modules","smaller","manageable","independent"],["easier to develop","easier to change","compatible","compatibility","each layer has its own","own functionality","easier to update"]], 2, "The task is broken into self-contained modules (decomposition), which makes it easier to develop and update each layer, and makes hardware and software from different makers compatible.")
    ] },

  { id:"14.1c", code:"14.1.3", title:"The four TCP/IP layers",
    concept:
      "<p>The <b>TCP/IP</b> protocol suite has <b>four layers</b>:</p>" +
      tbl(["Layer", "Purpose and function", "Examples"], [
        ["<b>4 Application</b>", "Contains the <b>programs that exchange data</b> (browsers, email clients, server software) and the protocols they use. Passes data to the transport layer.", "HTTP, FTP, SMTP, POP3, IMAP, DNS"],
        ["<b>3 Transport</b>", "Breaks data into <b>packets (segments)</b>, makes sure they arrive <b>in sequence without errors</b>, using acknowledgements and re-transmission. Sets up the connection between two hosts.", "TCP (UDP)"],
        ["<b>2 Internet</b> (network)", "Identifies the <b>intended network and host</b>: adds the <b>IP addresses</b> of sender and receiver and handles the routing of packets between networks.", "IP"],
        ["<b>1 Link</b> (data-link / network access)", "Moves data across the <b>local network</b>: <b>encapsulates IP packets into frames</b>, maps IP addresses to <b>MAC addresses</b> and makes sure the correct protocols are followed.", "Ethernet, Wi-Fi"]]) +
      "<p>The unit of data has a different name at each layer: <b>segment</b> (transport), <b>datagram / packet</b> (internet), <b>frame</b> (link). Each layer <b>adds its own header</b>.</p>",
    example:
      "<p><b>Past-paper style:</b> match each layer to its description.</p>" +
      tbl(["Layer", "Description"], [["Application", "Contains all the programs that exchange data and includes protocols such as HTTP, FTP and POP3"], ["Transport", "Ensures packets arrive in sequence without errors"], ["Internet", "Identifies the intended network and host"], ["Link", "Interconnects nodes or hosts in a network, encapsulates IP packets into frames and ensures the correct protocols are followed"]]) +
      "<p>Memory aid, top to bottom: <b>A</b>ll <b>T</b>eachers <b>I</b>nspire <b>L</b>earners (Application, Transport, Internet, Link).</p>",
    checks:[
      mc("Which TCP/IP layer ensures that packets arrive in sequence and without errors?", "Transport", ["Application", "Internet", "Link"], "The transport layer (TCP) uses sequence numbers, acknowledgements and re-transmission."),
      mc("Which TCP/IP layer identifies the intended network and host using IP addresses?", "Internet", ["Transport", "Application", "Link"], "The internet layer adds the sender and receiver IP addresses and routes packets."),
      mc("Which name is given to the unit of data at the <b>link</b> layer?", "Frame", ["Segment", "Datagram", "Message"], "At the link layer, data is encapsulated into a frame; the transport layer uses segments and the internet layer uses datagrams (packets)."),
      mc("Which of the following best describes the role of the <b>transport</b> layer, as distinct from the internet layer?", "It breaks data into segments and ensures they arrive in sequence using acknowledgements", ["It maps IP addresses to MAC addresses for the local network", "It identifies the intended network and host using IP addresses", "It runs the programs, such as browsers, that exchange data"], "The transport layer manages reliable, ordered delivery between hosts; routing by IP address is the job of the internet layer, and running user programs is the job of the application layer."),
      fill("Complete the description of the TCP/IP protocol suite.", "The TCP/IP suite has {1} layers, which can be viewed as a stack. The highest layer is the {2} layer, where the user interacts with programs such as a browser.", [["four", ["three", "five", "seven"]], ["application", ["transport", "link", "internet"]]], "TCP/IP has four layers: Application, Transport, Internet and Link. The application layer is the highest, where user programs run.")
    ] },

  { id:"14.1d", code:"14.1.3", title:"Sending a message from one host to another",
    concept:
      "<p>When a message is sent between two <b>hosts</b> (computers or devices that can communicate), it goes <b>down</b> the layers at the sender and <b>up</b> the layers at the receiver.</p>" +
      "<ol><li><b>Application layer</b>: the program (e.g. a browser) creates the message using the application protocol.</li><li><b>Transport layer</b> (TCP): breaks the message into <b>segments</b>, numbers them and adds a header (port numbers, sequence number).</li><li><b>Internet layer</b> (IP): adds a header with the <b>source and destination IP addresses</b>, forming a datagram (packet).</li><li><b>Link layer</b>: puts the datagram into a <b>frame</b> with the <b>MAC addresses</b> and sends it over the physical network.</li></ol>" +
      "<p>The receiver <b>removes each header</b> as the data moves up the layers, and TCP reassembles the segments in order.</p>" +
      "<p><b>TCP handshake</b> (host-to-host): host X sends a segment with synchronisation bits; host Y replies with an acknowledgement and its own synchronisation bits; X acknowledges Y's segment; then data transfer can begin. TCP uses <b>positive acknowledgement with re-transmission</b>: a packet that is not acknowledged is sent again.</p>",
    example:
      "<p><b>Fetching a web page:</b></p>" +
      "<ol><li>The user types a URL into the browser (application layer).</li><li>The DNS server converts the domain name into an IP address.</li><li>HTTP passes the request to TCP, which makes packets and sends them to the server (port 80, or 443 for HTTPS).</li><li>The server acknowledges and sends back the page in HTML as packets.</li><li>The browser interprets the HTML and displays the page.</li></ol>",
    checks:[
      mc("At the receiving host, in which order does the data pass through the TCP/IP layers?", "Link, Internet, Transport, Application", ["Application, Transport, Internet, Link", "Transport, Application, Link, Internet", "Internet, Link, Application, Transport"], "At the receiver, data passes up the stack from the link layer (where it physically arrives) to the application layer, with a header removed at each stage."),
      mc("What two actions take place during the TCP handshake before data transfer can begin?", "Hosts exchange synchronisation bits and acknowledge each other's segments", ["Hosts exchange their physical MAC addresses only", "Hosts agree on which application protocol to use", "Hosts encrypt the connection using a shared key"], "The TCP handshake involves host X sending synchronisation bits, host Y replying with an acknowledgement and its own synchronisation bits, and X acknowledging Y, before data transfer begins."),
      mc("Which layer adds the MAC addresses needed to move a frame across the local network?", "Link", ["Internet", "Transport", "Application"], "The link layer encapsulates the datagram into a frame and adds MAC addresses for delivery across the local network."),
      tx("Describe how a message is sent from one host to another host using the TCP/IP layers. [4]", [["application"],["transport","tcp","segment","packets"],["internet","ip address","ip header","datagram"],["link","frame","mac address"],["receiver","up","headers removed","reassemble","reassembled","in order"]], 4, "The message starts in the application layer; the transport layer (TCP) splits it into numbered segments; the internet layer adds the IP addresses of the sender and receiver; the link layer puts the packets into frames using MAC addresses. At the receiving host the headers are removed as the data passes up the layers and the segments are reassembled in order.")
    ] },

  { id:"14.1e", code:"14.1.4", title:"HTTP and FTP",
    concept:
      "<p>Both are <b>application-layer</b> protocols.</p>" +
      tbl(["Protocol", "Purpose", "Notes"], [
        ["<b>HTTP</b> (hypertext transfer protocol)", "Transfers the <b>files that make up web pages</b> on the world wide web", "A <b>client/server</b> protocol: the browser sends a request, the web server responds. HTTPS adds encryption (Topic 17)."],
        ["<b>FTP</b> (file transfer protocol)", "Transfers <b>files</b> from one computer to another over a network", "Its only job is file transfer. Supports commands (rename, delete, change directory) and <b>anonymous FTP</b>. A user logs on with an ID and password."]]),
    example:
      "<p>A website designer uses <b>FTP</b> to upload new page files to the web server. A visitor then uses <b>HTTP</b> in their browser to download and display those pages.</p>",
    checks:[
      mc("Which protocol is used to transfer the files that make up a web page?", "HTTP", ["FTP", "SMTP", "IMAP"], "HTTP underpins the world wide web."),
      mc("Which protocol is used to upload or download files between computers, with commands such as rename and delete?", "FTP", ["HTTP", "POP3", "DNS"], "FTP's only task is the transfer of files over a network."),
      mc("A web designer connects to a remote server to rename a folder and delete an old image file, without logging in with a personal account. Which feature of FTP does this describe?", "Anonymous FTP", ["A client/server request", "MIME encoding", "A hop number"], "Anonymous FTP allows a user to connect and carry out file operations without needing a personal, password-protected account."),
      mc("Which statement correctly describes HTTP?", "It is a client/server protocol in which a browser sends a request and a web server responds", ["It is used exclusively to send files between two peers with no server involved", "It only operates at the transport layer of the TCP/IP stack", "It automatically encrypts all data sent between browser and server"], "HTTP follows a client/server model: the client (browser) requests files and the server responds; encryption is instead provided by HTTPS."),
      tx("State one difference between the purpose of HTTP and the purpose of FTP. [2]", [["http","web page","web pages","world wide web"],["ftp","file transfer","transfer files","transferring files"]], 2, "HTTP is used to transfer the files that make up web pages for display in a browser, whereas FTP's only purpose is the general transfer of files between computers over a network.")
    ] },

  { id:"14.1f", code:"14.1.4", title:"Email protocols: SMTP, POP3 and IMAP",
    concept:
      tbl(["Protocol", "Used for", "Details"], [
        ["<b>SMTP</b> (simple mail transfer protocol)", "<b>Sending</b> email (and transferring email between servers)", "A <b>push</b> protocol: the client opens a connection to the server and uploads the email. Text-based only; <b>MIME</b> is used to send attachments such as images and video."],
        ["<b>POP3</b> (post office protocol)", "<b>Receiving</b> email", "A <b>pull</b> protocol: the client connects, downloads new emails, then closes the connection. Emails are <b>deleted from the server</b> after download, so server and client are not kept in sync."],
        ["<b>IMAP</b> (internet message access protocol)", "<b>Receiving</b> email", "A pull protocol that keeps <b>server and client synchronised</b>: only a <b>copy</b> is downloaded; the original stays on the server until the user deletes it. Suits reading mail from several devices."]]),
    example:
      "<p>Sara sends an email from her laptop: her client uses <b>SMTP</b> to push it to her mail server, which passes it on to the recipient's server using SMTP. The recipient's phone collects it using <b>IMAP</b>, so the message is still available on his laptop too. If his client used <b>POP3</b> and downloaded it to the phone, it would be removed from the server.</p>",
    checks:[
      mc("Which protocol is used to <b>send</b> an email to a server?", "SMTP", ["POP3", "IMAP", "FTP"], "SMTP sends mail (push). POP3 and IMAP receive it (pull)."),
      mc("A student checks her email on her phone, tablet and laptop and expects to see the same messages still marked as read or unread on all three. Which receiving protocol supports this?", "IMAP", ["POP3", "SMTP", "FTP"], "IMAP keeps the client and server synchronised, downloading only a copy and leaving the original on the server, so several devices stay consistent."),
      mc("Which statement correctly describes SMTP?", "It is a push protocol used to send email and to transfer it between mail servers", ["It is a pull protocol used only to download email to a single device", "It deletes a message from the server as soon as it has been read", "It can only be used to send email, never between two servers"], "SMTP pushes outgoing mail from the client to its server, and is also used to relay mail between mail servers."),
      mc("A user downloads new email to his laptop using POP3, then later checks his phone. What does he find?", "The emails downloaded to the laptop are no longer available on the phone", ["The same emails are also waiting on the phone, since POP3 keeps devices synchronised", "The phone automatically converts to using IMAP instead", "Nothing changes, since POP3 never removes mail from the server"], "POP3 is a pull protocol that deletes emails from the server once they are downloaded, so a second device will not find them there."),
      mc("An email contains a short video as an attachment. SMTP is text-based. Which protocol extension allows the attachment to be sent?", "MIME", ["DNS", "HTTP", "IMAP"], "MIME (multi-purpose internet mail extension) allows media attachments to be sent with email.")
    ] },

  { id:"14.1g", code:"14.1.4", title:"BitTorrent and peer-to-peer file sharing",
    concept:
      "<p><b>BitTorrent</b> is a protocol for <b>peer-to-peer (P2P) file sharing</b>. Instead of downloading a whole file from one server, a <b>peer</b> (a client) downloads <b>pieces</b> of the file from many other peers at the same time.</p>" +
      "<ul><li>The sharer creates a small <b>torrent file</b> holding <b>metadata</b> about the file (names, sizes, tracker address, piece details). The file is split into equal-sized <b>pieces</b>.</li><li>A <b>tracker</b> is a central server that stores the details (IP addresses) of the peers in the <b>swarm</b>, so peers can find each other.</li><li>The <b>swarm</b> is the group of peers sharing the file.</li><li>A <b>seed</b> is a peer that has the complete file (or pieces) and makes it available to others.</li><li>A <b>leech</b> downloads much more than it uploads (share ratio below 1) and harms the swarm. A <b>lurker</b> downloads files but supplies no new content.</li></ul>" +
      "<p>As soon as a peer has a piece it can share it. Pieces arrive <b>out of order</b> and are put in the correct order by the protocol.</p>",
    example:
      "<p>Peer A shares a 20 MiB video. It creates a torrent file and the video is divided into twenty 1 MiB pieces. Peers B, C and D download the torrent, contact the tracker and receive different pieces from A and from each other. When B has all the pieces it becomes a <b>seed</b>.</p>" +
      "<p>Share ratio = data uploaded ÷ data downloaded. Ratio above 1 helps the swarm; below 1 hurts it.</p>" +
      "<p><b>Why use it?</b> Large files download faster, because the load is shared between many peers rather than one server. It is not used for sequential applications that need data in order.</p>",
    checks:[
      mc("In BitTorrent, what is a <b>tracker</b>?", "A central server holding details of the peers in the swarm", ["Any peer that already has the complete shared file", "A small metadata file describing the shared file", "A peer that only ever downloads pieces"], "The tracker lets peers find each other; the torrent file holds the metadata."),
      mc("What is the <b>swarm</b> in BitTorrent?", "The group of peers currently sharing a particular file", ["The small metadata file describing a shared file", "A single peer that has uploaded far more than it has downloaded", "The central server that lists every peer's IP address"], "The swarm is the collection of peers (seeds and leeches/downloaders) all sharing pieces of the same file."),
      mc("A peer has uploaded 9 GB and downloaded 3 GB of a shared file. What does its share ratio of 3 indicate about its effect on the swarm?", "Positive: it has contributed more to the swarm than it has taken", ["Negative: it is behaving like a leech", "No effect: only the tracker's activity matters", "It must already be the tracker for this file"], "Share ratio = uploaded ÷ downloaded = 3, which is above 1, meaning the peer has uploaded more than it downloaded, a positive contribution to the swarm."),
      mc("Why is BitTorrent generally unsuitable for an application that needs its data delivered strictly in order, such as a live video stream?", "Pieces of the file can arrive out of order from many different peers", ["BitTorrent can only transfer files smaller than 1 MB", "BitTorrent does not use a tracker to coordinate peers", "BitTorrent requires every peer to be a seed before starting"], "Since pieces are fetched simultaneously from multiple peers, they typically arrive out of sequence, which suits whole-file sharing but not strictly sequential real-time delivery."),
      tx("Describe how a file is shared using the BitTorrent protocol. [4]", [["torrent","metadata"],["pieces","split","divided","segments"],["tracker","central server"],["peers","swarm"],["seed","simultaneously","same time","different peers","many peers"]], 4, "The file is split into pieces and a torrent file with metadata is created. Peers get the torrent file and connect to the tracker, which lists the other peers in the swarm. They download different pieces from many peers at the same time, and share the pieces they have. A peer with the complete file becomes a seed.")
    ] },

  /* ===================== 14.2 Circuit and packet switching ===================== */
  { id:"14.2a", code:"14.2.1", title:"Circuit switching",
    concept:
      "<p><b>Circuit switching</b> sets up a <b>dedicated circuit (channel)</b> between sender and receiver for the whole duration of the communication. There are three stages: (1) the circuit is <b>established</b>; (2) the <b>data is transferred</b> (usually in both directions); (3) the connection is <b>terminated</b>.</p>" +
      tbl(["Benefits", "Drawbacks"], [
        ["The circuit is dedicated to this communication only", "Not flexible: the circuit is <b>tied up</b> even when idle and nobody else can use it"],
        ["The <b>whole bandwidth</b> is available", "Time is needed to <b>set up the circuit</b> before sending"],
        ["Data arrives <b>in order</b> and cannot get lost, since all data follows the same route", "If the line fails there is <b>no alternative route</b>"],
        ["Faster data transfer; works well for <b>real-time</b> applications", "Dedicated channels need a large bandwidth, which is wasted when idle"]]) +
      "<p><b>Where it is applicable:</b> public and private <b>telephone networks (PSTN)</b>, private data networks and real-time communication such as a voice or video call that needs a constant, reliable connection.</p>",
    example:
      "<p>A company rents a private line between two offices to carry video conferences. The <b>dedicated circuit</b> means sound and picture stay in step and there is no delay from reassembling packets.</p>",
    checks:[
      mc("In circuit switching, the data is sent ...", "along one dedicated route that lasts for the whole communication", ["as separate packets travelling by different routes", "to every router on the network at the same time", "only whenever the line happens to be idle"], "A dedicated circuit is established first and kept until the communication ends."),
      mc("Which stage happens <b>first</b> when circuit switching is used?", "The circuit between sender and receiver is established", ["Data is transferred between sender and receiver", "The connection is terminated", "Packets are reassembled in order"], "Circuit switching has three stages in order: the circuit is established, data is transferred, then the connection is terminated."),
      mc("A rural telephone exchange has only a limited number of physical lines available. Which is a consequence of using circuit switching for voice calls on this exchange?", "A dedicated line is unavailable to new callers until an existing call ends", ["Several calls can share a single line at the same time with no setup delay", "Call quality depends on which route each spoken word happens to take", "No time is needed to establish a connection before speaking"], "Because circuit switching reserves an entire dedicated circuit for one call, that line cannot be used for another call until the circuit is released, limiting capacity on a line-constrained exchange."),
      tx("Explain why circuit switching is preferred for a video conference. [3]", [["dedicated","single route","same route","one route"],["order","in sequence","synchronised","in step","no delay","no reassembl"],["bandwidth","real-time","real time","speed"]], 3, "A dedicated circuit gives the whole bandwidth, and all the data follows the same route so it arrives in order with no delay from reassembling packets, so the sound and video stay synchronised in real time.")
    ] },

  { id:"14.2b", code:"14.2.2", title:"Packet switching and the router",
    concept:
      "<p>In <b>packet switching</b> a message is broken into <b>packets</b> that are sent <b>independently</b> and may take <b>different routes</b>. The packets are <b>reassembled in the correct order</b> at the destination.</p>" +
      "<p>Each packet has a <b>header</b> containing, for example: the <b>IP address of the destination</b> (and source), a <b>sequence number</b> (to allow reassembly), the <b>number of packets</b>, a <b>hop number</b> (time to live) and a <b>checksum</b>.</p>" +
      "<p>A <b>router</b> is a device with connections to many other routers. Its function is to <b>decide where each packet goes next</b>: when a packet arrives, the router reads the header and compares it with its <b>routing table</b>, then forwards the packet to the next router on the best route.</p>",
    example:
      "<p>A web page is sent to a home computer as 40 packets. Each packet has the destination IP address and a sequence number 1 to 40. Routers send them along the least busy path, so packet 7 may arrive before packet 5. The home computer uses the sequence numbers to put them back in order, and the page is displayed.</p>" +
      "<p><b>Hop number:</b> a lost packet could circulate forever. A hop number in the header is decreased by 1 at every router. If it reaches 0 before the destination is reached, the next router <b>deletes</b> the packet.</p>" +
      "<p><b>Checksum:</b> calculated for each packet, added to the header and recalculated at the destination. If the values differ, the packet is re-sent.</p>",
    checks:[
      mc("What is the function of a router in packet switching?", "To decide the next router each packet is sent to, using the header and a routing table", ["To split the original message into separate packets", "To reassemble the packets back into the message", "To encrypt the contents of each packet"], "The router compares the destination in the packet header with its routing table and forwards the packet."),
      mc("A packet's checksum, recalculated at the destination, does not match the checksum stored in its header. What does this indicate, and what usually happens?", "The packet has been corrupted in transit, so it is re-sent", ["The packet's hop number has reached zero, so it is deleted", "The packet arrived out of sequence, so it waits to be reassembled", "The packet was routed by the wrong protocol, so it is encrypted"], "A mismatch between the recalculated and stored checksum shows the packet's contents were altered in transit; this is detected as an error and the packet is typically re-sent."),
      mc("What is the purpose of the <b>sequence number</b> in a packet header?", "To allow the packets to be reassembled in the correct order", ["To count the number of routers already passed", "To identify the sender's unique MAC address", "To encrypt the contents of the packet"], "Packets can arrive out of order, so the sequence number puts them back in order."),
      mc("A large video file is sent from a server to a home computer using packet switching. One router on the usual route becomes extremely congested. What is most likely to happen?", "Some packets are sent via an alternative route to avoid the congested router", ["The whole transfer is cancelled and must be restarted from the application layer", "A new dedicated circuit is automatically established instead", "All the packets are permanently lost and the file cannot be delivered"], "A key feature of packet switching is that individual packets can be re-routed around a busy or faulty router, rather than being tied to a single fixed path."),
      tx("Explain how packet switching is used to send a web page from a web server to a home computer. [4]", [["split","divided","broken","packets"],["header","destination","ip address"],["router","routing table"],["different route","different path","independently","each packet"],["reassembl","correct order","sequence number"]], 4, "The page is split into packets. Each packet has a header with the destination IP address and a sequence number. Routers check the header against the routing table to forward each packet to the next router. Each packet may take a different route, and the home computer reassembles the packets in the correct order.")
    ] },

  { id:"14.2c", code:"14.2.2", title:"Benefits and drawbacks of packet switching",
    concept:
      tbl(["Benefits", "Drawbacks"], [
        ["No dedicated line is tied up: the <b>bandwidth is shared</b> and used efficiently", "Packets can arrive in a different order and <b>must be reassembled</b>, causing a delay"],
        ["Faulty or busy lines can be avoided by <b>re-routing</b> packets", "A lost packet must be <b>re-sent</b>, wasting time"],
        ["Easy to <b>expand</b>; high data transmission rates are possible", "<b>Not suited to real-time data</b> such as video calls (delays, drop-out, picture and sound out of step)"],
        ["Cheaper: charged for the data / time used, not for the distance and duration of a dedicated circuit", "More complex protocols; needs <b>large amounts of RAM</b> to buffer and reassemble packets"]]),
    example:
      "<p>A video call over VoIP uses packet switching. Packets take different routes and arrive at different times, so the picture may freeze, the sound may be out of step with the video and quality can be reduced. A dedicated circuit (circuit switching) would avoid this.</p>",
    checks:[
      mc("Which is a benefit of packet switching?", "If a line is faulty, packets can be sent by another route", ["Packets always arrive in the correct order", "The whole bandwidth is reserved for one user", "No reassembly is needed"], "Packets can be re-routed around failed or busy lines."),
      mc("Why is packet switching usually <b>cheaper</b> for the user than circuit switching?", "The user is charged for the data or time actually used, rather than for a dedicated connection", ["Packet-switched networks never need any additional hardware", "Only one single packet is ever sent per communication", "Packet switching never requires any routers to be installed"], "Packet switching shares the available bandwidth and charges for actual usage, rather than reserving a whole circuit for the duration of the call as in circuit switching, which is more expensive."),
      mc("Why does packet switching generally need large amounts of RAM at the receiving device?", "Packets must be buffered and held while they are reassembled into the correct order", ["RAM is needed to physically establish the dedicated circuit", "RAM is used to store the routing table on the home computer", "RAM is required to generate the hop number for each packet"], "Because packets can arrive out of order and at different times, the receiving device needs memory to buffer them until they can all be reassembled correctly."),
      mc("Which statement is true of <b>circuit switching</b> only?", "A dedicated path is used for the whole communication", ["Bandwidth is shared with other data", "Each packet may use a different route", "Packets are reassembled at the destination"], "Dedicated circuit = circuit switching. The other statements describe packet switching.")
    ] }

  ];

  var TEST = {
    mcq:[
      mc("Which TCP/IP layer contains the programs that exchange data, such as a web browser?", "Application", ["Transport", "Internet", "Link"], "The application layer is the top layer, where user programs and their protocols work."),
      mc("Which protocol is used to receive email while keeping the server and client synchronised?", "IMAP", ["SMTP", "POP3", "FTP"], "IMAP leaves the original on the server and keeps both in step."),
      mc("What does a BitTorrent <b>tracker</b> store?", "Details of the peers in the swarm", ["The whole file", "The pieces in order", "Encryption keys"], "The tracker is a central server that lists the peers so they can find each other."),
      mc("Which layer of the TCP/IP suite puts IP packets into frames?", "Link", ["Internet", "Transport", "Application"], "The link layer encapsulates packets into frames."),
      mc("Which is a feature of packet switching?", "Each packet can take a different route to the destination", ["A dedicated circuit is set up first", "Packets always arrive in order", "All the bandwidth is reserved"], "Packets are routed independently."),
      mc("A packet's hop number reaches 0 before it reaches its destination. What happens?", "The next router deletes it", ["It is returned to the sender", "It is sent by a dedicated circuit", "It is encrypted"], "Hopping stops lost packets clogging the network."),
      mc("Why does TCP use acknowledgements?", "So lost or corrupted packets can be detected and re-sent", ["To encrypt each packet", "To find the IP address of the host", "To compress the data"], "Positive acknowledgement with re-transmission."),
      mc("Which application suits circuit switching best?", "A real-time voice call", ["Downloading a large file", "Sending an email", "Loading a web page"], "Real-time communication benefits from a dedicated, ordered, constant connection.")
    ],
    typed:[
      { q:"Draw or describe the four layers of the TCP/IP protocol suite in order, starting with the highest layer. [4]", groups:[["application"],["transport"],["internet","network layer"],["link","data-link","network access"]], need:4, model:"Application, Transport, Internet, Link." },
      { q:"Describe the difference between circuit switching and packet switching. [3]", groups:[["dedicated","single route","same route","one route"],["packets","split","broken"],["different route","different paths","independently","each packet"],["reassembl","order","sequence"]], need:3, model:"In circuit switching a dedicated circuit is set up and all the data follows the same single route for the whole communication. In packet switching the message is split into packets, each packet may take a different route, and the packets are reassembled in order at the destination." },
      { q:"Explain the difference between the POP3 and IMAP protocols. [2]", groups:[["pop3","pop"],["delete","removed","download","pull"],["imap"],["synchronis","synchron","copy","remains on the server","stay on the server","stays on the server"]], need:2, model:"POP3 downloads emails to the client and deletes them from the server so the two are not kept in step. IMAP keeps the server and client synchronised: only a copy is downloaded and the original stays on the server until the user deletes it." }
    ]
  };

  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat(LESSONS);
  (root.ILEARN_TESTS = root.ILEARN_TESTS || {})[14] = TEST;
})(typeof window !== "undefined" ? window : this);

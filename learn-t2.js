/* iLearn topic 2: Data transmission (Cambridge IGCSE Computer Science 0478) */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx;
  var LESSONS = [

  // ---------- 2.1 Types and methods of data transmission ----------
  { id:"2.1.1a", code:"2.1.1", title:"The structure of a data packet",
    concept:
      "<p>A file can be very large. It cannot be sent all at once, so the data is broken down into small units called <b>packets</b>.</p>" +
      "<p>Every packet has <b>three parts</b>:</p>" +
      "<ul><li><b>Packet header</b>: information about the packet and where it is going. It holds the <b>destination address</b> (usually an IP address), the <b>packet number</b> and the <b>originator's address</b> (the IP address of the sender).</li>" +
      "<li><b>Payload</b>: the <b>actual data</b> from the file that is being sent.</li>" +
      "<li><b>Trailer</b> (footer): marks the <b>end of the packet</b> and holds the data for any <b>error detection</b> method being used.</li></ul>" +
      "<p>The <b>packet number</b> matters because packets can arrive out of order. The receiving device uses the numbers to put the packets back into the right order and rebuild the file.</p>",
    example:
      "<p>You email a photo. The photo is split into many packets. One of them looks like this:</p>" +
      "<table class='ln-table'><tr><th colspan='3'>Header</th><th>Payload</th><th>Trailer</th></tr><tr><td>Destination: 192.168.1.20</td><td>Packet no. 7</td><td>From: 192.168.1.5</td><td>A small piece of the photo</td><td>End marker + error check data</td></tr></table>" +
      "<p>If packets 6 and 7 arrive in the order 7, 6, the packet numbers tell the receiver to swap them back.</p>",
    checks:[
      mc("Which part of a data packet marks the end of the packet and can hold error-detection data?", "The trailer", ["The payload","The packet header","The originator's address"], "The trailer marks the end of the packet and holds data for any error-detection method being used."),
      mc("A video call sends data in small units across the internet. What is the general name given to these units?", "Packets", ["Protocols","Pixels","Bytes"], "A large amount of data is broken down into small units called packets before it is transmitted."),
      mc("Why does every packet need a packet number in its header?", "So the receiving device can reorder packets that arrive out of sequence", ["So the packet can be compressed before it is sent","So the router can encrypt the packet automatically","So the payload can be split into smaller packets"], "Packets can arrive out of order, so the packet number lets the receiver rebuild the file in the correct order."),
      mc("A file is split into 10 packets to be sent across a network. Which of these is held in the payload of each packet?", "A portion of the actual file data", ["The destination IP address","The packet's position number","The end-of-packet marker"], "The payload carries the actual data being sent. Addresses and the packet number are held in the header, and the end marker is in the trailer."),
      tx("Name two items of information found in the trailer of a data packet.", [["end","marker","finish","last packet"],["error","detection","check"]], 2, "Any two of: a marker showing the end of the packet; data used for an error-detection method.")
    ] },

  { id:"2.1.1b", code:"2.1.1", title:"Packet switching",
    concept:
      "<p><b>Packet switching</b> is a method of sending packets across a network. Each packet is sent <b>individually</b> and each packet may take a <b>different pathway</b> to the destination.</p>" +
      "<p>A <b>router</b> controls this. When a packet reaches a router, the router reads the <b>destination address</b> in the header and decides which pathway to send the packet along next. This repeats at every router until the packet reaches the destination.</p>" +
      "<p>Because packets travel different routes, they often <b>arrive out of order</b>. When all packets have arrived, the receiving device uses the <b>packet numbers</b> to <b>reorder</b> them and recreate the file.</p>",
    example:
      "<p>Five packets go from device A to device B through routers 1 to 5.</p>" +
      "<ul><li>Packet 1: Router 1 &rarr; Router 2</li><li>Packet 2: Router 1 &rarr; Router 4 &rarr; Router 5</li><li>Packet 3: Router 1 &rarr; Router 3 &rarr; Router 2</li></ul>" +
      "<p>Packet 2 might arrive after packet 3, because its route was different. Device B waits for all five packets, then uses the packet numbers (1 to 5) to put them in order.</p>",
    checks:[
      mc("In packet switching, why might two packets from the same file take different routes to their destination?", "Routers choose a pathway for each packet individually, based on the destination address", ["Each packet is given a different destination address","The trailer of each packet forces a specific route","The sending device always alternates between two fixed routes"], "Each packet is routed independently, so routers may send different packets of the same file along different pathways."),
      mc("A router receives a packet. What does it read in order to decide the next pathway?", "The destination address in the packet header", ["The payload of the packet","The packet's trailer","The originator's address only"], "The router reads the destination address in the header to decide which pathway to send the packet along next."),
      mc("Six packets are sent using packet switching and arrive in the order 1, 3, 2, 6, 4, 5. What must the receiving device do before it can rebuild the file?", "Use the packet numbers to put the packets into the order 1, 2, 3, 4, 5, 6", ["Resend all six packets in a single new packet","Discard every packet that did not arrive first","Convert every packet into hexadecimal before reassembling them"], "The receiving device uses the packet numbers in each header to reorder the packets correctly."),
      mc("Which of these is an advantage of packet switching compared with sending a whole file as one single unit?", "If one pathway is busy or fails, packets can still be routed around it", ["All packets are guaranteed to arrive in the correct order already","It removes the need for a packet header on each packet","It means no error-checking is ever required"], "Because each packet can take a different pathway, packet switching can route around a busy or failed connection.")
    ] },

  { id:"2.1.2a", code:"2.1.2", title:"Serial and parallel transmission",
    concept:
      "<p>These two methods describe <b>how many wires</b> are used and <b>how many bits</b> are sent at a time.</p>" +
      "<table class='ln-table'><tr><th></th><th>Serial</th><th>Parallel</th></tr>" +
      "<tr><th>Wires</th><td>One wire</td><td>Several wires</td></tr>" +
      "<tr><th>Bits at a time</th><td>One bit at a time</td><td>Several bits at the same time</td></tr>" +
      "<tr><th>Speed</th><td>Slower</td><td>Faster</td></tr>" +
      "<tr><th>Bits arrive in order?</th><td>Yes, so little skewing</td><td>Not always, so more risk of <b>skew</b> (bits out of order)</td></tr>" +
      "<tr><th>Interference / errors</th><td>Less chance</td><td>More chance</td></tr>" +
      "<tr><th>Cable cost</th><td>Cheaper</td><td>More expensive</td></tr>" +
      "<tr><th>Best distance</th><td>Long distances</td><td>Short distances (about 5 m)</td></tr></table>",
    example:
      "<p>A computer sends data to a printer 2 metres away, and speed matters: <b>parallel</b> is suitable because the distance is short and it is faster.</p>" +
      "<p>A computer sends data to a server 100 metres away and the data must be accurate: <b>serial</b> is suitable because it has less chance of skew and interference over longer distances.</p>",
    checks:[
      mc("Which statement describes parallel data transmission?", "Several bits travel at the same time along several wires", ["One bit travels at a time along a single wire","Data travels in one direction only","Data can be sent and received at the same time"], "Parallel transmission uses several wires so several bits can travel together at the same time."),
      mc("A graphics card is connected to a monitor using a cable 1.5 metres long, and high speed is important. Which method of transmission is most suitable?", "Parallel, because the distance is short and several bits can travel at once", ["Serial, because it is always faster than parallel over any distance","Parallel, because it reduces the risk of skew over long distances","Serial, because several wires carry the bits together"], "Over a short distance, parallel transmission is suitable because it is faster, sending several bits along several wires at once."),
      mc("What is meant by 'skew' in data transmission?", "Bits sent at the same time arrive at slightly different times and so are no longer in step", ["A bit is permanently lost during transmission","Two devices use different number systems","The cable used is the wrong physical shape"], "Skew happens in parallel transmission when bits travelling down different wires arrive at slightly different times."),
      mc("Why is serial transmission generally cheaper than parallel transmission?", "It needs only one wire instead of several", ["It does not need a packet header or trailer","It never requires any error checking","It transmits data more slowly, so less equipment is used"], "Serial transmission uses a single wire, whereas parallel transmission needs several wires, which costs more.")
    ] },

  { id:"2.1.2b", code:"2.1.2", title:"Simplex, half-duplex and full-duplex",
    concept:
      "<p>These three methods describe the <b>direction</b> data can travel.</p>" +
      "<ul><li><b>Simplex</b>: data travels in <b>one direction only</b>. Example: a keyboard sending key presses to a computer.</li>" +
      "<li><b>Half-duplex</b>: data can travel in <b>both directions, but only one direction at a time</b>. Example: a walkie-talkie, or a Wi-Fi connection.</li>" +
      "<li><b>Full-duplex</b>: data can travel in <b>both directions at the same time</b>. Example: a telephone call.</li></ul>" +
      "<p>A connection always has <b>both</b> kinds of description. It is either serial or parallel, <b>and</b> simplex, half-duplex or full-duplex. For example: a <i>serial simplex</i> connection or a <i>parallel half-duplex</i> connection.</p>",
    example:
      "<table class='ln-table'><tr><th>Device pair</th><th>Direction needed</th><th>Method</th></tr>" +
      "<tr><td>Keyboard &rarr; computer</td><td>One way only</td><td>Simplex</td></tr>" +
      "<tr><td>Two walkie-talkies</td><td>Both ways, taking turns</td><td>Half-duplex</td></tr>" +
      "<tr><td>Phone call</td><td>Both ways, together</td><td>Full-duplex</td></tr></table>",
    checks:[
      mc("A security camera continuously sends video to a monitoring station, and the station never sends data back to the camera. Which method describes this?", "Simplex", ["Half-duplex","Full-duplex","Parallel"], "Data only ever travels in one direction, from the camera to the station, so this is simplex transmission."),
      mc("Two taxi drivers use radios where only one person can talk at a time, taking turns. Which method is this?", "Half-duplex", ["Simplex","Full-duplex","Serial"], "Both directions are possible, but not at the same time, which is half-duplex."),
      mc("Which of these is an example of full-duplex transmission?", "A video call, where both people can speak and be heard at the same time", ["A television broadcast, sent from the studio to viewers' homes","A printer, which only ever receives data from a computer","Two people using walkie-talkies, taking turns to speak"], "Full-duplex allows data in both directions at the same time, as in a video call."),
      mc("What is the key difference between half-duplex and full-duplex transmission?", "Half-duplex allows data in both directions but not at the same time; full-duplex allows both directions simultaneously", ["Half-duplex uses two wires and full-duplex uses one wire","Half-duplex is always serial and full-duplex is always parallel","Half-duplex can only send data one way, like simplex"], "Both allow two-way communication, but only full-duplex allows both directions to happen at the same moment.")
    ] },

  { id:"2.1.2c", code:"2.1.2", title:"Choosing a transmission method for a scenario",
    concept:
      "<p>In the exam you are given a scenario and must <b>choose</b> a method and <b>explain why</b>. Use this plan:</p>" +
      "<ol style='margin:0 0 12px 20px;padding:0'><li><b>Distance</b>: short (about 5 m or less) &rarr; parallel is possible; long &rarr; serial.</li>" +
      "<li><b>Accuracy</b> is vital &rarr; serial (less skew and interference).</li>" +
      "<li><b>Speed</b> is vital over a short distance &rarr; parallel.</li>" +
      "<li><b>Direction</b>: one way &rarr; simplex; both ways, taking turns &rarr; half-duplex; both ways at the same time &rarr; full-duplex.</li></ol>" +
      "<p>Always give <b>both</b> parts of the answer (serial/parallel <b>and</b> the duplex type), and a reason linked to the scenario for each.</p>",
    example:
      "<p><b>Scenario:</b> A company file server is 500 m from the office. Staff send and retrieve files at the same time, and the files must be accurate.</p>" +
      "<ul><li><b>Serial</b>: the distance is long and accuracy is vital, so less skew and interference.</li><li><b>Full-duplex</b>: files must be sent and received at the same time.</li></ul>" +
      "<p>Answer: <b>serial full-duplex</b>.</p>",
    checks:[
      mc("A factory sensor sends readings to a computer 2 metres away. Speed is more important than cable cost, and data only ever travels from the sensor to the computer. Which combination is most suitable?", "Parallel simplex", ["Serial full-duplex","Parallel full-duplex","Serial simplex"], "The short distance and need for speed suggest parallel; data travelling one way only is simplex."),
      mc("A help desk and a customer need to speak to each other at the same time over a connection 50 km long, and accuracy matters. Which combination is most suitable?", "Serial full-duplex", ["Parallel full-duplex","Serial simplex","Parallel half-duplex"], "The long distance and need for accuracy suggest serial; both people speaking at once needs full-duplex."),
      mc("Why would parallel transmission not normally be chosen for a connection that is several hundred metres long?", "The risk of skew and interference is too high over that distance", ["Parallel transmission cannot send more than one bit in total","Parallel cables are not able to carry a trailer or header","Parallel transmission can only be used with wireless connections"], "Over long distances, parallel transmission is more likely to suffer from skew and interference, so serial is preferred."),
      tx("A factory robot 4 metres from its controller must receive instructions very quickly, and never needs to send any data back. Which transmission method and which direction method should be used, and why?", [["parallel"],["simplex"],["short","4 m","close","near"],["one way","one direction","never sends back","only one direction"]], 3, "Parallel simplex. Parallel is used because the distance is short and speed matters. Simplex is used because data only ever travels from the controller to the robot.")
    ] },

  { id:"2.1.3", code:"2.1.3", title:"The USB interface",
    concept:
      "<p><b>USB</b> (universal serial bus) is an <b>industry standard</b> for connecting devices. The USB <b>interface</b> includes the USB port, USB cable, USB connection and USB device.</p>" +
      "<p>A USB connection uses <b>serial</b> data transmission, but it is a special, <b>high-speed</b> type of serial connection.</p>" +
      "<table class='ln-table'><tr><th>Advantages</th><th>Disadvantages</th></tr>" +
      "<tr><td>The plug fits the port only one way, so few connection errors</td><td>Cable length is limited (about 5 m)</td></tr>" +
      "<tr><td>Fast data transfer</td><td>Slower than some other connections, such as ethernet</td></tr>" +
      "<tr><td>Universal standard: found on many devices</td><td></td></tr>" +
      "<tr><td>Device is detected automatically; drivers install the first time</td><td></td></tr>" +
      "<tr><td>Can power or charge a device</td><td></td></tr></table>",
    example:
      "<p>You plug a memory stick into a laptop. The laptop <b>detects it automatically</b>, installs a driver the first time, and transfers files using a <b>serial</b> connection. A phone plugged in with a USB cable can transfer files <b>and</b> charge at the same time.</p>",
    checks:[
      mc("Which statement about the USB interface is correct?", "It uses a special, high-speed form of serial transmission", ["It uses parallel transmission to achieve high speeds","It can only transmit data over distances greater than 5 metres","It requires a different driver to be installed every time the device is connected"], "USB is a high-speed, standardised form of serial data transmission."),
      mc("Which of these is a disadvantage of the USB interface?", "The length of a USB cable is limited to about 5 metres", ["The USB connector can be inserted the wrong way round","USB devices are not detected automatically by the computer","USB cannot be used to charge a connected device"], "USB cable length is limited to about 5 metres, unlike the advantages of automatic detection and one-way plugs."),
      mc("A user plugs an external hard drive into a laptop's USB port for the first time. What happens?", "The laptop detects the device automatically and installs a driver", ["The user must manually configure the parallel port settings","The laptop immediately encrypts all data on the drive","The hard drive is automatically partitioned into packets"], "USB devices are detected automatically, and a driver is installed the first time the device is connected."),
      tx("State two advantages of using USB to connect a device to a computer, other than its data transfer speed.", [["automatic","detected","plug and play"],["one way","fits one way","cannot be inserted wrong"],["universal","standard","widely used","many devices"],["power","charge"]], 2, "Any two of: devices are detected automatically; the plug fits only one way so there are few connection errors; it is a universal standard found on many devices; it can power or charge a device.")
    ] },

  // ---------- 2.2 Methods of error detection ----------
  { id:"2.2.1", code:"2.2.1", title:"Why errors happen in transmission",
    concept:
      "<p>Data transmission is not perfect. <b>Interference</b> (for example electromagnetic interference) can cause errors, so data can be:</p>" +
      "<ul><li><b>lost</b> (some data does not arrive),</li><li><b>gained</b> (extra data appears),</li><li><b>changed</b> (a 0 becomes a 1 or the other way round).</li></ul>" +
      "<p>Errors can also happen when data is <b>entered</b> by a person, for example a typing mistake.</p>" +
      "<p>Accuracy matters: a wrong password, address or order can stop a person from logging in, getting their post or receiving what they ordered. So we need ways to <b>detect</b> errors after transmission: <b>parity check, checksum, echo check</b> (and ARQ to resend data).</p>",
    example:
      "<p>The byte <code>01000001</code> (the letter A) is sent. Interference flips one bit and the receiver gets <code>01000101</code>. This is a letter E, so a program would show the wrong character. Without an error check, nobody would know.</p>",
    checks:[
      mc("Which of these is a cause of errors during data transmission?", "Electromagnetic interference affecting the signal", ["The data being converted to binary before it is sent","The packet containing a packet number","The use of a positive acknowledgement"], "Interference, such as electromagnetic interference, can cause data to be lost, gained or changed during transmission."),
      mc("A customer's order is transmitted to an online shop, but interference changes some of the data. Which outcome is most likely?", "The shop receives the wrong details, such as an incorrect item or address", ["The order is automatically compressed, so it arrives faster","The order is automatically encrypted for extra security","The order is converted into hexadecimal before delivery"], "Changed data could give the shop a wrong item, address or quantity, which is why errors must be detected."),
      mc("Which of these best describes data being 'gained' during transmission?", "Extra data appears that was not part of the original message", ["Some of the original data fails to arrive","A 0 changes to a 1 in the message","The data arrives in the wrong order"], "Gained data means extra bits appear in the message that were never sent."),
      mc("Why is it important for a business to detect errors in data received from customers?", "Incorrect data, such as a wrong address, could cause real problems", ["Detecting errors makes the transmission faster","Detecting errors removes the need for encryption","Detecting errors compresses the file automatically"], "Wrong data, such as an incorrect address, can cause real problems, so errors must be detected after transmission.")
    ] },

  { id:"2.2.2a", code:"2.2.2", title:"Parity check (odd and even)",
    concept:
      "<p>A <b>parity check</b> adds one extra bit, the <b>parity bit</b>, to each byte. Each byte has <b>7 bits of data</b> plus <b>1 parity bit</b> (normally the first or last bit).</p>" +
      "<ol style='margin:0 0 12px 20px;padding:0'><li>The sender and receiver agree on <b>odd</b> or <b>even</b> parity.</li><li>The sender counts the 1s in the 7 data bits.</li><li>The parity bit is set so that the <b>total number of 1s</b> in the byte is <b>even</b> (even parity) or <b>odd</b> (odd parity).</li><li>After transmission the receiver counts the 1s in each byte. If the total is <b>wrong</b>, an error is detected.</li></ol>" +
      "<p><b>Limit:</b> if <b>two bits</b> change, the number of 1s may still be correct, so the error is <b>not</b> detected. A parity check also cannot say <i>which</i> bit is wrong.</p>",
    example:
      "<p><b>Even parity</b>, data bits <code>1101001</code>: there are four 1s (already even), so the parity bit is <b>0</b>. The byte sent is <code>01101001</code>.</p>" +
      "<p><b>Odd parity</b>, data bits <code>0110101</code>: there are four 1s (even), so the parity bit must be <b>1</b> to make five. The byte sent is <code>10110101</code>.</p>" +
      "<p>The receiver (even parity) gets <code>10110110</code>. It has five 1s, which is odd, so an <b>error is detected</b>.</p>",
    checks:[
      mc("Even parity is used. What parity bit should be added to the 7 data bits 1001101?", "0", ["1","2","No parity bit is needed"], "1001101 has four 1s, which is already even, so a parity bit of 0 keeps the total even."),
      mc("Odd parity is used. What parity bit should be added to the 7 data bits 1110000?", "0", ["1","2","It cannot be determined"], "1110000 has three 1s, which is already odd, so a parity bit of 0 keeps the total odd."),
      mc("A receiver uses even parity. Which of these received bytes indicates an error has occurred?", "10111001", ["11010001","00110011","11111111"], "10111001 has five 1s, which is odd, but even parity was agreed, so an error is detected. The other bytes each have four or eight 1s, which are even."),
      mc("What is a limitation of a simple parity check?", "It cannot detect an error if exactly two bits in the byte have changed", ["It cannot be used with odd parity, only even parity","It can only be used for text data, not binary numbers","It requires the whole file to be resent for every byte received"], "If two bits change, the total count of 1s can still match the agreed parity, so the error goes undetected.")
    ] },

  { id:"2.2.2b", code:"2.2.2", title:"Checksum and echo check",
    concept:
      "<p><b>Checksum</b></p>" +
      "<ul><li>A value is <b>calculated from the data</b> (using a method such as modulus 11) <b>before</b> it is sent.</li><li>The checksum is sent <b>with</b> the data.</li><li>After transmission the receiver <b>recalculates</b> the checksum from the data it received.</li><li>If the two values <b>match</b>, no error. If they <b>do not match</b>, an error has occurred.</li></ul>" +
      "<p><b>Echo check</b></p>" +
      "<ul><li>The sender transmits the data.</li><li>The receiver <b>sends a copy of the received data back</b> to the sender.</li><li>The sender <b>compares</b> the returned copy with the original. If they match, no error; if not, an error is detected.</li></ul>" +
      "<p><b>Weakness of the echo check:</b> if the copies do not match, the error may have happened on the <b>way back</b>, so the original data may have arrived correctly.</p>",
    example:
      "<table class='ln-table'><tr><th>Method</th><th>What is compared?</th></tr>" +
      "<tr><td>Parity check</td><td>Number of 1s in each byte (odd or even)</td></tr>" +
      "<tr><td>Checksum</td><td>A calculated value before and after transmission</td></tr>" +
      "<tr><td>Echo check</td><td>The data sent and the copy sent back</td></tr></table>",
    checks:[
      mc("A checksum is sent along with a block of data. What does the receiver do with it?", "Recalculates the checksum from the received data and compares it with the one that was sent", ["Uses it as a private key to decrypt the data","Sends it back to the sender unchanged, as an echo","Uses it to work out which pathway the data should take"], "The receiver recalculates the checksum from the data it received; a mismatch with the sent checksum reveals an error."),
      mc("In an echo check, what is compared by the sender?", "The data it originally sent and the copy returned by the receiver", ["Two checksums calculated at different times","The parity bits of two different bytes","The sender's public key and private key"], "The sender compares the original data with the copy the receiver echoes back."),
      mc("An echo check shows a mismatch between the two copies of the data. What is a weakness of this result?", "The error may have occurred on the return journey, so the original data might actually be correct", ["It proves the data was definitely corrupted during encryption","It proves that a parity error has also occurred","It means the checksum method must be used instead"], "A mismatch could be caused by an error on the way back to the sender, so the data received by the receiver may actually have been correct."),
      mc("Which error-detection method involves the receiver sending the received data back to the sender for comparison?", "Echo check", ["Checksum","Parity check","Check digit"], "An echo check works by the receiver returning a copy of the data for the sender to compare with the original.")
    ] },

  { id:"2.2.2c", code:"2.2.2", title:"Parity block check",
    concept:
      "<p>A plain parity check on one byte can tell you <b>that</b> an error has happened, but not <b>which</b> bit is wrong. A <b>parity block check</b> fixes this by checking a <b>whole block of bytes</b> at once, in two directions.</p>" +
      "<ol style='margin:0 0 12px 20px;padding:0'><li>Several bytes are written one under another, so they form <b>rows and columns</b>.</li><li>A <b>parity bit</b> is added to the end of <b>each row</b> (a byte), exactly as in a normal parity check.</li><li>A further <b>parity bit is added to each column</b> (working down through all the rows, including the row-parity column). These column parity bits form one extra row: the <b>parity block</b>.</li><li>The whole block, including the extra row and column, is transmitted.</li></ol>" +
      "<p>The receiver recalculates every row's parity <b>and</b> every column's parity.</p>" +
      "<ul><li>If they are all correct, <b>no error</b> is detected.</li><li>If <b>exactly one row and one column</b> show the wrong parity, the <b>single bit where they cross</b> must be the one that changed &mdash; so it can even be <b>corrected</b> by flipping it back, without resending any data.</li><li>If more than one row or column is wrong, an error is still <b>detected</b>, but it is no longer possible to tell exactly which bits changed.</li></ul>",
    example:
      "<p>Three 7-bit bytes are sent with even parity, arranged as a block:</p>" +
      "<pre class='ln-pre'>1 1 0 0 1 0 1 | 0\n0 1 1 1 0 1 0 | 0\n1 0 0 1 1 1 1 | 1\n---------------+--\n0 0 1 0 0 0 0 | 1</pre>" +
      "<p>(Each row's last bit is that row's own parity bit. The bottom row is the parity of each column.)</p>" +
      "<p>Suppose one bit in row 2, column 3 is damaged in transit. Row 2's parity is now wrong, and column 3's parity is now wrong &mdash; but every other row and column is still correct. The receiver knows the error must be at row 2, column 3, and can fix it.</p>",
    checks:[
      mc("In a parity block check, a single bit is found to be corrupted. How is this known?", "Exactly one row and exactly one column fail their parity check", ["Every row in the block fails its parity check","The checksum for the whole block no longer matches","The trailer reports which bit changed"], "A single corrupted bit causes exactly one row's parity and one column's parity to be wrong at the same time."),
      mc("Which of these is true of a parity block check but not of a single-byte parity check?", "It can identify, and so correct, which individual bit has changed", ["It uses a different number of bits, odd or even, for every row","It cannot detect any errors at all","It requires the data to be encrypted first"], "By adding column parity as well as row parity, a parity block check can pinpoint and correct a single changed bit."),
      mc("In a parity block check, two rows and two columns all show incorrect parity. What can the receiver conclude?", "An error has been detected, but the exact bit(s) that changed cannot be identified", ["The exact two bits that changed can always be identified and corrected","No error has actually occurred","The block must have been sent using asymmetric encryption"], "With more than one row and column disagreeing, the error is still detected, but which bits changed can no longer be pinpointed exactly."),
      mc("How is the extra row of parity bits in a parity block check produced?", "By calculating a parity bit down each column of the block", ["By calculating a checksum for the entire block","By copying the parity bit of the first row into every other row","By encrypting the final row of data"], "A parity bit is worked out for each column, working down through all the rows, forming the extra row called the parity block.")
    ] },

  { id:"2.2.3", code:"2.2.3", title:"Check digits",
    concept:
      "<p>A <b>check digit</b> detects errors when data is <b>entered</b>, either typed by a person or read automatically (for example a barcode scanner).</p>" +
      "<ol style='margin:0 0 12px 20px;padding:0'><li>The check digit is <b>calculated from the other digits</b> of the number (for example a barcode or ISBN) and stored as part of it.</li><li>When the number is entered, the check digit is <b>recalculated</b> from the digits entered.</li><li>If it <b>matches</b>, the data is probably correct. If it <b>does not match</b>, the data was entered incorrectly.</li></ol>" +
      "<p>Examples: the last digit of an <b>ISBN</b> and of a <b>barcode</b> number.</p>" +
      "<p><b>Do not confuse</b>: a <b>check digit</b> checks <b>data entry</b>; a <b>checksum</b> checks <b>data transmission</b>.</p>",
    example:
      "<p>A shop scanner reads a barcode but the label is scratched, so one digit is read wrongly. The scanner recalculates the check digit from the digits it read. It does not match the printed check digit, so the till refuses the item and asks for the barcode to be scanned again.</p>",
    checks:[
      mc("A check digit is most useful for detecting errors in which of these situations?", "A barcode being scanned at a supermarket checkout", ["A video file being streamed to a smart TV","A file being compressed before it is emailed","A password being transmitted using asymmetric encryption"], "Check digits detect errors made when data is entered or scanned, such as a barcode at a checkout."),
      mc("How is a check digit produced?", "It is calculated from the other digits in the number", ["It is chosen at random when the number is created","It is generated by XOR-ing the two halves of the number's binary form","It is copied from the parity bit of the first digit"], "A check digit is calculated from the other digits in the number, then stored as part of it."),
      mc("A librarian types an ISBN into a system, but mistypes one digit. What is most likely to happen?", "The recalculated check digit will not match the stored check digit, so an error is flagged", ["The error will be automatically corrected using ARQ","The checksum for the entire catalogue will be recalculated","The ISBN will be encrypted before the error is found"], "Recalculating the check digit from the digits typed will not match the original, flagging that an error has been made."),
      mc("What is the main difference between a check digit and a checksum?", "A check digit checks data entry; a checksum checks data transmission", ["A check digit only works with text data, while a checksum only works with numbers","A checksum can only detect errors, while a check digit can correct them","A check digit is sent in the trailer, while a checksum is sent in the header"], "Check digits are used to detect errors when data is entered or scanned; checksums are used to detect errors during transmission.")
    ] },

  { id:"2.2.4", code:"2.2.4", title:"Automatic repeat request (ARQ)",
    concept:
      "<p>When an error is found, the data must usually be sent again. <b>ARQ</b> (automatic repeat request) uses <b>acknowledgements</b> and a <b>timeout</b> to do this.</p>" +
      "<p><b>Positive acknowledgement</b></p>" +
      "<ul><li>The sender sends a packet.</li><li>The receiver checks it. If it is error free, it sends back a <b>positive acknowledgement</b>.</li><li>The sender then sends the next packet.</li><li>If no acknowledgement arrives before the <b>timeout</b>, the sender <b>resends</b> the packet (sometimes up to a set limit such as 20 times).</li></ul>" +
      "<p><b>Negative acknowledgement</b></p>" +
      "<ul><li>If the receiver finds an error it sends a <b>negative acknowledgement</b>, and the sender <b>resends</b> the packet.</li><li>If no error is found, the receiver sends nothing, and the sender carries on after the timeout.</li></ul>",
    example:
      "<table class='ln-table'><tr><th>Step</th><th>What happens (positive acknowledgement)</th></tr>" +
      "<tr><td>1</td><td>Sender sends packet 1 and starts a timeout</td></tr><tr><td>2</td><td>Receiver finds no errors and sends an acknowledgement</td></tr><tr><td>3</td><td>Sender receives it and sends packet 2</td></tr>" +
      "<tr><td>Fault</td><td>If the acknowledgement does not arrive before the timeout, packet 1 is sent again</td></tr></table>",
    checks:[
      mc("Using positive acknowledgement, the sender transmits a packet but no acknowledgement arrives before the timeout. What does the sender do?", "Resend the same packet", ["Send the next packet in the sequence","Send a negative acknowledgement back to itself","Permanently discard the packet"], "No acknowledgement before the timeout means the sender assumes the packet was not received correctly, so it resends it."),
      mc("Using negative acknowledgement, when does the receiver send a message back to the sender?", "Only when it detects an error in the received data", ["After every single packet it receives","Only at the very end of the whole transmission","Only when the timeout has been reached"], "With negative acknowledgement, the receiver only sends a message when an error is found, telling the sender to resend."),
      mc("What two things does ARQ rely on to manage resending data?", "Acknowledgements and a timeout", ["Encryption and a checksum","Packet switching and a router","A parity bit and a check digit"], "ARQ uses acknowledgements from the receiver and a timeout at the sender to decide when to resend a packet."),
      mc("A sender using positive acknowledgement resends the same packet 20 times without any acknowledgement being received. What is this limit most likely intended to prevent?", "The sender repeating the process indefinitely if the receiver can never be reached", ["The packet from being compressed too many times","The packet header from overflowing","The checksum from becoming too large to calculate"], "A maximum resend limit stops the sender from retrying forever when a connection cannot be re-established.")
    ] },

  // ---------- 2.3 Encryption ----------
  { id:"2.3.1", code:"2.3.1", title:"Why data is encrypted",
    concept:
      "<p>Data sent across a network can be intercepted by a hacker. Personal data is valuable. <b>Encryption</b> scrambles data so that it is meaningless if it is stolen.</p>" +
      "<ul><li><b>Plain text</b>: the data before encryption.</li><li><b>Encryption algorithm / key</b>: used to scramble the data.</li><li><b>Cipher text</b>: the scrambled, meaningless data after encryption.</li></ul>" +
      "<p>The receiver uses a key to <b>decrypt</b> the cipher text back to plain text.</p>" +
      "<p><b>Important:</b> encryption does <b>not stop</b> a hacker from stealing data. It only makes the stolen data <b>meaningless</b> to them.</p>",
    example:
      "<p>A bank sends your account details. Plain text <code>PIN 4821</code> is encrypted into cipher text such as <code>x#9Qk!</code> before it travels. A hacker who intercepts it only sees <code>x#9Qk!</code>. The bank's computer uses the key to turn it back into <code>PIN 4821</code>.</p>",
    checks:[
      mc("What is 'plain text' in the context of encryption?", "The original, readable data before it is encrypted", ["The scrambled data produced by an encryption algorithm","The key used to decrypt cipher text","A text message sent without any formatting"], "Plain text is the readable data before encryption; it is turned into cipher text by the algorithm and key."),
      mc("A hacker intercepts a company's encrypted customer records. What is the most accurate statement about this situation?", "The hacker has the data, but without the key it is meaningless to them", ["The hacker cannot have intercepted the data, because it is encrypted","The data is automatically deleted once it is intercepted","The hacker now has full, readable access to the customer records"], "Encryption does not stop interception; it only makes the stolen data meaningless without the correct key."),
      mc("What does an encryption algorithm and key do to plain text?", "Scrambles it into cipher text", ["Compresses it into a smaller file","Splits it into packets for transmission","Adds a check digit to detect errors"], "An encryption algorithm, together with a key, transforms readable plain text into scrambled cipher text."),
      mc("Why is encryption used when sending sensitive data across a network?", "So that stolen data cannot be understood without the correct key", ["So that the data cannot be intercepted at all","So that the data is automatically compressed to a smaller size","So that packets cannot be lost during transmission"], "Encryption makes intercepted data meaningless to anyone without the key; it does not prevent interception itself.")
    ] },

  { id:"2.3.2a", code:"2.3.2", title:"Symmetric encryption",
    concept:
      "<p>In <b>symmetric</b> encryption the <b>same key</b> is used to encrypt <i>and</i> decrypt.</p>" +
      "<ol style='margin:0 0 12px 20px;padding:0'><li>Plain text is encrypted into cipher text using a key.</li><li>The cipher text and the key are sent (separately) to the receiver.</li><li>The receiver uses the <b>same key</b> to decrypt the cipher text.</li></ol>" +
      "<p>It is the simplest method and is fine for less important data, or data stored on your own device.</p>" +
      "<p><b>Weakness:</b> the key has to be sent to the receiver, so a hacker might intercept <b>both</b> the cipher text and the key.</p>",
    example:
      "<p>You encrypt a document on your laptop with a key and email the document to a friend. You must also give your friend the key. If a hacker intercepts the email <i>and</i> the key, they can decrypt the document. This is why symmetric encryption is less secure for transmission.</p>",
    checks:[
      mc("In symmetric encryption, which key is used to decrypt the cipher text?", "The same key that was used to encrypt it", ["A separate private key, never shared with anyone","The receiver's public key","A new key generated automatically by the algorithm for every message"], "Symmetric encryption uses one single key for both encrypting and decrypting the data."),
      mc("Why is symmetric encryption considered less secure for transmitting data over a network than asymmetric encryption?", "The same key must be sent to the receiver, so it could be intercepted along with the data", ["It cannot be used to encrypt large files","It cannot be reversed, so the receiver can never decrypt the data","It always uses a shorter key than asymmetric encryption"], "Because the one key has to reach the receiver, a hacker who intercepts both the key and the cipher text can decrypt the message."),
      mc("A user encrypts a backup file stored only on their own computer. Why is symmetric encryption suitable here?", "The key never has to be transmitted to another device, so there is less risk of interception", ["Symmetric encryption is always faster to crack than asymmetric encryption","Symmetric encryption does not require any key at all","Only symmetric encryption can be used on a single device"], "Since the file and key stay on the one device, the key is never sent across a network, removing the usual weakness of symmetric encryption."),
      mc("How many different keys are needed for symmetric encryption and decryption of one message?", "One", ["Two","Three","None"], "Symmetric encryption uses exactly one key, shared between the sender and the receiver.")
    ] },

  { id:"2.3.2b", code:"2.3.2", title:"Asymmetric encryption",
    concept:
      "<p>In <b>asymmetric</b> encryption two <b>different keys</b> that work as a pair are used.</p>" +
      "<ul><li>The <b>public key</b> is made public. Anyone can use it to <b>encrypt</b> data to send to you.</li><li>The <b>private key</b> is kept secret by its owner. It is the only key that can <b>decrypt</b> data that was encrypted with the matching public key.</li></ul>" +
      "<ol style='margin:0 0 12px 20px;padding:0'><li>The sender encrypts the plain text with the receiver's <b>public key</b>.</li><li>The cipher text is sent.</li><li>The receiver decrypts it with their <b>private key</b>.</li></ol>" +
      "<p>It is <b>more secure</b> than symmetric encryption because the private key is <b>never sent</b> across the network, so it cannot be intercepted. Banks use it for transactions.</p>",
    example:
      "<p>Mia wants to send a secret to a bank. She downloads the bank's <b>public key</b> and encrypts her message. A hacker copies the message but the public key cannot decrypt it. Only the bank's <b>private key</b>, which never leaves the bank, can decrypt it.</p>",
    checks:[
      mc("A customer wants to send their card details securely to an online shop. Which key should they use to encrypt the data?", "The shop's public key", ["The shop's private key","Their own private key","A shared symmetric key sent by the shop"], "Anyone can use the receiver's public key to encrypt data meant for them; only the matching private key can decrypt it."),
      mc("Why is a private key never transmitted across a network in asymmetric encryption?", "So that it cannot be intercepted by a hacker, keeping the data secure", ["Because it is too large to transmit efficiently","Because only the public key is capable of being transmitted digitally","Because the private key is recalculated for every new message"], "Keeping the private key only on its owner's device means it can never be intercepted, unlike the single key in symmetric encryption."),
      mc("What is true of a public key and its matching private key?", "Data encrypted with the public key can only be decrypted with the matching private key", ["Either key can be used to both encrypt and decrypt the same data","The public key is kept secret and the private key is shared openly","They must both be sent to the receiver for decryption to work"], "A public/private key pair works only one way round: the public key encrypts, and only its matching private key can decrypt."),
      tx("Explain why a bank can safely publish its public key for anyone to use.", [["encrypt"],["decrypt"],["private key","matching private key","kept secret","never shared","only the bank"]], 2, "The public key can only be used to encrypt data, not decrypt it. Only the matching private key, which the bank keeps secret and never shares, can decrypt data that was encrypted with the public key.")
    ] }

  ];

  var TEST = {
    mcq:[
      mc("Which three parts make up a data packet?", "Header, payload and trailer", ["Header, key and checksum","Payload, parity bit and router","Header, body and signature"], "Every packet has a header, a payload (the data) and a trailer."),
      mc("Which method of data transmission sends several bits at the same time along several wires?", "Parallel", ["Serial","Simplex","Half-duplex"], "Parallel transmission uses several wires so several bits are sent at once."),
      mc("A mobile phone call lets both people speak and hear at the same time. Which method is used?", "Full-duplex", ["Simplex","Half-duplex","Parallel only"], "Both directions at the same time is full-duplex."),
      mc("An odd parity check is used. A received byte contains six 1s. What does the receiver conclude?", "An error has occurred", ["The byte is correct","The byte must be sent in parallel","The byte has been encrypted"], "Odd parity expects an odd number of 1s. Six is even, so an error is detected."),
      mc("Which key does the receiver use to decrypt data in asymmetric encryption?", "Their private key", ["The sender's private key","A shared secret key sent with the data","The public key"], "Data encrypted with the receiver's public key is decrypted with their private key.")
    ],
    typed:[
      { q:"Explain why and how the packets of a file are put back in the correct order after packet switching.", groups:[["different","each packet","separate","individual","various"],["out of order","arrive in a different order","not in order","arrive at different times"],["packet number","numbers","number"],["reorder","put back","reassemble","recreate","rebuild"]], need:3, model:"Packets take different routes so they can arrive out of order. Each packet has a packet number in its header, which the receiving device uses to reorder the packets and recreate the file." },
      { q:"Describe how an echo check is used to detect errors in transmitted data.", groups:[["sends the data","data is sent","transmit"],["back","returns","return","copy"],["compare","match","same"],["different","not match","error"]], need:3, model:"The sender transmits the data. The receiver sends a copy of the data it received back to the sender. The sender compares the copy with the original: if they match there is no error, if they differ an error is detected." }
    ]
  };

  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat(LESSONS);
  (root.ILEARN_TESTS = root.ILEARN_TESTS || {})[2] = TEST;
})(typeof window !== "undefined" ? window : this);

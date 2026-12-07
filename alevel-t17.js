/* iLearn A Level topic 17: Security (Cambridge 9618, section 17)
   Textbook: Hodder "Cambridge International AS & A Level Computer Science", chapter 17 (pages 410-424).
   Past-paper style: 9618/31 Q8 (sending a private message), 9618/32 Q8 (symmetric v asymmetric, verified message), 9618/33 Q8 (quantum cryptography).
   The key-exchange numbers on this page (7^X MOD 11) were checked by program. */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx, fill = root.ILQ.fill;
  function tbl(heads, rows){
    return "<table class='ln-table'><tr>" + heads.map(function(h){ return "<th>" + h + "</th>"; }).join("") + "</tr>" +
      rows.map(function(r){ return "<tr>" + r.map(function(c){ return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
  }
  function pre(s){ return "<pre class='ln-pre'>" + s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</pre>"; }
  function steps(list){ return "<ol>" + list.map(function(s){ return "<li>" + s + "</li>"; }).join("") + "</ol>"; }

  var LESSONS = [

  { id:"17.1a", code:"17.1.1", title:"Why encrypt? Plaintext, ciphertext and keys",
    concept:
      "<p>When data travels over a public network it can be intercepted by an <b>eavesdropper</b> (a hacker). <b>Encryption</b> cannot stop the data being intercepted, but it makes it <b>unreadable</b> to anyone it is not meant for. Four security aims are involved:</p>" +
      tbl(["Aim", "Meaning"], [["<b>Confidentiality</b>", "Only the intended recipient can read the data"], ["<b>Authenticity</b>", "The sender is who they claim to be"], ["<b>Integrity</b>", "The data arrives unchanged"], ["<b>Non-repudiation</b>", "Neither sender nor receiver can deny taking part"]]) +
      "<ul><li><b>Plaintext</b>: the original data before encryption.</li><li><b>Ciphertext</b>: the result of putting plaintext through an encryption algorithm with a key.</li><li>An <b>encryption key</b> is a value used by the algorithm; decryption turns ciphertext back into plaintext with the matching <b>decryption key</b>.</li><li>A <b>block cipher</b> encrypts a group of bits (e.g. 128 bits) at a time; a <b>stream cipher</b> encrypts bit by bit as they arrive. In <b>block chaining</b> each plaintext block is XORed with the previous ciphertext block before encryption, so identical plaintext blocks do not give identical ciphertext.</li></ul>",
    example:
      "<p>plaintext <code>HELLO</code> → encryption algorithm + key → ciphertext (looks like random characters) → sent over the internet → decryption algorithm + key → plaintext <code>HELLO</code>.</p>" +
      "<p>A longer key means more possible keys and so a message that takes longer to crack: a 10-digit key has about 10 billion possibilities (cracked in seconds by a modern computer) but a 256-bit key has 2<sup>256</sup>.</p>",
    checks:[
      mc("A message 'MEET AT NOON' is processed by an encryption algorithm together with a key before being transmitted over a network. What term describes the original message 'MEET AT NOON'?", "Plaintext", ["Ciphertext", "A digest", "A digital signature"], "Plaintext is the original, readable data before it is encrypted."),
      mc("Which security aim ensures that a sender cannot later deny having sent a particular message?", "Non-repudiation", ["Confidentiality", "Integrity", "Authenticity"], "Non-repudiation prevents either party denying their part in the exchange."),
      mc("A video-calling application encrypts audio data continuously as each bit is captured, rather than waiting for a fixed group of bits. Which type of cipher is this?", "Stream cipher", ["Block cipher", "Hash function", "Digital signature"], "A stream cipher encrypts data bit by bit as it arrives, unlike a block cipher."),
      mc("An organisation increases its encryption key length from 64 bits to 128 bits. What is the most significant effect of this change?", "The number of possible keys increases so greatly that brute-force cracking takes far longer", ["The resulting ciphertext becomes exactly twice as long", "The encryption algorithm itself runs twice as fast", "The plaintext message is automatically compressed"], "A longer key enormously increases the key space, making exhaustive key search impractical."),
      tx("Explain why block chaining is used when a message is encrypted as a sequence of blocks. [2]", [["identical","same ciphertext","pattern","repeat","repeated"],["xor","previous","chain","combine","block before","preceding"]], 2, "Without chaining, identical plaintext blocks would produce identical ciphertext blocks, revealing patterns in the data. Block chaining XORs each plaintext block with the previous ciphertext block before encryption, so identical plaintext blocks produce different ciphertext.")
    ] },

  { id:"17.1b", code:"17.1.1", title:"Symmetric encryption and the key distribution problem",
    concept:
      "<p>In <b>symmetric encryption</b> the <b>same secret key</b> is used to encrypt and to decrypt. It is fast and suits large amounts of data.</p>" +
      "<p><b>The key distribution problem:</b> the sender must get the secret key to the recipient. If the key is sent over the network an eavesdropper can intercept it and then decrypt every message. Sending it by another route is slow and also open to risk.</p>" +
      "<p>Longer keys are harder to crack (256-bit keys are common).</p>" +
      "<p>One way to share a secret key without sending it is for each side to choose a private number and exchange only a calculated value. In a simple example both use the formula 7<sup>n</sup> MOD 11.</p>",
    example:
      tbl(["Step", "Sender (secret X = 2)", "Recipient (secret Y = 4)"], [
        ["1. Calculate 7^n MOD 11", "7² = 49, 49 MOD 11 = <b>5</b>", "7⁴ = 2401, 2401 MOD 11 = <b>3</b>"],
        ["2. Exchange the results", "sends 5, receives 3", "sends 3, receives 5"],
        ["3. Use the received value as the base", "3² MOD 11 = 9 MOD 11 = <b>9</b>", "5⁴ MOD 11 = 625 MOD 11 = <b>9</b>"]]) +
      "<p>Both now have the shared key <b>9</b>, although 9 was never sent. An eavesdropper sees only 5 and 3.</p>" +
      "<p>The sender used the key to encrypt, the recipient uses the same key to decrypt: <b>symmetric</b>.</p>",
    checks:[
      mc("What problem does symmetric encryption suffer from that asymmetric encryption avoids?", "The key distribution problem", ["The need for a certificate authority", "The inability to encrypt large files", "The need for a digital signature"], "Symmetric encryption needs the same secret key sent to the recipient, risking interception."),
      mc("How many distinct keys are needed to both encrypt and decrypt a message using symmetric encryption?", "One", ["Two", "Three", "Four"], "The same shared secret key is used for both operations."),
      mc("Using the rule 3^n MOD 17, a sender chooses a secret number n = 4. What value does the sender transmit to the recipient?", "13", ["4", "81", "17"], "3^4 = 81, and 81 MOD 17 = 13 (81 = 4 × 17 + 13)."),
      mc("A recipient's secret number is 6, and the sender has transmitted the value 13 (from 3^4 MOD 17). What is the shared key the recipient calculates?", "13^6 MOD 17 = 16", ["3^6 MOD 17 = 15", "13 + 6 = 19", "17"], "13^6 MOD 17 = 16; the sender independently calculates the same value from the recipient's transmitted number, giving the shared key without it ever being sent."),
      tx("State one advantage of symmetric encryption compared with asymmetric encryption. [1]", [["fast","faster","speed","quicker","efficient","speedier"],["short","shorter key","less","smaller key","shorter keys"]], 1, "Symmetric encryption is faster and needs shorter keys for an equivalent level of security, which suits encrypting large volumes of data.")
    ] },

  { id:"17.1c", code:"17.1.1", title:"Asymmetric encryption: sending a private message",
    concept:
      "<p>In <b>asymmetric encryption</b> each person has a <b>matched pair of keys</b>, generated together by an algorithm:</p>" +
      "<ul><li>a <b>public key</b>: shared with anyone;</li><li>a <b>private key</b>: kept secret by its owner, never shared.</li></ul>" +
      "<p>The pair are mathematically linked, but the private key cannot be worked out from the public key. <b>A message encrypted with one key can be decrypted only with the other key of the pair.</b> There is no key distribution problem, because the private key is never sent.</p>" +
      "<p><b>To send a private (confidential) message to someone:</b> encrypt with the <b>receiver's public key</b>; only the receiver's private key can decrypt it.</p>",
    example:
      "<p>Tom wants to send a private document to Meera:</p>" +
      steps(["Meera generates a matched pair of keys (public and private).", "Meera sends her public key to Tom (or publishes it).", "Tom encrypts the document using Meera's <b>public</b> key.", "Tom sends the ciphertext to Meera.", "Meera decrypts it using her <b>private</b> key. Nobody else can read it, not even Tom."]) +
      "<p><b>Exam link (June 2026 Paper 3):</b> 'Describe how an individual can send a private message to an organisation.' Mark points: the organisation generates a matched pair of keys; the organisation makes its public key available to the individual; the individual encrypts their message with the organisation's public key and sends it; the organisation decrypts it with its private key.</p>",
    checks:[
      mc("Priya wants to send a confidential file to Dev using asymmetric encryption. Which key should she use to encrypt it?", "Dev's public key", ["Dev's private key", "Priya's public key", "Priya's private key"], "Only Dev's matching private key can then decrypt a message encrypted with his public key."),
      mc("Which key does Dev use to decrypt the file Priya sent him?", "His own private key", ["Priya's public key", "His own public key", "Priya's private key"], "Only the matching private key of the pair can reverse the encryption."),
      mc("Why does asymmetric encryption avoid the key distribution problem?", "The private key never needs to be sent across the network", ["The public key is kept completely secret", "Only one key exists for the whole system", "The ciphertext is never actually transmitted"], "Only the public key travels across the network; the private key stays with its owner."),
      mc("A hacker intercepts the ciphertext sent from Priya to Dev. Without Dev's private key, what can the hacker achieve?", "Nothing useful; the ciphertext cannot be decrypted", ["The hacker can read it directly as plaintext", "The hacker can decrypt it using Priya's public key", "The hacker can decrypt it using Dev's public key"], "Only Dev's private key, which the hacker does not have, can decrypt a message encrypted with Dev's public key."),
      tx("Explain why a message encrypted with the receiver's public key can be decrypted only by the receiver. [2]", [["private key","matched","pair","mathematically linked","matched pair"],["only the receiver","kept secret","never shared","owner","secret"]], 2, "The public and private keys form a mathematically linked pair generated together, and only the receiver holds the matching private key, which is kept secret, so only the receiver can decrypt a message encrypted with their public key.")
    ] },

  { id:"17.1d", code:"17.1.1", title:"Verified messages and symmetric v asymmetric",
    concept:
      "<p>The pair of keys works in both directions. If the sender encrypts a message with <b>their own private key</b>, anyone with the sender's <b>public key</b> can decrypt it. This does <b>not</b> keep the message secret (the public key is available to all) but it <b>verifies the sender</b>: only the owner of the private key could have produced it. This provides <b>authentication and non-repudiation</b>.</p>" +
      tbl(["Purpose", "Encrypt with", "Decrypt with"], [["<b>Private</b> (confidential) message to B", "B's <b>public</b> key", "B's <b>private</b> key"], ["<b>Verified</b> message from A", "A's <b>private</b> key", "A's <b>public</b> key"]]) +
      "<p><b>Symmetric v asymmetric:</b></p>" +
      tbl(["Symmetric", "Asymmetric"], [
        ["One shared secret key for encrypting and decrypting", "Two linked keys: one encrypts, the other decrypts"],
        ["Has the key distribution problem", "No key distribution problem (matched pair)"],
        ["Faster; shorter keys give good security", "Slower; keys must be much longer for the same security"],
        ["Cannot verify the sender", "Allows the sender to be verified"]]),
    example:
      "<p>An organisation wants everyone to be sure that a notice really came from it:</p>" +
      steps(["The organisation generates a matched pair of keys.", "It publishes its public key (e.g. on its website).", "It encrypts the notice with its <b>private</b> key and sends it.", "Anyone can decrypt it with the organisation's public key.", "A successful decryption verifies the sender (non-repudiation)."]) +
      "<p><b>Exam link (June 2026 Paper 3):</b> 'Describe the difference between symmetric and asymmetric encryption' (3 marks) and 'Describe how a verified message is sent' (4 marks). The order of the steps matters.</p>",
    checks:[
      mc("A software company encrypts its update file with its own private key before publishing it for download. What does this achieve?", "Anyone can verify that the update really came from the company", ["Only the company can ever read the update file", "The update file is compressed before distribution", "No key at all is now required to open it"], "Decrypting successfully with the company's public key proves only the company could have encrypted it: authentication and non-repudiation."),
      mc("Which key must a user have to verify a message that was encrypted with the sender's private key?", "The sender's public key", ["The sender's private key", "The user's own private key", "A shared secret key"], "The public key reverses what the matching private key did, confirming the sender's identity."),
      mc("Which of the following is a genuine reason symmetric encryption is normally used for transferring large volumes of data rather than asymmetric encryption?", "Symmetric algorithms are computationally faster for large amounts of data", ["Symmetric encryption has no key distribution problem", "Symmetric encryption allows the sender to be verified", "Asymmetric encryption cannot be used for text data"], "Symmetric encryption is quicker, which matters for bulk data, even though it has the key distribution problem."),
      mc("Which combination of encryption steps would give both confidentiality and verification of the sender in one message?", "Encrypt with the sender's private key, then encrypt the result with the receiver's public key", ["Encrypt only once with the sender's own public key", "Encrypt only once with the receiver's own private key", "No encryption is required for this to happen"], "The private-key layer verifies the sender; the receiver's public-key layer keeps the message confidential."),
      tx("State two advantages of asymmetric encryption over symmetric encryption. [2]", [["no key distribution","not need to send","matched pair avoids","avoids the key distribution"],["verif","authenticat","non-repudiation","sender can be verified"]], 2, "Asymmetric encryption has no key distribution problem, because the private key is never sent; it also allows the sender of a message to be verified, which symmetric encryption cannot do.")
    ] },

  { id:"17.1e", code:"17.1.1", title:"Quantum cryptography",
    concept:
      "<p><b>Quantum cryptography</b> uses the laws of <b>quantum physics</b> (the properties of <b>photons</b>) rather than mathematical formulae to produce encryption keys. A <b>qubit</b> (quantum bit) can be 0, 1 or both at once. The method used to send the key is <b>quantum key distribution (QKD)</b> over fibre optic cable (e.g. BB84):</p>" +
      steps(["The sender uses a light source to generate photons and passes them through randomly chosen polarising filters, giving four polarisations (vertical or 45° right = 1; horizontal or 45° left = 0).", "The photons travel along the fibre optic cable.", "The receiver passes each photon through a randomly chosen beam splitter (diagonal or vertical/horizontal) and reads the detectors.", "The receiver tells the sender which splitters were used; the sender says which were correct.", "The bits from the correct choices form the shared key. If an eavesdropper measured a photon, its state would change, so the eavesdropping is <b>detected</b> and the key is thrown away."]) +
      tbl(["Benefits", "Drawbacks"], [
        ["Virtually unbreakable (security is based on physics, not maths)", "Short range only (about 250 km at the time of the textbook)"],
        ["Eavesdropping can be <b>detected</b>, so a new key can be requested", "Needs a dedicated line and specialist hardware: expensive"],
        ["Keys cannot be copied (no-cloning)", "Polarisation of the light may be altered in the cable"],
        ["Stays secure against more powerful future computers", "Can be used by criminals to hide their activities"]]),
    example:
      "<p><b>Exam link (June 2026 Paper 3):</b> 'Describe the purpose of quantum cryptography' and 'Give two benefits and two drawbacks'. Purpose points: to provide a virtually unbreakable method of encryption; to detect eavesdropping; to use the laws of physics rather than mathematics to generate keys; to guarantee encryption for longer than current methods.</p>" +
      "<p>Quantum cryptography is used to share the <b>key</b>; the message itself is then encrypted with that key.</p>",
    checks:[
      mc("What is a qubit in quantum cryptography?", "A quantum bit that can represent 0, 1, or both at the same time", ["A classical bit stored using a magnetic charge", "A fixed-size digest produced by hashing", "A certificate issued by a certificate authority"], "Qubits exploit quantum superposition, unlike classical bits."),
      mc("A company needs to transmit an encryption key with a guarantee that any interception attempt will be detected. Which technology provides this?", "Quantum key distribution", ["SSL/TLS alone", "A digital certificate", "A hashing algorithm"], "Measuring a photon's quantum state disturbs it, revealing eavesdropping, which classical methods cannot guarantee."),
      mc("Which of the following is a recognised limitation of quantum cryptography?", "It requires a dedicated fibre optic line and only works over relatively short distances", ["It cannot ever detect an eavesdropper", "It produces keys that can be freely copied", "It uses longer keys than classical encryption for the same security"], "Specialist hardware and a dedicated line are needed, and range is limited."),
      mc("In the BB84 protocol, why does the receiver tell the sender which beam splitters were used, rather than the actual bit values measured?", "So the sender can confirm which measurements used matching bases without revealing the key itself", ["So the sender can immediately decrypt the full message", "So the eavesdropper can also verify the key", "So the photons can be sent a second time"], "Only the choice of basis is shared openly; the bit values from matching bases become the secret key."),
      tx("Explain why quantum key distribution allows eavesdropping on the key exchange to be detected. [2]", [["measur","observe","detect","intercept"],["change state","alter","disturb","changes the photon"]], 2, "Measuring a photon's quantum state inevitably disturbs it, so if an eavesdropper measures a photon in transit its state changes, which the receiver can detect as errors, revealing the eavesdropping.")
    ] },

  { id:"17.1f", code:"17.1.2", title:"SSL/TLS: what it does and how the handshake works",
    concept:
      "<p><b>Secure Sockets Layer (SSL)</b> and its more modern replacement <b>Transport Layer Security (TLS)</b> are protocols that secure communication between a <b>client</b> (browser) and a <b>server</b> over the internet. They give <b>encryption</b>, <b>authentication of the server</b> (usually the client is not authenticated) and <b>data integrity</b>. The user sees <b>https://</b> and a padlock.</p>" +
      "<p><b>The handshake</b> (before any data is sent):</p>" +
      steps(["The browser requests a secure page (https) from the web server.", "The server sends its <b>digital certificate</b>, which contains its <b>public key</b>, signed by a certificate authority (CA).", "The browser checks the certificate: the CA's signature is in its trusted list, the dates are valid, and the domain matches the one requested.", "The browser uses the server's public key to send a temporary <b>session key</b> (a symmetric key) to the server.", "The server decrypts the session key with its <b>private key</b> and sends back an acknowledgement encrypted with the session key.", "All following data is encrypted with the session key."]),
    example:
      "<p>SSL/TLS uses <b>both</b> kinds of encryption: asymmetric to share the session key safely, then fast symmetric encryption for the data.</p>" +
      "<p><b>Appropriate situations:</b> online banking and shopping, email, cloud storage, VPNs, messaging and video calls, logging in to any website.</p>" +
      "<p><b>TLS v SSL:</b> TLS is more secure; it has a handshake protocol separate from the record protocol (data), can be extended with new authentication methods, and uses <b>session caching</b> to resume earlier sessions faster.</p>",
    checks:[
      mc("A customer logs in to their online banking website. Which step happens first in the SSL/TLS handshake?", "The server sends its digital certificate containing its public key", ["The server decrypts the session key with its private key", "All further data is encrypted with the session key", "The browser generates and sends the final acknowledgement"], "The certificate must be sent and checked before any key exchange can take place."),
      mc("During the handshake, the browser checks the server's digital certificate. Which of these would cause the browser to reject it?", "The domain name in the certificate does not match the website requested", ["The certificate contains the server's public key", "The connection uses the https protocol", "The server sent the certificate before any data"], "A mismatched domain, an invalid date, or an untrusted CA signature would all cause rejection."),
      mc("After the SSL/TLS handshake is complete, which type of key is used to encrypt the actual banking data, for speed?", "A symmetric session key", ["The server's public key only", "The server's private key only", "The browser's private key"], "Symmetric encryption is faster, so it is used once a shared session key has been safely agreed."),
      mc("What does the browser use the server's public key for during the handshake?", "To encrypt a session key and send it securely to the server", ["To store the connection's history permanently", "To generate the browser's own digital certificate", "To compress the data being transferred"], "The server's public key, from its certificate, protects the session key in transit."),
      tx("Explain why SSL/TLS uses asymmetric encryption to establish the connection but symmetric encryption for the ongoing data transfer. [3]", [["session key","exchange","establish","share the key","agree"],["symmetric","faster","speed","efficient","quicker"],["asymmetric","no key distribution","public key","private key","secure"]], 3, "Asymmetric encryption is used first because it avoids the key distribution problem, allowing a session key to be exchanged securely using the server's public and private keys. Symmetric encryption is then used for the bulk of the data because it is much faster, and both sides now share the same session key.")
    ] },

  { id:"17.1g", code:"17.1.3", title:"Digital signatures",
    concept:
      "<p>A <b>digital signature</b> shows who sent a document and that it has not been changed. It gives <b>authentication, integrity and non-repudiation</b>. Encrypting a whole document is slow, so a <b>digest</b> is used.</p>" +
      "<p>A <b>hashing algorithm</b> turns a message into a fixed-size number called a <b>digest</b> (hash). A small change in the message produces a completely different digest.</p>" +
      "<p><b>Creating the signature (sender):</b></p>" +
      steps(["Put the plaintext message through a hashing algorithm to get a digest.", "Encrypt the digest with the <b>sender's private key</b>: this is the <b>digital signature</b>.", "Send the message together with the signature."]) +
      "<p><b>Checking it (recipient):</b></p>" +
      steps(["Decrypt the signature with the <b>sender's public key</b> to get the digest.", "Put the received message through the same hashing algorithm to get a second digest.", "If the two digests are <b>identical</b> the message is from the sender and has not been changed."]),
    example:
      "<p>A bank sends a statement and its digital signature. A customer's software hashes the statement and decrypts the signature with the bank's public key. The two digests match, so the statement is genuine and unchanged. If an attacker had altered one figure, the digests would differ.</p>" +
      "<p>The message itself is <b>not encrypted</b> by this process. For confidentiality it must also be encrypted (e.g. with the receiver's public key).</p>",
    checks:[
      mc("A software publisher wants customers to be able to confirm that a downloaded file is genuine and has not been tampered with. Which key does the publisher use to create its digital signature?", "Its own private key", ["Its own public key", "The customer's private key", "The customer's public key"], "Only the publisher's private key can produce a signature that its matching public key will correctly verify."),
      mc("Why does a hashing algorithm producing a completely different digest from even a very small change to a message matter for digital signatures?", "This property allows any alteration to the message to be detected", ["It makes the hashing algorithm run more slowly", "It compresses the message to a smaller size", "It allows the message to be encrypted twice"], "A small change producing a very different digest means tampering is always revealed by a mismatch."),
      mc("A recipient checks a digital signature and finds that the two digests do not match. What does this indicate?", "The message was altered in transit, or it did not come from the claimed sender", ["The message remains fully confidential from everyone", "The keys used were simply too short", "The message has already been successfully decrypted"], "A mismatch means either the message changed after signing or the wrong key pair was used."),
      mc("Which key does a recipient use to decrypt a digital signature and recover the original digest?", "The sender's public key", ["The sender's private key", "The recipient's own private key", "The recipient's own public key"], "The signature was encrypted with the sender's private key, so only the matching public key reverses it."),
      tx("Explain why a digest, rather than the whole message, is encrypted when creating a digital signature. [2]", [["fixed size","fixed-size","shorter","smaller","digest is small"],["quicker","faster","less processing","not necessary to encrypt the whole","efficient"]], 2, "Hashing produces a small, fixed-size digest that represents the message, so only the digest needs to be encrypted; this is much quicker than encrypting the whole message, while any change to the message still changes the digest.")
    ] },

  { id:"17.1h", code:"17.1.3", title:"Digital certificates and certificate authorities",
    concept:
      "<p>A public key alone does not prove who owns it: a criminal could publish a fake public key. A <b>digital certificate</b> solves this. It is an electronic document that proves the identity of a website or individual and contains their <b>public key</b>. It is issued by a <b>certificate authority (CA)</b>, a trusted organisation that checks the owner's identity.</p>" +
      "<p><b>A certificate contains:</b> version and serial number, algorithm used, name of the issuer (CA), start and expiry dates, details of the owner (name, organisation, domain), the owner's <b>public key</b> and the CA's <b>digital signature</b>.</p>" +
      "<p><b>How a certificate is acquired:</b></p>" +
      steps(["The owner generates a matched pair of keys (public and private).", "The owner sends a request to the CA with their identity details and their <b>public key</b>.", "The CA <b>verifies the identity</b> of the owner.", "The CA creates the certificate, hashes its details and encrypts the digest with the <b>CA's private key</b> (the CA's digital signature), then issues it to the owner."]) +
      "<p><b>How it is used:</b> when the browser receives a certificate it checks the CA's signature using the CA's public key (already stored in the browser). If it is valid, the public key in the certificate can be trusted. The set of protocols and services behind this is the <b>public key infrastructure (PKI)</b>.</p>",
    example:
      "<p>A shop owner wants customers to trust the shop's website. The owner generates a key pair, applies to a CA with their business details and public key, and receives a certificate. When a customer visits, the shop's server sends the certificate. The browser verifies the CA's signature and, if it is valid, the browser accepts the shop's public key to set up a secure session.</p>",
    checks:[
      mc("Why does a browser need a certificate authority to vouch for a website's public key, rather than trusting the public key alone?", "A public key alone does not prove who owns it, so anyone could publish a fake one", ["Public keys are always too short to be secure on their own", "The browser cannot store a public key without a certificate", "A certificate makes the website's data load faster"], "The CA's signature confirms the identity of the key's true owner."),
      mc("Which of these is stored inside a digital certificate?", "The owner's identity details and their public key", ["The owner's private key, so it can be recovered if lost", "The user's banking password", "The session key used for that one connection"], "The private key must never appear in a certificate or be shared."),
      mc("A mobile banking app developer wants a certificate for their new server. Who checks the developer's identity before issuing it?", "A certificate authority (CA)", ["The app's own users", "The developer's own company only", "The operating system vendor automatically"], "An independent, trusted CA verifies identity before signing a certificate."),
      mc("Which key does a certificate authority use to sign a certificate it issues?", "The CA's own private key", ["The owner's private key", "The CA's own public key", "The owner's public key"], "The browser later verifies this signature using the CA's public key, which it already trusts."),
      tx("Describe how a mobile banking app developer acquires a digital certificate for their server. [4]", [["key pair","matched pair","generate","public and private","keys"],["request","apply","application","sends","certificate authority","ca"],["verif","check","identity","validate"],["issue","creates","sign","signature","private key of the ca"]], 4, "The developer generates a matched pair of keys and sends a request to a certificate authority with their identity details and public key. The CA verifies the developer's identity, then creates the certificate containing the public key, signs it with the CA's digital signature, and issues it to the developer.")
    ] }

  ];

  var TEST = {
    mcq:[
      mc("A sender wants to send a private message using asymmetric encryption. Which key encrypts it?", "The receiver's public key", ["The receiver's private key", "The sender's private key", "The sender's public key"], "Only the receiver's private key can decrypt it."),
      mc("A message is encrypted with the sender's private key. What is guaranteed?", "The sender's identity can be verified", ["The message is confidential", "The message is compressed", "The message is deleted"], "Anyone can decrypt with the public key, but only the sender could have encrypted."),
      mc("What is the key distribution problem?", "The shared secret key may be intercepted when it is sent", ["Public keys are too long", "Private keys cannot be generated", "Certificates have expired"], "It affects symmetric encryption."),
      mc("Using 7^n MOD 11 with n = 2, the value sent is ...", "5", ["4", "9", "49"], "49 MOD 11 = 5."),
      mc("What is used to share a symmetric session key at the start of an SSL/TLS session?", "The server's public key from its certificate", ["The browser's private key", "A paper letter", "The user's password"], "The browser encrypts the session key with the server's public key."),
      mc("Which is a benefit of quantum cryptography?", "Eavesdropping can be detected", ["It is cheap", "It works over any distance", "It needs no special cable"], "Measuring a photon changes it."),
      mc("What is placed in the digital signature?", "The digest of the message, encrypted with the sender's private key", ["The whole message encrypted with the sender's private key", "The receiver's public key", "The CA's private key"], "Only the digest is encrypted."),
      mc("Who verifies the identity of the owner of a digital certificate?", "The certificate authority", ["The website visitor", "The router", "The operating system"], "That is the role of the CA.")
    ],
    typed:[
      { q:"Describe how a verified message can be sent by an organisation to a group of people. [4]", groups:[["matched pair","generate","pair of keys"],["public key","makes available","publish"],["private key","encrypts","encrypt"],["decrypt","public key","verif"]], need:4, model:"The organisation generates a matched pair of keys and makes its public key available. It encrypts the message with its private key and sends it. Anyone can decrypt it with the organisation's public key, which verifies the sender." },
      { q:"State two checks a browser makes on a digital certificate received from a website. [2]", groups:[["signature","ca","certificate authority","trusted"],["date","dates","valid","expir","not expired"],["domain","name matches","url","address"]], need:2, model:"The browser checks that the certificate's signature is from a trusted CA, that it is within its start and end dates, and that the domain in the certificate matches the website requested." },
      { q:"Explain why hashing is used when producing a digital signature. [2]", groups:[["digest","fixed size","fixed-size","short","smaller"],["quicker","faster","less processing","encrypting the whole","not necessary to encrypt","compare","change"]], need:2, model:"Hashing produces a small fixed-size digest of the message, so only the digest needs to be encrypted (quicker than encrypting the whole message), and a changed message gives a different digest." }
    ]
  };

  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat(LESSONS);
  (root.ILEARN_TESTS = root.ILEARN_TESTS || {})[17] = TEST;
})(typeof window !== "undefined" ? window : this);

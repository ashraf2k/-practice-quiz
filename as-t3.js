/* iLearn AS Level (11BR) -- Topic 3 Hardware. Every lesson ends with a REAL Cambridge 9618 past-paper question marked on the mark-scheme keywords,
   EXCEPT 3.1.5a/3.1.6a/3.1.7a (hardware device operations) and 3.2.3a (circuit reading), added to close syllabus gaps -- those end with
   original practice questions instead, since no specific verified 9618 past-paper question was on hand to cite for this exact content. */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx, tbl = root.ASA.tbl, ASA = root.ASA;
  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat([

  { id:"3.1.1a", code:"3.1.1", title:"Input, output, storage and embedded systems",
    concept:
      "<p>Every computer system needs four kinds of component:</p>" +
      tbl(["Component", "Job", "Examples"], [["Input device", "gets data into the computer", "keyboard, touchscreen, microphone, sensor"], ["Output device", "presents results to the user", "monitor, printer, speaker"], ["Primary memory", "directly accessed by the CPU; holds the program and data being used now", "RAM, ROM"], ["Secondary storage", "keeps data permanently when the power is off (including <b>removable</b> storage)", "SSD, hard disk, optical disc, USB flash drive"]]) +
      "<p>An <b>embedded system</b> is a computer built into a device to do <b>one dedicated job</b> (a washing machine, a car's braking system, a health monitor).</p>" +
      "<h4>Benefits of embedded systems</h4>" +
      "<ul><li><b>Small in size</b>, so they fit inside devices that are not computers.</li><li><b>Relatively low cost</b> to make, especially in large production runs.</li><li>Dedicated to <b>one task</b>, so the interface can be simple and <b>no general operating system is needed</b>.</li><li><b>Consume very little power.</b></li><li><b>Very fast reaction</b> to a changing input &mdash; they operate in real time.</li><li>Mass production makes them <b>reliable</b>.</li></ul>" +
      "<h4>Drawbacks of embedded systems</h4>" +
      "<ul><li>The user finds it <b>difficult to change or update the firmware</b>.</li><li>Faults are hard to fix: <b>repair is a specialist, expensive task</b>.</li><li>Functionality <b>cannot be easily extended</b> or adapted to another task.</li><li>Faulty or outdated devices are thrown away, causing <b>e-waste</b>.</li></ul>" +
      ASA.linkDiagram([{icon:"⌨️",label:"Input"},{icon:"🧠",label:"Primary memory"},{icon:"💾",label:"Secondary storage"},{icon:"🖥️",label:"Output"}], null, "Data flows one way through the four kinds of component &mdash; watch where it stops to be kept (storage) on its way to the output."),
    example:
      "<p>A microwave oven contains an embedded system: its keypad (input) and display (output) are connected to a small processor whose program is in ROM. You cannot install a game on it &mdash; that is the point and the limitation.</p>" +
      "<p><b>A touchscreen is both</b> an input and an output device. There are two main types: a <b>resistive</b> screen has two layers that touch and complete a circuit; a <b>capacitive</b> screen has several layers and the touch causes a change in the electric current. In both, a microprocessor identifies the <b>coordinates</b> of the touch.</p>" +
      ASA.compareDiagram(
        {icon:"👆",label:"Resistive",note:"your finger pushes two layers together to COMPLETE a circuit",active:"lo"},
        {icon:"👆",label:"Capacitive",note:"your finger CHANGES the electric current in several layers",active:"hi"}),
    checks:[
      mc("Which is a feature of an embedded system?", "It does one dedicated task", ["It runs any program the user installs", "It has no processor", "It needs a keyboard and monitor"], "Embedded systems are built for a specific job."),
      mc("Which is a benefit (not a drawback) of an embedded system?", "It reacts very quickly to a changing input, in real time", ["Firmware is very difficult to update later", "Repair requires a specialist technician", "It cannot easily be adapted to a new task later"], "Fast real-time reaction, small size, low cost, low power and reliability are benefits; the others are drawbacks."),
      tx("Give two benefits of using an embedded system in a device. [2]", [["small","size","fit"],["cost","cheap","low cost"],["power","low power"],["fast","quick","real time","real-time","reaction"],["reliab","mass production"]], 2, "Any two: small in size, low cost, low power consumption, fast/real-time reaction, simple dedicated interface, reliable due to mass production."),
      mc("Which is secondary (permanent) storage?", "Solid state drive", ["RAM memory chips", "A CPU register", "Cache memory"], "Secondary storage keeps data when the power is off."),
      mc("Which touchscreen detects a change in electric current when the top layer is touched?", "Capacitive", ["Resistive", "Infra-red only", "Optical"], "Capacitive screens detect a change in current; resistive screens complete a circuit."),
      tx("Describe one drawback of an embedded system. [1]", [["firmware","update","change","fix","repair","specialist","extend","adapt","thrown","e-waste","waste"]], 1, "For example, the firmware is difficult to update; faults are difficult to repair; the functionality cannot easily be extended; faulty devices are thrown away."),
      ASA.pp("9618/12 October/November 2024 · Question 2(a)", "Three different drawbacks: firmware cannot be updated by the user, repair is a specialist task, functionality cannot be extended, devices thrown away (e-waste).",
        [ ASA.text("(a)", 3, "Embedded systems are used in many electronic devices. Describe the drawbacks of embedded systems.",
            [ ["It is difficult to change / update the firmware by the user", ["firmware", "update", "upgrade", "change the program", "reprogram"]], ["Errors cannot be fixed easily // troubleshooting / repairing is a specialist and expensive task", ["fix", "repair", "troubleshoot", "fault", "specialist", "expensive", "error"]], ["Functionality cannot be changed / extended easily // cannot be easily adapted for another task", ["functionality", "extend", "adapt", "another task", "different task", "one task", "single task", "only do one"]], ["Faulty / outdated devices are often thrown away rather than repaired ...", ["thrown away", "throw away", "discard", "dispose", "replace"]], ["... leading to e-waste", ["e-waste", "e waste", "electronic waste", "waste", "environment", "landfill"]] ],
            { lead: "1 mark for each bullet point, maximum 3:", lines: 5 }) ])
    ] },

  { id:"3.1.2a", code:"3.1.2", title:"Buffers, ports and how a printer works",
    concept:
      "<p>The CPU works millions of times faster than a printer. A <b>buffer</b> is a temporary store in memory that sits between the two so the fast device does not have to wait.</p>" +
      "<ol><li>The computer sends the print data to the <b>buffer</b> at <b>computer speed</b>.</li><li>The buffer passes the data to the printer at <b>printer speed</b>.</li><li>The user and the processor can <b>carry on with other work</b> instead of waiting for the slower printer.</li><li>When the buffer is <b>empty</b>, an <b>interrupt</b> is sent to the computer asking for more data.</li></ol>" +
      "<h4>Ports</h4>" +
      tbl(["Port", "Used for", "Key feature"], [["USB", "keyboards, mice, flash drives, VR headsets", "universal standard; fast data transfer"], ["HDMI", "monitors, TVs, projectors", "carries <b>video and audio on one cable</b>"], ["VGA", "older monitors / projectors", "analogue video only"]]) +
      ASA.bufferDiagram({icon:"🖥️",label:"Computer (fast)"}, {icon:"🖨️",label:"Printer (slow)"}, "Watch the tank fill quickly from the computer, then drain slowly out to the printer &mdash; that gap is exactly why the buffer is needed."),
    example:
      "<p>Sending a 100-page document to a laser printer: the data goes to the print buffer in a fraction of a second. You carry on typing while the printer works through the buffer. When the buffer empties, the printer sends an interrupt and the computer sends the next chunk.</p>" +
      "<p>For a justified port question you need <b>two parts</b>: the correct name <i>and</i> a matching reason &mdash; USB: fast transfer speeds; HDMI: video and audio on the same cable.</p>",
    checks:[
      mc("What is a buffer used for when printing?", "To store data temporarily so the CPU does not wait for the printer", ["To make the printer operate much faster", "To store the operating system", "To encrypt the document before printing it"], "A buffer bridges the speed difference."),
      mc("What does a printer send to the computer when its buffer is empty?", "An interrupt", ["A virus warning", "A password", "A URL"], "The interrupt requests more data."),
      mc("Which port carries video and audio on the same cable?", "HDMI", ["VGA", "Serial", "PS/2"], "HDMI carries both."),
      tx("Identify one port for connecting a monitor and justify your choice. [3]", [["hdmi","usb","vga","displayport"],["video","audio","fast","speed","universal","one cable","standard","resolution"]], 2, "HDMI because it transfers video and audio on the same cable (no need for two cables)."),
      ASA.pp("9618/13 October/November 2023 · Question 7(c) and (d)", "Buffer: data goes in at computer speed and out at printer speed, so the computer is free; an empty buffer sends an interrupt. For the port, give a name and a matching reason.",
        [ ASA.text("(c)", 4, "A laser printer is connected to a laptop. Describe how the laser printer makes use of a buffer.",
            [ ["The print instructions and data are sent by the laptop to a buffer (at laptop speed)", ["sent", "send", "stored", "store", "held", "holds", "placed"], ["buffer"]], ["The data is transferred from the buffer to the printer (at printer speed)", ["from the buffer", "buffer to the printer", "printer speed", "buffer sends"]], ["... allowing the user to continue using the laptop // allowing the processor to continue processing", ["continue", "carry on", "free", "other task", "other work", "does not have to wait", "doesn't have to wait", "without waiting"]], ["... instead of waiting for the relatively slower printer", ["slower", "slow", "wait"]], ["When the buffer is empty an interrupt is sent to the laptop", ["empty"], ["interrupt"]], ["... requesting more data", ["more data", "next", "request"]] ],
            { lead: "1 mark for each bullet point, maximum 4:", lines: 6 }),
          ASA.fields("(d)", 1, "Identify one port that could be used to connect a virtual reality headset to the laptop (then justify it below).",
            [ ["Port", ["usb", "hdmi", "displayport", "display port"], "text", "USB (or HDMI)", 1] ],
            { lead: "1 mark for the port name:" }),
          ASA.text("(d) justification", 2, "Justify your choice of port (type the reason).",
            [ ["USB: fast data transfer speeds for data to the headset // HDMI: video and audio on the same cable", ["fast", "speed", "quick", "video and audio", "audio and video", "same cable", "one cable", "high bandwidth", "high resolution", "bandwidth"]], ["USB: universal / popular standard cable // HDMI: no need for two cables", ["universal", "popular", "standard", "common", "widely", "no need for two", "one cable", "single cable", "convenien"]] ],
            { lead: "2 marks for a matching justification:", lines: 2 }) ])
    ] },

  { id:"3.1.3a", code:"3.1.3", title:"RAM and ROM: SRAM, DRAM, EPROM and EEPROM",
    concept:
      tbl(["", "RAM (random access memory)", "ROM (read only memory)"], [["Volatile?", "<b>volatile</b>: contents lost when power is off", "<b>non-volatile</b>: contents kept"], ["Holds", "programs and data in use now (read and write)", "the boot-up instructions (firmware); read only in normal use"]]) +
      tbl(["Type", "Key facts"], [["SRAM (static)", "faster access time, does <b>not need to be refreshed</b>, more expensive, lower bit density; used for <b>cache</b> in the CPU"], ["DRAM (dynamic)", "needs to be <b>refreshed</b> constantly, slower, <b>cheaper</b> and <b>higher bit density</b> (more data per chip); used for main memory"], ["PROM", "programmed <b>once</b> after manufacture"], ["EPROM", "erased by <b>ultraviolet light</b>; must be <b>removed from the circuit board</b>; erases <b>all</b> the data"], ["EEPROM", "erased by an <b>electrical signal</b>; stays in the circuit; can erase <b>parts</b> of the data; used for firmware that is updated"]]) +
      ASA.compareDiagram(
        {icon:"🧠",label:"RAM",note:"volatile &mdash; watch its data flicker away when the power is off",active:"flicker"},
        {icon:"💿",label:"ROM",note:"non-volatile &mdash; its data stays put, power or no power",active:"hi"}),
    example:
      "<p>A laptop uses <b>SRAM</b> for its cache because the CPU needs the fastest possible access (no refresh delay), but uses <b>DRAM</b> for its main memory because it is cheaper and stores more per chip.</p>" +
      "<p>A VR headset keeps its firmware in <b>EEPROM</b>, so the manufacturer can send an update that changes the firmware without removing the chip or erasing it completely first.</p>",
    checks:[
      mc("Why is SRAM used for cache memory?", "It has a faster access time because it does not need refreshing", ["It is much cheaper to manufacture than DRAM", "It stores more data per chip", "It is completely non-volatile"], "SRAM is faster but more expensive."),
      mc("Which memory is erased with ultraviolet light?", "EPROM", ["EEPROM", "SRAM", "DRAM"], "EEPROM uses an electrical signal."),
      mc("Which is a benefit of DRAM over SRAM?", "It is cheaper to manufacture and has a higher bit density", ["It is much faster to access", "It never needs refreshing", "It is completely non-volatile"], "DRAM is cheaper and denser."),
      tx("Give two differences between EPROM and EEPROM. [2]", [["ultraviolet","uv"],["electrical","electric signal","electronic"],["removed","remain","in the circuit","all the data","parts"]], 2, "EPROM uses UV light to erase and EEPROM an electrical signal; EPROM must be removed from the circuit board; EPROM erases all the data, EEPROM can erase parts."),
      ASA.pp("9618/12 October/November 2024 · Question 2(b) and (c)", "DRAM benefit: cheaper / more bits per chip. EPROM vs EEPROM: UV light vs electrical signal; removed from the board vs stays; all data vs parts.",
        [ ASA.text("(b)", 1, "An embedded system has Dynamic RAM (DRAM). Identify one benefit of using DRAM instead of Static RAM (SRAM) in an embedded system.",
            [ ["DRAM is less expensive to manufacture / purchase than SRAM // DRAM has a higher bit density per chip (more data per chip)", ["less expensive", "cheaper", "cheap", "lower cost", "cost less", "higher bit density", "more data per chip", "more data can be stored", "store more", "higher density", "smaller"]] ],
            { lead: "1 mark from:", lines: 2 }),
          ASA.text("(c)", 2, "Give two differences between Erasable Programmable ROM (EPROM) and Electrically Erasable Programmable ROM (EEPROM).",
            [ ["EPROM uses ultraviolet light to erase data whilst EEPROM uses an electrical signal", ["ultraviolet", "uv", "electrical signal", "electric", "electronic"]], ["EPROM has to be removed from the circuit board when changing the data whilst EEPROM remains in the circuit", ["removed", "remove", "taken out", "remains in", "stays in", "in the circuit", "in circuit", "on the circuit board"]], ["EPROM erases all the data, EEPROM can erase parts of the data", ["all the data", "all of the data", "entire", "whole", "parts of", "part of", "specific", "individual", "selective"]] ],
            { lead: "1 mark for each bullet point, maximum 2:", lines: 3 }) ])
    ] },

  { id:"3.1.4a", code:"3.1.4", title:"Sensors, monitoring and control systems",
    concept:
      "<p>A <b>sensor</b> measures a physical quantity (temperature, pressure, light, infra-red, sound, moisture, motion). Its analogue signal is converted to digital for the processor. An <b>actuator</b> is an output device that makes something move or change (a motor, a valve, a heater, a brake).</p>" +
      tbl(["", "Monitoring system", "Control system"], [["Purpose", "checks and reports values; may warn the user", "uses the readings to <b>change</b> the physical process automatically"], ["Actuators", "none (an alarm or sign is only an indicator)", "<b>yes</b>: they change the environment"], ["Feedback", "<b>no feedback</b>: the output does not affect the input", "<b>feedback</b>: the output changes the next input (a closed loop)"], ["Example", "hospital heart monitor; bridge warning sign", "central heating thermostat; automatic braking"]]) +
      ASA.linkDiagram([{icon:"🌡️",label:"Sensor"},{icon:"🧠",label:"Processor"},{icon:"⚠️",label:"Warning sign"}], null, "<b>Monitoring:</b> data flows one way to a display or alarm. Nothing loops back to change the sensor's next reading.") +
      ASA.feedbackLoopDiagram([{icon:"🌡️",label:"Sensor"},{icon:"🧠",label:"Processor"},{icon:"⚙️",label:"Actuator"}], "<b>Control:</b> the loop never stops &mdash; the actuator's action changes the environment, which changes the sensor's NEXT reading. That closed loop is feedback."),
    example:
      "<p><b>Central heating:</b> the temperature sensor reads 17&deg;C (input). The processor compares it with the target of 20&deg;C and switches the heater actuator on. The room warms, so the next sensor reading is higher (the output changed the input = <b>feedback</b>). At 20&deg;C the heater switches off.</p>" +
      "<p>A bridge warning sign that just lights up has <b>no actuator and no feedback</b>: switching the sign on does not change the height or weight readings, so it is a <b>monitoring</b> system. <b>Careful:</b> the mark scheme gives <i>no mark for naming the system</i>, only for the justification.</p>",
    checks:[
      mc("What is the job of an actuator?", "To make a physical change, such as moving a motor", ["To measure the temperature accurately", "To store data permanently", "To encrypt the signals being sent"], "Actuators are output devices that act on the environment."),
      mc("Which feature shows a system is a control system?", "Feedback", ["A display screen", "A keyboard", "A printer"], "Output from a control system changes the next input."),
      mc("Which sensor would best measure the weight of a lorry on a bridge?", "Pressure sensor", ["Light sensor", "Sound sensor", "Humidity sensor"], "Pressure (weight) sensors measure force."),
      tx("Explain why an automatic braking system in a car is a control system. [3]", [["feedback"],["brak","actuator","acts independently","automatic"],["distance","input","sensor","new distance"]], 3, "It uses feedback: the sensor input causes the car to brake, the braking changes the distance to the object, and the new distance is used to decide whether or how hard to brake. It acts independently."),
      ASA.pp("9618/12 October/November 2024 · Question 9", "Name two different sensors AND what each measures. To decide monitoring vs control, look for feedback and actuators - no mark for just naming the system.",
        [ ASA.text("(a)", 2, "A road bridge has a weight limit (10 000 kg) and a height limit (3 m). A sign warns drivers of vehicles that exceed the limits. Identify two different sensors that could be used by the system and describe how each sensor is used by the system.",
            [ ["Infra-red sensor: measure / check the height of the vehicle", ["infra", "ir sensor", "infrared", "ultrasonic", "light sensor", "laser", "proximity"], ["height", "tall"]], ["Pressure sensor: measure / check the weight of the vehicle", ["pressure", "weight sensor", "load sensor", "strain", "force"], ["weigh", "weight", "mass"]] ],
            { lead: "1 mark for each sensor and its use in this system:", lines: 3 }),
          ASA.text("(b)", 2, "Explain whether the bridge warning system is an example of a monitoring system or of a control system.",
            [ ["There is no use of feedback // the warning sign is only an indicator", ["no feedback", "not use feedback", "doesn't use feedback", "does not use feedback", "without feedback", "indicator", "only warns", "only displays"]], ["The turning on of the sign does not affect the input of data from the sensors", ["does not affect", "doesn't affect", "not affect", "no effect", "does not change", "doesn't change", "not change the input", "not change the sensor"]], ["The system does not have any actuators", ["no actuator", "not have any actuator", "doesn't have any actuator", "does not have any actuator", "without actuator", "not use actuator"]] ],
            { lead: "1 mark for each bullet point, maximum 2 (no marks for just naming the system):", lines: 3 }) ])
    ] },

  { id:"3.1.5a", code:"3.1.1", title:"How a laser printer and a 3D printer actually work", nopp:true, /* no verified real 9618 past-paper question on hand for this exact content -- see file header comment */
    concept:
      "<p>The syllabus asks you to describe the <b>principal operation</b> of named hardware devices &mdash; not just what they are for, but the steps inside them.</p>" +
      "<h4>Laser printer</h4>" +
      "<ol><li>A rotating <b>drum</b> is given a static electric charge.</li><li>A <b>laser beam</b> scans across the drum, <b>discharging</b> the points that correspond to the text/image.</li><li>Fine <b>toner</b> powder is attracted only to the discharged areas of the drum.</li><li>The drum rolls over the paper and <b>transfers</b> the toner onto it.</li><li>The paper passes through heated <b>fuser rollers</b>, which melt and press the toner so it bonds permanently to the page.</li></ol>" +
      "<h4>3D printer</h4>" +
      tbl(["Method", "How it builds the object"], [["Direct 3D printing", "a print head moves in the <b>x, y and z</b> directions, laying down <b>melted material</b> in layers, one on top of the other &mdash; like an inkjet printer that builds upward"], ["Binder 3D printing", "a <b>two-stage</b> process: a thin layer of <b>dry powder</b> is spread, then a <b>binding agent</b> is printed onto it to harden the required shape; the next powder layer is added on top and the process repeats"]]) +
      ASA.linkDiagram([{icon:"⚡",label:"Charge drum"},{icon:"🔦",label:"Laser discharges image"},{icon:"🖨️",label:"Toner sticks"},{icon:"📄",label:"Fuse to paper"}], null, "Each stage only works because of the one before it: no charge, nothing for the laser to discharge; no discharge, nowhere for the toner to stick."),
    example:
      "<p>Printing a photo on a laser printer: the laser must scan the drum <b>once for every one of the 4 colours</b> (cyan, magenta, yellow, black) used, each building up a layer of toner, before the fuser bonds the complete image to the page in one pass.</p>" +
      "<p>A hobbyist's desktop 3D printer is almost always <b>direct</b> printing (melted plastic filament through a nozzle); binder printing is more common in <b>industrial</b> use because the two-stage powder-and-binder process can use a wider range of materials.</p>",
    checks:[
      mc("What happens to the laser printer's drum before the laser scans it?", "It is given an electrostatic charge", ["It is lightly coated in toner", "It is heated by the fuser", "It is washed with clean water"], "The drum must be charged first so the laser can selectively discharge parts of it."),
      mc("In a laser printer, where does the toner stick?", "Only to the areas of the drum that the laser has discharged", ["Everywhere on the drum equally", "Only to the paper, never the drum", "Only to the areas that remain charged"], "Toner is attracted to the discharged areas, which correspond to the image."),
      mc("Which 3D printing method uses a two-stage process of dry powder followed by a binding agent?", "Binder 3D printing", ["Direct 3D printing", "Laser printing", "Inkjet printing"], "Binder printing lays powder, then binds it, layer by layer."),
      tx("Describe how a laser printer transfers an image onto paper, once the drum has been charged and scanned by the laser. [3]", [["toner","stick","attract","discharge"],["drum","roll","transfer","onto the paper"],["fuser","heat","melt","press","bond","permanent"]], 3, "Toner sticks to the discharged areas of the drum; the drum transfers the toner onto the paper as it rotates; the paper then passes through heated fuser rollers which melt and press the toner so it bonds permanently.")
    ] },

  { id:"3.1.6a", code:"3.1.1", title:"Magnetic hard disks, optical discs and flash memory: how storage actually works", nopp:true,
    concept:
      "<h4>Magnetic hard disk drive (HDD)</h4>" +
      "<p>A set of spinning <b>platters</b> is coated in magnetic material. A <b>read/write head</b> moves across the platter and magnetises tiny areas to represent 1s and 0s (writing), or senses their magnetic state (reading).</p>" +
      tbl(["Term", "Meaning"], [["Latency", "the lag caused by waiting for the disk to <b>rotate</b> the right sector under the read/write head, plus the time to move the head to the right track"], ["Fragmented", "data is stored in <b>non-consecutive</b> sectors (because of repeated editing and deletion), which <b>slows down</b> access since the head has to jump around more"]]) +
      "<h4>Optical disc (CD / DVD / Blu-ray) reader/writer</h4>" +
      "<p>A <b>laser</b> reads microscopic <b>pits and lands</b> (flat areas) etched into the disc's reflective layer: a change from pit to land (or land to pit) is read as one binary value, no change as the other. <b>Dual layering</b> (used on DVDs and Blu-rays) adds a second, semi-transparent recording layer to roughly double capacity, but <b>birefringence</b> &mdash; the laser light being split into two refracted beams as it passes through the disc &mdash; can cause read errors, especially on dual-layer discs.</p>" +
      "<h4>Solid state drive (SSD) / flash memory</h4>" +
      "<p>Flash memory is a type of <b>EEPROM</b>. It stores each bit by trapping an electric charge in a <b>floating-gate transistor</b> &mdash; there are <b>no moving parts</b>. It is used in SSDs, memory cards and USB flash drives.</p>" +
      ASA.compareDiagram(
        {icon:"💿",label:"Magnetic HDD",note:"spinning platters + a moving head &mdash; latency from rotation and seek time",active:"lo"},
        {icon:"💾",label:"SSD / flash",note:"no moving parts &mdash; faster, more durable, but usually costs more per GB",active:"hi"}),
    example:
      "<p>A fragmented hard disk stores one file's sectors scattered across the platter; the read/write head must physically move back and forth to collect them all, which is far slower than reading the same file from an unfragmented disk (or from an SSD, where there is no physical head to move at all).</p>" +
      "<p>A scratched DVD often fails to play from the point of the scratch onward: the laser cannot correctly resolve the pits and lands under the damaged area, and on a dual-layer disc, birefringence problems make this worse.</p>",
    checks:[
      mc("What causes latency when reading from a magnetic hard disk?", "Waiting for the disk to rotate and the head to seek the right track", ["The speed of the CPU's clock", "The amount of RAM installed", "The colour depth of the display"], "Latency is the mechanical lag of rotation and head movement."),
      mc("Why is a fragmented hard disk slower to read from?", "Its data is stored in non-consecutive sectors, so the head has to move more", ["It has much less storage capacity overall", "It uses a different file format", "It has been infected by some kind of malware"], "Fragmentation scatters a file's data, increasing head movement."),
      mc("How does a solid state drive store data?", "By trapping electric charge in floating-gate transistors, with no moving parts", ["By magnetising particles on a spinning platter", "By etching pits and lands into the surface with a laser", "By storing charge in capacitors that must be refreshed"], "SSDs use flash memory (EEPROM), not magnetic or optical storage."),
      tx("Explain why an optical disc reader can fail to correctly read a scratched, dual-layer DVD. [2]", [["laser","pit","land","reflect","read"],["birefringence","refract","scratch","damage","layer"]], 2, "The laser reads the pattern of pits and lands by reflection; a scratch or the birefringence (double refraction) caused by the extra layer can stop the laser correctly reading that area.")
    ] },

  { id:"3.1.7a", code:"3.1.1", title:"Microphones, speakers and virtual reality headsets", nopp:true,
    concept:
      "<p>A <b>microphone</b> is an input device: sound waves vibrate a diaphragm inside it, producing a varying <b>analogue electrical signal</b>. Since a computer stores and processes digital data, an <b>analogue-to-digital converter (ADC)</b> samples this signal and converts it into binary.</p>" +
      "<p><b>Speakers</b> work in reverse: they are an output device. Digital audio data is converted back to an analogue electrical signal by a <b>digital-to-analogue converter (DAC)</b>, which drives a cone (or diaphragm) to vibrate and reproduce the sound waves.</p>" +
      ASA.linkDiagram([{icon:"🎤",label:"Microphone"},{icon:"🔀",label:"ADC"},{icon:"🧠",label:"Processor"},{icon:"🔀",label:"DAC"},{icon:"🔊",label:"Speaker"}], null, "Analogue goes in, is converted to digital to be processed and stored, then converted back to analogue to be heard again.") +
      "<p>A <b>virtual reality headset</b> is both input and output: it has a screen (often an <b>organic LED, OLED</b>, display) very close to each eye, showing two slightly different images to create a 3D, stereoscopic illusion of depth. It also contains <b>motion sensors</b> that track head movement; this feeds back into the processor so the displayed scene updates in real time as the user looks around &mdash; the same sensor-processor-actuator feedback idea from monitoring and control systems, applied to what the user sees.</p>",
    example:
      "<p>Recording a voice note: the microphone's diaphragm vibrates with your voice (analogue), the ADC samples it thousands of times a second to produce a digital audio file, which is stored. Playing it back sends that digital data through a DAC, producing an analogue signal that drives the speaker.</p>" +
      "<p>Turning your head while wearing a VR headset: the motion sensors detect the movement, the processor recalculates what should be visible from the new angle, and the OLED screens update &mdash; all fast enough that the user does not notice any lag, which is essential for the illusion to feel convincing.</p>",
    checks:[
      mc("Why does a microphone need an ADC?", "To convert its analogue electrical signal into digital data", ["To make the recorded sound much louder overall", "To convert digital data back into an analogue sound signal", "To compress the audio file before saving it"], "A microphone's output is analogue; an ADC converts it to digital."),
      mc("What is the role of a DAC in a speaker system?", "It converts digital audio data into an analogue signal", ["It converts sound waves into digital data", "It stores the audio data permanently on disk", "It amplifies the microphone's input signal"], "DAC = digital-to-analogue converter, used for output devices like speakers."),
      mc("What do the motion sensors in a VR headset provide feedback for?", "Updating the displayed scene in real time as the user's head moves", ["Charging the headset's internal battery pack", "Converting sound to digital data for storage", "Printing a 3D model of the scene"], "Motion sensors track head movement so the processor can update the screen accordingly."),
      tx("Explain why a virtual reality headset needs both a screen and motion sensors to work convincingly. [2]", [["screen","oled","image","display","depth","stereoscopic"],["sensor","motion","track","movement","feedback","update","real time"]], 2, "The screen(s) display stereoscopic images to create the illusion of depth; the motion sensors track head movement and feed back into the processor so the scene updates in real time as the user looks around.")
    ] },

  { id:"3.2.1a", code:"3.2.1", title:"Logic gates and truth tables",
    concept:
      ASA.gateSymbols("These are the exact symbol shapes Cambridge uses in exam diagrams. Notice the pattern: AND is flat-backed, OR is curved and pointed, and a small bubble on the output always means \"NOT\" has been applied (NAND = AND + bubble, NOR = OR + bubble). XOR is an OR shape with an extra curved line at the input.") +
      tbl(["Gate", "Output is 1 when&hellip;", "Memory hook"], [["NOT", "the input is 0 (it flips the input)", "opposite"], ["AND", "<b>both</b> inputs are 1", "all must be 1"], ["OR", "<b>at least one</b> input is 1", "any one"], ["NAND", "NOT AND: 0 only when both inputs are 1", "AND, then flip"], ["NOR", "NOT OR: 1 only when both inputs are 0", "OR, then flip"], ["XOR", "the inputs are <b>different</b>", "one or the other, not both"]]) +
      "<p>Every truth table in this topic has exactly one row per combination of inputs: a table with n inputs needs 2<sup>n</sup> rows. For a single gate (n=2) that is always 4 rows, counted in binary order 00, 01, 10, 11:</p>" +
      tbl(["A", "B", "AND", "OR", "NAND", "NOR", "XOR"], [["0","0","0","0","1","1","0"],["0","1","0","1","1","0","1"],["1","0","0","1","1","0","1"],["1","1","1","1","0","0","0"]]) +
      "<p><b>Truth table method:</b> a table with n inputs has 2<sup>n</sup> rows (3 inputs = 8 rows, in binary counting order 000 to 111). Work out each <b>bracket in its own working column</b>, then combine them.</p>" +
      ASA.gateCycle("XOR", 0, 1, 1, 0, "X is only lit when A and B disagree &mdash; that's the 'different inputs' idea in a single glance."),
    example:
      "<p>For <code>X = (A XOR B) NAND (A AND (B XOR C))</code> take row A=1, B=0, C=1:</p>" +
      "<ul><li>A XOR B = 1 XOR 0 = <b>1</b></li><li>B XOR C = 0 XOR 1 = 1, and A AND 1 = <b>1</b></li><li>1 NAND 1 = <b>0</b></li></ul>" +
      "<p>So X is 0 on that row. Now do all eight rows with the working-space columns; the mark scheme gives one mark for each half of the table.</p>",
    checks:[
      mc("Which symbol shape is used for an OR gate?", "A curved back and a pointed front", ["A flat back and a rounded (D-shaped) front", "A triangle with a small circle at the tip", "A rectangle with two circles"], "AND is D-shaped (flat back, rounded front); OR is curved and pointed; NOT is a triangle with a bubble at the tip."),
      mc("What is the output of an XOR gate when both inputs are 1?", "0", ["1", "Depends on the clock", "Undefined"], "XOR is 1 only when the inputs are different."),
      mc("Which gate gives 0 only when both inputs are 1?", "NAND", ["NOR", "OR", "XOR"], "NAND is the opposite of AND."),
      mc("How many rows does a truth table with 4 inputs have?", "16", ["8", "4", "12"], "2 to the power 4 = 16."),
      tx("State the output of a NOR gate when A = 0 and B = 0, and explain why. [1]", [["1","one"],["neither","both inputs are 0","or gives 0","not or","opposite of or","inverts"]], 2, "The output is 1: OR of 0 and 0 is 0, and NOR inverts it to 1."),
      ASA.pp("9618/12 October/November 2024 · Question 1(a)", "Work out the two XOR columns and the AND column in your head or on paper first. Type the X column for the first four rows (000 to 011), then the last four rows (100 to 111).",
        [ ASA.fields("(a)", 2, "Complete the truth table for the logic expression: X = (A XOR B) NAND (A AND (B XOR C)).<br><table class='ln-table'><tr><th>A</th><th>B</th><th>C</th><th>X</th></tr><tr><td>0</td><td>0</td><td>0</td><td>?</td></tr><tr><td>0</td><td>0</td><td>1</td><td>?</td></tr><tr><td>0</td><td>1</td><td>0</td><td>?</td></tr><tr><td>0</td><td>1</td><td>1</td><td>?</td></tr><tr><td>1</td><td>0</td><td>0</td><td>?</td></tr><tr><td>1</td><td>0</td><td>1</td><td>?</td></tr><tr><td>1</td><td>1</td><td>0</td><td>?</td></tr><tr><td>1</td><td>1</td><td>1</td><td>?</td></tr></table>Type the four X values for each half as four digits with no spaces.",
            [ ["X for rows 000, 001, 010, 011", ["1111"], "bin", "1111", 1], ["X for rows 100, 101, 110, 111", ["1011"], "bin", "1011", 1] ],
            { lead: "1 mark for each correct half of the table:", scheme: tbl(["A", "B", "C", "X"], [["0","0","0","1"],["0","0","1","1"],["0","1","0","1"],["0","1","1","1"],["1","0","0","1"],["1","0","1","<b>0</b>"],["1","1","0","1"],["1","1","1","1"]]) }) ])
    ] },

  { id:"3.2.2a", code:"3.2.2", title:"From a problem, expression or table to a logic circuit",
    concept:
      "<p>You may be asked to go from <b>any one</b> of these to another: a <b>problem statement</b>, a <b>logic expression</b>, a <b>logic circuit</b> or a <b>truth table</b>.</p>" +
      "<ul><li><b>Expression &rarr; circuit:</b> work from the innermost brackets outwards. Each operator in the expression is one gate, so count the gates (<code>NOT ((A AND B) OR (C AND D))</code> needs AND, AND, OR, NOT).</li><li><b>Circuit &rarr; expression:</b> label the output of each gate and write the expression gate by gate from the inputs to the output. <b>Do not simplify</b> unless the question asks.</li><li><b>Table &rarr; expression:</b> look for a pattern in the output column. If X is 1 exactly when B is 0, then X = NOT B.</li><li><b>Problem &rarr; expression:</b> words become gates: 'and' &rarr; AND, 'or' &rarr; OR, 'not' &rarr; NOT, 'but not both' &rarr; XOR.</li></ul>",
    example:
      "<p>Truth table: X = 1 when (A,B,C) = 000, 001, 100, 101. Both rows with B = 0 give 1, and all rows with B = 1 give 0. So X is simply <b>NOT B</b>; A and C make no difference.</p>" +
      "<p><b>Problem statement:</b> 'An alarm sounds if the door is open AND the system is armed, OR if the panic button is pressed.' &rarr; <code>X = (D AND S) OR P</code>.</p>" +
      ASA.circuitDiagram(["D: door open", "S: armed"], "AND", "P: panic", "OR", "X: alarm", "Watch the highlight travel gate to gate: D and S reach the AND gate first, then its result joins P at the OR gate to produce X."),
    checks:[
      mc("A truth table has output 1 only when A and B are both 0 (for any C). Which expression matches?", "A NOR B", ["A NAND B", "A OR B", "A XOR B"], "NOR is 1 only when both inputs are 0."),
      mc("How many gates are needed to draw NOT ((A AND B) OR (C AND D))?", "4", ["2", "3", "5"], "AND, AND, OR, NOT."),
      mc("What does 'do not simplify' mean in a question about writing an expression from a circuit?", "Write the expression gate by gate, exactly as the circuit is drawn", ["Use as few logic gates as possible", "Convert the whole expression to binary", "Leave out all of the NOT gates entirely"], "Write the expression that matches the circuit."),
      tx("Write a logic expression for: an alarm sounds if the door is open (D) and the system is armed (S), or if the panic button (P) is pressed. [2]", [["d and s","(d and s)","s and d"],["or p","p or","or (p)"]], 2, "X = (D AND S) OR P"),
      ASA.pp("9618/13 May/June 2023 · Question 1(a)", "Look at which input controls the output: when B is 0 the output is 1, and when B is 1 the output is 0. Write the expression using the gate that matches.",
        [ ASA.fields("(a)", 1, "Write the logic expression for this truth table:<br><table class='ln-table'><tr><th>A</th><th>B</th><th>C</th><th>X</th></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td></tr><tr><td>0</td><td>0</td><td>1</td><td>1</td></tr><tr><td>0</td><td>1</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td></tr></table>",
            [ ["X =", ["not b", "b not", "!b", "¬b", "b'", "not(b)", "not (b)"], "text", "NOT B", 1] ],
            { lead: "1 mark for:" }),
          ASA.fields("(b) from Nov 2025 · Question 3(a)", 2, "Complete the truth table for X = (A NOR B) NAND (C XOR B). Type the four X values for each half of the table (rows 000 to 111) as four digits with no spaces.",
            [ ["X for rows 000, 001, 010, 011", ["1011"], "bin", "1011", 1], ["X for rows 100, 101, 110, 111", ["1111"], "bin", "1111", 1] ],
            { lead: "1 mark for each correct shaded area, maximum 2 (9618/13 Oct/Nov 2025):" }) ])
    ] },

  { id:"3.2.3a", code:"3.2.2", title:"Reading a drawn circuit: from diagram to expression and truth table", nopp:true,
    concept:
      "<p>So far the circuits have been described in words. In the exam you are often given the <b>circuit itself, already drawn</b>, and asked to work backwards to an expression or a truth table. The method is the same every time:</p>" +
      "<ol><li>Label the <b>output of every gate</b> as you go, left to right &mdash; do not try to jump straight to the final output.</li><li>Write the expression for each labelled output in terms of the gate <b>before</b> it.</li><li>Chain them together to get the final expression. <b>Do not simplify</b> it unless the question says so.</li><li>To get a truth table from the circuit, pick values for every input and trace the signal through the circuit gate by gate, writing down each intermediate output as you go.</li></ol>" +
      ASA.circuitDiagram(["A", "B"], "AND", "C", "OR", "X", "Label the AND gate's output (call it Y = A AND B) before you combine it with C."),
    example:
      "<p>A circuit has two chained gates: inputs A and B go into an AND gate, whose output (call it Y) goes into an OR gate together with input C, giving output X.</p>" +
      "<ul><li>Label the first gate's output: <code>Y = A AND B</code>.</li><li>Write the final gate in terms of Y: <code>X = Y OR C</code>.</li><li>Substitute Y back in: <code>X = (A AND B) OR C</code>.</li></ul>" +
      "<p>To build the truth table, trace A=1, B=0, C=1 through the circuit: Y = 1 AND 0 = 0, then X = 0 OR 1 = 1. Repeat for all 8 rows (2<sup>3</sup> combinations of A, B, C) to complete the table &mdash; exactly the same tracing method works for a circuit with three or four chained gates.</p>",
    checks:[
      mc("When writing an expression from a drawn circuit, what should you do first?", "Label the output of the first gate the signal reaches", ["Try to write the whole expression in one step", "Simplify the whole circuit first", "Assume the inputs are already a truth table"], "Work left to right, labelling each gate's output before combining it with the next."),
      mc("A circuit has A and B into a NAND gate (output Y), then Y and C into an AND gate (output X). What is X?", "X = (A NAND B) AND C", ["X = (A AND B) NAND C", "X = A NAND (B AND C)", "X = A AND B AND C"], "Label the first gate's output as Y = A NAND B, then chain: X = Y AND C."),
      mc("How many rows will the truth table have for a circuit with three inputs?", "8", ["3", "6", "9"], "2 to the power 3 = 8 rows."),
      tx("A circuit has inputs A and B into an OR gate (output Y), then Y and C into a NOR gate (output X). Write the expression for X. [2]", [["(a or b)","a or b"],["nor c","nor(c)","nor (c)"]], 2, "X = (A OR B) NOR C &mdash; label the OR gate's output first, then chain it into the NOR gate."),
      tx("For the circuit above (X = (A OR B) NOR C), trace A=0, B=1, C=0 through the circuit and state the value of X. [2]", [["1","y=1","y = 1"],["0","x=0","x = 0"]], 2, "Y = A OR B = 0 OR 1 = 1. X = Y NOR C = 1 NOR 0 = 0 (NOR is 1 only when both inputs are 0, so 1 NOR 0 = 0).")
    ] }

  ]);
})(typeof window !== "undefined" ? window : this);

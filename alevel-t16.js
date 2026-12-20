/* iLearn A Level topic 16: System software (Cambridge 9618, section 16)
   Textbook: Hodder "Cambridge International AS & A Level Computer Science", chapter 16 (pages 372-409).
   Worked scheduling and page-replacement numbers on this page were calculated by program and checked.
   Past-paper style: 9618/31, /32, /33 May/June 2026 (RPN, compilation, syntax). */
(function(root){
  "use strict";
  var mc = root.ILQ.mc, tx = root.ILQ.tx, fill = root.ILQ.fill;
  function tbl(heads, rows){
    return "<table class='ln-table'><tr>" + heads.map(function(h){ return "<th>" + h + "</th>"; }).join("") + "</tr>" +
      rows.map(function(r){ return "<tr>" + r.map(function(c){ return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>";
  }
  function pre(s){ return "<pre class='ln-pre'>" + s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</pre>"; }
  // a stack drawn as a row of columns (bottom item first in each array)
  function stacks(steps){
    var h = "<table class='ln-table' style='text-align:center'><tr><th>Step</th><th>Item read</th><th>Stack (bottom to top)</th></tr>";
    steps.forEach(function(s, i){ h += "<tr><td>" + (i + 1) + "</td><td>" + s[0] + "</td><td>" + s[1] + "</td></tr>"; });
    return h + "</table>";
  }
  // simple bar chart for a scheduling timeline
  function gantt(parts){
    var tot = parts.reduce(function(a, p){ return a + p[1]; }, 0), h = "<div style='display:flex;border:1px solid currentColor;max-width:100%;overflow:auto'>", t = 0, marks = "<div style='display:flex;max-width:100%'>";
    parts.forEach(function(p){
      var w = Math.max(p[1] / tot * 100, 6);
      h += "<div style='flex:" + w + " 0 0;text-align:center;padding:4px 0;border-right:1px solid currentColor;background:rgba(80,140,220,.18);font-weight:700'>" + p[0] + "</div>";
      marks += "<div style='flex:" + w + " 0 0;font-size:12px'>" + t + "</div>"; t += p[1];
    });
    return h + "</div>" + marks + "<div style='font-size:12px;text-align:right'>" + t + "</div></div>";
  }

  var LESSONS = [

  /* ===================== 16.1 Purposes of an operating system ===================== */
  { id:"16.1a", code:"16.1.1", title:"How an OS maximises the use of resources",
    concept:
      "<p>When a computer is switched on, the <b>BIOS</b> (stored in ROM) starts a <b>bootstrap</b> program. The bootstrap loads part of the operating system into RAM and starts the computer up.</p>" +
      "<p>An operating system manages three groups of resources so that none of them sit idle:</p>" +
      "<ol><li><b>The CPU</b>: scheduling shares CPU time between processes (16.1c to 16.1e).</li><li><b>Memory</b>: the OS decides which programs are in RAM and where (16.1f to 16.1h).</li><li><b>Input/output (I/O)</b>: the OS handles every I/O request, using <b>device drivers</b> for each device.</li></ol>" +
      "<p>I/O devices are very <b>slow</b> compared with the CPU (a keyboard can send up to 50 bits per second, a CPU executes billions of instructions per second). A <b>direct memory access (DMA) controller</b> lets a device transfer data to and from <b>main memory without the CPU</b>:</p>" +
      "<ul><li>The CPU tells the DMA controller what to transfer, then carries on with <b>other tasks</b>.</li><li>The DMA controller transfers the data.</li><li>When the transfer is complete the DMA controller sends an <b>interrupt</b> to the CPU.</li></ul>",
    example:
      "<p>Without DMA, the CPU stays busy for the whole time a large file is copied from disk to RAM (programmed I/O). With DMA, the CPU can run another program during the copy, so CPU time is used more fully. This is one way an OS <b>maximises resource use</b>.</p>",
    checks:[
      mc("What is the role of the BIOS when a computer is first switched on?", "It runs a bootstrap program that loads part of the operating system into RAM", ["It schedules which processes run first", "It compiles the operating system from its source code", "It permanently stores all of the user's documents"], "The bootstrap program, started by the BIOS, loads enough of the OS into RAM to start the computer."),
      mc("Without a DMA controller, how must a large file transfer from disk to RAM be managed?", "The CPU itself must control the whole transfer (programmed I/O), leaving it unable to do other work", ["The transfer happens automatically with no processor involvement at all", "The operating system refuses to carry out the transfer", "The file is transferred directly without using any memory"], "Without DMA, the CPU is kept busy supervising every stage of the transfer."),
      mc("Why must an operating system manage I/O devices so carefully?", "I/O devices operate far more slowly than the CPU, so the CPU must not be left idly waiting for them", ["I/O devices execute billions of instructions every second", "I/O devices never need a device driver", "The CPU cannot process any data faster than an I/O device"], "The large speed gap between the CPU and I/O devices is why mechanisms such as DMA and interrupts exist."),
      mc("After instructing a DMA controller to transfer a block of data, what does the CPU typically do?", "It continues executing other instructions until an interrupt signals that the transfer is complete", ["It halts completely until the transfer finishes", "It repeatedly polls the DMA controller every clock cycle", "It immediately switches off the I/O device"], "The CPU is freed to run other tasks while the DMA controller manages the transfer."),
      tx("Explain how a DMA controller helps an operating system to maximise use of the CPU. [2]", [["without the cpu","not use the cpu","independently","free the cpu","frees the cpu"],["other tasks","other processes","at the same time","meanwhile","while"],["interrupt"]], 2, "The DMA controller transfers data between an I/O device and memory without involving the CPU, so the CPU is free to carry out other tasks during the transfer, and is notified by an interrupt once the transfer is complete.")
    ] },

  { id:"16.1b", code:"16.1.2", title:"The user interface and the kernel",
    concept:
      "<p>The operating system <b>hides the complexity of the hardware</b> from the user. It does this by:</p>" +
      "<ul><li>providing a <b>user interface</b>, usually a <b>GUI</b> (icons, windows, menus) instead of typing commands in a CLI;</li><li>using <b>device drivers</b> so the user and programs do not need to know how each device works;</li><li>simplifying <b>saving and retrieving data</b>: the user chooses a file name and folder, the OS finds free sectors and keeps track of them;</li><li>running <b>background utilities</b> (virus scanning, updates) without the user's attention.</li></ul>" +
      "<p>The <b>kernel</b> is the core of the OS. It communicates between the hardware, software and memory and is responsible for <b>process management, memory management, device management, interrupt handling and file/I/O communication</b>.</p>",
    example:
      "<p>To copy a file on an old system the user had to type a command such as <code>copy C:\\windows\\myfile.txt</code>. On a modern system the user drags the file icon into a folder; the OS works out the physical location of the file, issues the instructions to the drives and updates the file records. The user only moves the mouse.</p>",
    checks:[
      mc("A newly attached printer requires a device driver. Why?", "It translates the operating system's general print requests into the specific commands the printer's hardware understands", ["It permanently stores every document ever printed", "It allows the printer to compile source code directly", "It schedules which processes are allowed to run next"], "Device drivers let the OS and applications use hardware without knowing its internal workings."),
      mc("Which of these is carried out directly by the kernel?", "Allocating memory to each running process", ["Displaying desktop icons and windows", "Running a scheduled virus scan", "Translating source code into object code"], "The kernel's responsibilities include process, memory, device and interrupt management, not the GUI or translation software."),
      mc("How does an OS simplify saving a file for the user?", "The user supplies only a file name and folder, while the OS finds and tracks the free disk sectors used", ["The user must specify the exact physical sector numbers to use", "The OS requires the user to defragment the disk before every save", "The user must write the file in machine code before saving"], "The OS hides the physical storage details from the user."),
      mc("Which is an example of a background utility an OS might run without the user's direct attention?", "Automatically checking for and installing software updates", ["Compiling a program the user is writing", "Displaying the contents of a word-processed document", "Executing a single arithmetic instruction"], "Background utilities, such as update checks or virus scans, run without needing the user to start or supervise them."),
      tx("State two functions carried out by the kernel of an operating system. [2]", [["process management","processes","scheduling"],["memory management","memory"],["device management","devices","drivers"],["interrupt handling","interrupts"]], 2, "The kernel is responsible for process management, memory management, device management, interrupt handling, and file/I/O communication.")
    ] },

  { id:"16.1c", code:"16.1.3", title:"Multitasking and process states",
    concept:
      "<p>A <b>process</b> is a program that has started to be executed. <b>Multitasking</b> lets the computer hold several processes at once. The kernel overlaps them so that it looks as if they all run together. The OS <b>scheduler</b> decides which process uses the CPU next.</p>" +
      "<p>A <b>process control block (PCB)</b> stores everything needed to restart a process: process ID, current state, register values (PC, ACC...), priority, scheduling information and resources it may use.</p>" +
      "<p>Each process is always in one of three states:</p>" +
      tbl(["State", "Meaning"], [["<b>Running</b>", "The process is using the CPU"], ["<b>Ready</b>", "The process could run and is waiting in the ready queue for CPU time"], ["<b>Blocked</b>", "The process is waiting for an event or an I/O operation to finish; it cannot run even if the CPU is free"]]) +
      tbl(["Change", "Why it happens"], [
        ["ready → running", "The scheduler gives the process CPU time"],
        ["running → ready", "Its time slice ends (timer interrupt) or a higher-priority process is ready"],
        ["running → blocked", "It needs an I/O operation or an event"],
        ["blocked → ready", "The I/O operation or event it was waiting for has completed"]]) +
      "<p><b>Pre-emptive</b> scheduling can interrupt a running process (time slice ends or a more important process arrives). <b>Non-pre-emptive</b> scheduling lets a process keep the CPU until it finishes or blocks.</p>",
    example:
      "<p>A word processor waits for a file to load from the disk: it moves from <b>running</b> to <b>blocked</b>. When the disk has finished, an interrupt moves it from <b>blocked</b> to <b>ready</b> (not straight to running). The scheduler later moves it from ready to running.</p>" +
      "<p><b>Exam trap:</b> a blocked process never goes directly to running.</p>",
    checks:[
      mc("A running process requests data from the keyboard that has not yet been typed. Which state transition occurs?", "running → blocked", ["running → ready", "blocked → ready", "ready → running"], "The process cannot continue until the keyboard input is available, so it is moved out of the running state into blocked."),
      mc("A blocked process's awaited resource becomes available. Which state does it move to next?", "Ready", ["Running", "Terminated", "It stays blocked until manually resumed"], "It must wait in the ready queue for the scheduler to give it the CPU; it does not go straight to running."),
      mc("Other than the time slice ending, what else can cause a running→ready transition under pre-emptive scheduling?", "A higher-priority process becomes ready to run", ["The process requests a disk read", "The process is deleted from the PCB list", "The CPU's clock speed is reduced"], "A pre-emptive scheduler can interrupt a running process if a more urgent one needs the CPU."),
      mc("Which of these is stored in a process's PCB?", "Its process ID, current state, register values and priority", ["The entire compiled object code for every program on the computer", "A list of every file ever opened by any user", "The physical wiring diagram of the CPU"], "The PCB holds exactly what is needed to suspend and later restart a process."),
      tx("Explain why a process that has just finished waiting for an I/O operation moves to the ready state rather than directly to the running state. [2]", [["scheduler","decide","chooses"],["cpu may be busy","another process","other process using","wait its turn"]], 2, "The CPU may currently be running another process, so the scheduler must decide when to give the newly available process the CPU; it therefore joins the ready queue rather than running immediately.")
    ] },

  { id:"16.1d", code:"16.1.3", title:"Scheduling algorithms: FCFS, SJF, SRTF and round robin",
    concept:
      "<p>The scheduler (low-level scheduling) picks which process in the ready queue runs next. Four routines:</p>" +
      "<ul><li><b>First come first served (FCFS)</b>: a queue (FIFO); processes run in the order they arrive, to completion. Non-pre-emptive.</li><li><b>Shortest job first (SJF)</b>: the process with the smallest burst time runs next, to completion. Non-pre-emptive. Needs the burst times in advance.</li><li><b>Shortest remaining time first (SRTF)</b>: pre-emptive version of SJF. When a new process arrives with a shorter time than the <b>remaining</b> time of the running process, the running process is pre-empted.</li><li><b>Round robin</b>: each process gets a fixed <b>time slice (quantum)</b>. At the end of the slice the process goes to the back of the ready queue and the context is saved in its PCB (a <b>context switch</b>). Pre-emptive and fair.</li></ul>" +
      "<p><b>Waiting time</b> = (time the process finishes) − (arrival time) − (burst time). The average waiting time is used to compare algorithms. SJF/SRTF give the lowest average, but a long process may be <b>starved</b>.</p>",
    example:
      "<p>Four processes arrive together with burst times P1 = 23 ms, P2 = 4 ms, P3 = 9 ms, P4 = 3 ms.</p>" +
      "<p><b>FCFS</b> (order P1, P2, P3, P4):</p>" + gantt([["P1", 23], ["P2", 4], ["P3", 9], ["P4", 3]]) +
      "<p>Waits: 0, 23, 27, 36. Average = 86 ÷ 4 = <b>21.5 ms</b>.</p>" +
      "<p><b>SJF</b> (order P4, P2, P3, P1):</p>" + gantt([["P4", 3], ["P2", 4], ["P3", 9], ["P1", 23]]) +
      "<p>Waits: 0, 3, 7, 16. Average = 26 ÷ 4 = <b>6.5 ms</b>.</p>" +
      "<p><b>Round robin</b>, quantum 5 ms (P2 and P4 finish inside one slice):</p>" + gantt([["P1", 5], ["P2", 4], ["P3", 5], ["P4", 3], ["P1", 5], ["P3", 4], ["P1", 13]]) +
      "<p>Finish times: P1 = 39, P2 = 9, P3 = 26, P4 = 17. Waiting times = finish − burst: 16, 5, 17, 14. Average = 52 ÷ 4 = <b>13 ms</b>.</p>" +
      "<p><b>SRTF with arrivals</b> (P1 at 0, P2 at 1, P3 at 2, P4 at 3 with the same burst times): P1 runs 0 to 1, P2 runs 1 to 5 (at time 3 P4 needs 3 ms but P2 has 2 ms left, so P2 carries on), P4 runs 5 to 8, P3 runs 8 to 17, P1 runs 17 to 39. Waits: P1 = 39 − 0 − 23 = 16, P2 = 5 − 1 − 4 = 0, P3 = 17 − 2 − 9 = 6, P4 = 8 − 3 − 3 = 2. Average = 24 ÷ 4 = <b>6 ms</b>.</p>",
    checks:[
      mc("Three processes P1, P2 and P3 all arrive at time 0 with burst times 8, 2 and 5 ms. What is the average waiting time under FCFS (order P1, P2, P3)?", "6 ms", ["3 ms", "5 ms", "9 ms"], "Waits are 0, 8 and 10; the total is 18, so the average is 18 ÷ 3 = 6 ms."),
      mc("Using the same three processes, what is the average waiting time under shortest job first?", "3 ms", ["6 ms", "5 ms", "9 ms"], "Order P2, P3, P1 gives waits 0, 2 and 7; total 9; average 3 ms."),
      mc("Using the same three processes, what is the average waiting time under round robin with a quantum of 4 ms?", "6.67 ms (to 2 decimal places)", ["4 ms exactly", "5 ms exactly", "10 ms exactly"], "With a 4 ms slice the order is P1 (0-4), P2 (4-6, finishes), P3 (6-10), P1 (10-14, finishes), P3 (14-15, finishes). Waiting time = finish − burst: P1 = 14 − 8 = 6, P2 = 6 − 2 = 4, P3 = 15 − 5 = 10. Total 20, average 20 ÷ 3 = 6.67 ms."),
      mc("Which scheduling routine is pre-emptive and always runs the process with the least time still to run?", "Shortest remaining time first", ["First come first served", "Shortest job first", "Round robin"], "SRTF re-checks the remaining times whenever a new process arrives, pre-empting the running process if necessary."),
      mc("Which scheduling algorithms risk starving a long process of CPU time?", "Shortest job first and shortest remaining time first", ["First come first served and round robin", "Round robin only", "First come first served only"], "A steady stream of short jobs can keep being chosen ahead of a long one under SJF or SRTF."),
      tx("Explain one advantage and one disadvantage of shortest job first scheduling compared with first come first served. [2]", [["lower","smaller","reduces","shorter","less"],["starv","long process","long job","wait a long time","never run"]], 2, "An advantage is that SJF gives a lower average waiting time than FCFS; a disadvantage is that a long process can be starved of CPU time if shorter processes keep arriving ahead of it.")
    ] },

  { id:"16.1e", code:"16.1.3", title:"Interrupts and the kernel",
    concept:
      "<p>An <b>interrupt</b> is a signal that makes the processor stop its current task. The kernel handles it. The processor looks for interrupts at the end of each fetch-execute cycle. Types of interrupt:</p>" +
      "<ul><li><b>Device (hardware) interrupt</b>: e.g. printer out of paper, key pressed, DMA transfer complete.</li><li><b>Exception</b>: an instruction fault, e.g. divide by zero, an undefined op-code, stack overflow.</li><li><b>Trap (software interrupt)</b>: a program asks the OS for a service, e.g. a disk read.</li></ul>" +
      "<p><b>Handling an interrupt:</b></p>" +
      "<ol><li>The source of the interrupt is identified and its priority checked: each interrupt has an <b>interrupt priority level (IPL)</b> from 0 to 31 (e.g. power failure 31, clock 24, I/O devices 20 to 23). The running task is suspended only if the new IPL is <b>higher</b> than the current task's level; a lower one waits.</li><li>The state of the current task (registers, PC) is <b>saved on the kernel stack</b>.</li><li>Other interrupts are disabled while the handler runs (or only higher ones allowed).</li><li>The kernel looks up the address of the <b>interrupt service routine (ISR)</b> in the <b>interrupt dispatch table (IDT)</b> and runs it.</li><li>The saved state is <b>restored</b> from the stack and the original task continues; interrupts are enabled again.</li></ol>",
    example:
      "<p>A process is running when a key is pressed (IPL 21). The kernel saves the process registers on the kernel stack, finds the keyboard ISR in the IDT, and runs it. When the ISR finishes, the registers are restored and the process carries on exactly where it stopped. If a power-fail interrupt (IPL 31) arrives during the ISR, it takes priority; the key-press handling is put on hold.</p>",
    checks:[
      mc("A running program executes a system call asking the OS to read from disk. Which type of interrupt is this?", "A trap (software interrupt)", ["A device (hardware) interrupt", "An exception", "A power failure interrupt"], "A trap occurs when a program itself deliberately requests an OS service."),
      mc("An undefined op-code is encountered during execution. Which type of interrupt occurs?", "An exception", ["A device interrupt", "A trap", "A context switch"], "A fault caused by the instruction itself, such as an undefined op-code, is classed as an exception."),
      mc("A task is running when a new interrupt arrives with a lower IPL than the current task's level. What happens?", "The current task keeps running and the new interrupt must wait", ["The current task is suspended immediately regardless of priority", "The new interrupt is discarded and never serviced", "The CPU's clock speed is automatically increased"], "Only an interrupt with a higher priority level than the current task can suspend it."),
      mc("Where does the kernel look up the address of the routine that should service a given interrupt?", "The interrupt dispatch table (IDT)", ["The page table", "The process control block", "The symbol table"], "The IDT links each interrupt type to its interrupt service routine."),
      tx("Explain the role of the interrupt priority level (IPL) in deciding whether a running task is suspended. [2]", [["compare","priorit","ipl"],["higher","only if higher","greater than"]], 2, "Each interrupt has an IPL; the kernel compares the new interrupt's IPL with that of the currently running task, and the task is only suspended if the new interrupt's IPL is higher.")
    ] },

  { id:"16.1f", code:"16.1.4", title:"Memory management: paging and segmentation",
    concept:
      "<p>The OS must decide <b>which processes are in main memory and where</b> (memory optimisation), allocate memory when a process starts, and release it when it ends.</p>" +
      "<p><b>Paging.</b> Logical memory (what the program sees) is divided into fixed-size blocks called <b>pages</b>; physical memory (RAM) is divided into blocks of the same size called <b>frames</b>. Pages are loaded into any free frames; they need not be next to each other. Each process has a <b>page table</b> that maps page numbers to frame numbers, and holds status flags: <b>presence (P)</b>, <b>accessed (A)</b>, <b>dirty/modified (D)</b>, read/write, and the time of entry.</p>" +
      "<p><b>Segmentation.</b> Logical memory is divided into <b>variable-size segments</b> that match the program's logical parts (a procedure, an array, a record). A <b>segment map table</b> holds, for each segment, its number, size and start address in physical memory.</p>" +
      tbl(["Paging", "Segmentation"], [
        ["Fixed-size blocks (pages)", "Variable-size blocks (segments)"],
        ["Can cause <b>internal</b> fragmentation (the last page is not full)", "Can cause <b>external</b> fragmentation (gaps between segments)"],
        ["Page size is set by the hardware; invisible to the programmer", "Segments are visible to the programmer, who gives a segment number and an offset"],
        ["Page table: page number → frame", "Segment map table: segment number, size, start address"],
        ["Procedure and its data may be split across pages", "Procedures and their data can be kept in separate segments"]]),
    example:
      "<p>A program has 4 pages, 0 to 3. Page table: page 0 → frame 1, page 1 → frame 4, page 2 → frame 3, page 3 → frame 7. The CPU asks for an address in page 2; the memory management unit looks it up and finds it is in frame 3 of RAM.</p>" +
      "<p>For segmentation: segment 2 has size 700 and starts at address 1400, so offset 150 within segment 2 is at physical address 1400 + 150 = 1550 (the offset must be smaller than the size).</p>",
    checks:[
      mc("A page table entry has its dirty (modified) flag set to 1. What does this indicate?", "The page's contents have been changed since it was loaded into memory", ["The page has never been accessed", "The page is permanently locked in memory", "The page has been deleted from the page table"], "The dirty flag shows that the frame's contents no longer match the copy on disk, so it must be written back before being replaced."),
      mc("A segment starts at physical address 3200 and has size 400. Which physical address corresponds to offset 120 within the segment?", "3320", ["3080", "3600", "120"], "Physical address = start address + offset = 3200 + 120 = 3320, which is valid since 120 is less than the segment size 400."),
      mc("Why can paging cause internal fragmentation?", "The last page allocated to a process is often not completely filled with data", ["Pages can be of different sizes within the same process", "Gaps are left between pages as they are loaded and removed", "The page table itself takes up all of main memory"], "Unused space within a page that is otherwise allocated is wasted, causing internal fragmentation."),
      mc("Why can segmentation cause external fragmentation?", "Gaps of unused memory appear between segments as they are loaded and removed over time", ["Every segment must be exactly the same size", "The segment map table runs out of space immediately", "A segment can never be larger than a single page"], "Variable-sized segments loaded and removed at different times leave scattered gaps of free memory between them."),
      tx("Explain what is stored in a segment map table. [2]", [["segment number","segment id"],["size","length"],["start address","base address","physical address"]], 2, "A segment map table stores, for each segment, its segment number, its size, and the physical start address at which it begins in memory.")
    ] },

  { id:"16.1g", code:"16.1.4", title:"Virtual memory and disk thrashing",
    concept:
      "<p>When RAM is full, the OS can use part of the hard disk (or SSD), called <b>swap space</b>, as an extension of RAM. <b>Virtual memory = RAM + swap space.</b> It is usually implemented with <b>demand paging</b>: a page is loaded into RAM only when it is actually needed.</p>" +
      "<p><b>How a program accesses data</b>: the program uses a <b>virtual (logical) address</b>; the memory management unit uses the page table to translate it to a <b>physical address</b>. If the page is not in RAM (presence flag P = 0) a <b>page fault</b> occurs: the page is loaded from disk into a frame, the page table is updated, and the instruction is repeated.</p>" +
      "<p><b>Benefits:</b> programs can be larger than RAM; more programs can be in memory at once (multitasking); only needed parts are loaded; no need to buy extra RAM.</p>" +
      "<p><b>Disk thrashing.</b> If too many programs are running and RAM is small, pages are swapped between RAM and disk constantly. The computer spends more time moving pages than running instructions; performance falls sharply and, at the <b>thrash point</b>, processing almost stops. It also causes a high amount of disk head movement and wear.</p>" +
      "<p><b>To reduce thrashing:</b> install <b>more RAM</b>; run <b>fewer programs</b> at the same time; use a better page replacement algorithm; (a larger swap file does not solve it).</p>",
    example:
      "<p>A laptop with 4 GiB of RAM has 15 browser tabs, a video editor and a game open. The OS keeps swapping pages to disk and back. Every click takes seconds, the disk light stays on. This is thrashing. Closing programs or adding RAM fixes it.</p>" +
      "<p><b>Exam trap:</b> do not confuse <b>virtual memory</b> (uses disk to extend RAM) with a <b>virtual machine</b> (software emulation of a whole computer).</p>",
    checks:[
      mc("A computer's performance collapses almost completely because of constant page swapping. What is this extreme point called?", "The thrash point", ["The page fault", "The context switch", "The null pointer"], "At the thrash point, the computer spends nearly all its time moving pages and almost none executing instructions."),
      mc("Which combination of storage makes up virtual memory?", "RAM together with swap space on the hard disk or SSD", ["Only the RAM currently in use", "Only the hard disk's swap space", "Cache memory together with registers"], "Virtual memory = RAM + swap space, giving the illusion of more memory than is physically installed."),
      mc("Which action would NOT help to reduce disk thrashing?", "Increasing the size of the swap file on disk", ["Installing more RAM", "Running fewer programs at the same time", "Using a better page replacement algorithm"], "A larger swap file does not reduce the constant swapping between RAM and disk that causes thrashing."),
      mc("What triggers demand paging to load a particular page into RAM?", "The page is referenced by the running program and its presence flag is currently 0", ["Every page of every program is loaded as soon as the computer starts", "The scheduler requests it at a fixed time interval", "The user manually selects which pages to load"], "Demand paging loads a page only when it is actually needed, not in advance."),
      tx("Distinguish between a virtual machine and virtual memory. [2]", [["virtual machine","emulate","whole computer","software-based computer","hardware and software"],["virtual memory","ram","swap","disk","extend","extra memory"]], 2, "A virtual machine is a software-based emulation of an entire computer system (hardware and software), whereas virtual memory uses disk-based swap space to extend the amount of memory available beyond the physical RAM.")
    ] },

  { id:"16.1h", code:"16.1.4", title:"Page replacement algorithms",
    concept:
      "<p>When a page fault occurs and <b>all frames are full</b>, the OS must choose a page to replace. If the page chosen has been <b>modified (dirty, D = 1)</b>, it must first be written back to disk; an unmodified page can simply be overwritten. The aim of every algorithm is to <b>minimise page faults</b>.</p>" +
      tbl(["Algorithm", "Which page is replaced?", "Notes"], [
        ["<b>FIFO</b> (first in first out)", "The page that has been in memory longest (a queue)", "Simple, but ignores how often a page is used; suffers <b>Belady's anomaly</b>: more frames can give more faults"],
        ["<b>LRU</b> (least recently used)", "The page that has not been used for the longest time", "Needs a record of use; usually good"],
        ["<b>Optimal</b>", "The page that will not be needed for the longest time in the future", "Fewest faults possible, but <b>cannot be implemented</b> (the future is unknown); used for comparison"],
        ["<b>Clock / second chance</b>", "A pointer moves round a circular queue; a page with R = 1 is given a second chance (R set to 0), the first page with R = 0 is replaced", "Approximates LRU cheaply"]]),
    example:
      "<p>Reference string 7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2 with <b>3 frames</b>:</p>" +
      tbl(["Algorithm", "Page faults"], [["FIFO", "10"], ["LRU", "9"], ["Optimal", "7"]]) +
      "<p>Optimal is always the lowest. Belady's anomaly: with FIFO and the string 1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5, using <b>3 frames</b> gives 9 faults but <b>4 frames</b> gives 10 faults.</p>",
    checks:[
      mc("Which page replacement algorithm approximates LRU cheaply using a circular queue and a reference bit for each page?", "Clock (second chance)", ["FIFO", "Optimal", "Shortest job first"], "The clock algorithm gives a page with R = 1 a second chance before replacing the next page with R = 0."),
      mc("What must happen before a dirty (modified) page can be replaced?", "Its contents must be written back to disk", ["It must first be moved to a different frame", "It is simply overwritten with no further action", "The page table must be deleted"], "A modified page's changes would otherwise be lost, since the copy on disk is now out of date."),
      mc("What does Belady's anomaly describe?", "That, for some algorithms such as FIFO, adding more frames can sometimes increase the number of page faults", ["That the optimal algorithm can be implemented in practice after all", "That LRU always produces more page faults than FIFO", "That dirty pages never need to be written back to disk"], "This counter-intuitive result can occur with FIFO page replacement."),
      mc("Which page replacement algorithm is used only as a theoretical benchmark, since it needs knowledge of future page references?", "Optimal", ["FIFO", "LRU", "Clock"], "The optimal algorithm replaces the page that will not be needed for the longest time in the future, which cannot be known in advance."),
      tx("Explain why the LRU (least recently used) algorithm usually performs well in practice. [2]", [["recently used","used again","likely","locality","used recently"],["past","previous","pattern","behaviour","future behaviour","not used for the longest","soon be needed"]], 2, "LRU is based on the principle that a page used recently is likely to be used again soon (locality of reference), so replacing the page not used for the longest time usually avoids removing pages that will soon be needed.")
    ] },

  /* ===================== 16.2 Translation software ===================== */
  { id:"16.2a", code:"16.2.1", title:"Interpreters and compilers",
    concept:
      "<p>A program written in a high-level language must be <b>translated</b> before the CPU can execute it.</p>" +
      tbl(["Compiler", "Interpreter"], [
        ["Translates the <b>whole</b> program into <b>object code</b> (machine code) before it runs", "Translates and executes the program <b>one statement at a time</b>; <b>no object code</b> is produced"],
        ["The object code can be run many times <b>without recompiling</b>; runs fast", "The interpreter must be present <b>every time</b> the program runs; runs slower"],
        ["All errors are reported after analysing the program", "Execution stops at the first error, so errors are found and fixed one by one while testing"],
        ["The source code can be kept secret (only object code is distributed)", "Good for developing and testing; also for running the same program on different machines"]]) +
      "<p>The interpreter checks a statement, executes it, then returns to the interpreter for the next one. Both compilers and interpreters build a <b>symbol table</b> (names of variables and constants, types, tokens); the interpreter also allocates memory for the variables.</p>",
    example:
      "<p>A teacher tests a short program while writing it: an <b>interpreter</b> runs each line immediately and shows the error on the line that failed. When the finished program is sold to customers, the developer uses a <b>compiler</b> and supplies only the object code.</p>",
    checks:[
      mc("A company wants to sell its finished application without revealing its source code. Which translator should it use to prepare the program?", "A compiler", ["An interpreter", "Neither; distribution must include the source code", "Both at the same time, run together"], "A compiler produces object code for distribution, keeping the original source code private; an interpreter requires the source code to be present at run time."),
      mc("Why is an interpreter useful while developing and testing a new program?", "Execution stops at the first error, so each error can be found and fixed where it occurs", ["It produces object code that runs without the interpreter", "It only reports errors after the whole program has been checked", "It always runs faster than compiled object code"], "Interpreters check and execute one statement at a time, halting as soon as an error is reached."),
      mc("Which structure is built during translation by both a compiler and an interpreter?", "A symbol table", ["A page table", "A process control block", "A segment map table"], "Both translators record identifiers such as variable and constant names, together with their types, in a symbol table."),
      mc("Why can compiled object code be run repeatedly without the compiler being present again?", "The whole program has already been translated into machine code in one pass", ["The compiler is automatically copied into the object code", "Object code is just the unmodified source code", "The processor translates the object code itself at run time"], "Compilation is a one-off process; the resulting object code can be executed directly by the CPU."),
      tx("Explain one reason a developer distributing a finished commercial application would choose to compile it rather than use an interpreter. [2]", [["faster","speed","runs quickly","performance"],["secret","source code hidden","not revealed","protect"]], 2, "Compiling produces object code that executes directly and so runs faster than an interpreted program, and it allows the source code to be kept secret since only the object code is distributed.")
    ] },

  { id:"16.2b", code:"16.2.2", title:"The four stages of compilation",
    concept:
      "<p>A compiler translates source code to object code in <b>four stages</b>:</p>" +
      "<ol><li><b>Lexical analysis</b>: removes white space and comments; <b>tokenises</b> the program, replacing each keyword and symbol with a token from the <b>keyword table</b>; adds identifiers (variables, constants) to the <b>symbol table</b>. Output: a list of tokens.</li><li><b>Syntax analysis (parsing)</b>: checks the token list against the grammar rules (BNF) of the language. Syntax errors are reported (with the statement); if there are errors, code generation is <b>not</b> attempted.</li><li><b>Code generation</b>: produces the <b>object code</b> (machine code, or intermediate code that is converted later). Library routines may be linked in.</li><li><b>Optimisation</b>: improves the object code so it uses less time, memory or CPU resources, e.g. removing repeated calculations.</li></ol>",
    example:
      "<p>Source: <code>z = x + y</code>. Keyword table: = → 01, + → 02. Symbol table: X → 81, Y → 82, Z → 83. After lexical analysis the line becomes <b>83 01 81 02 82</b>.</p>" +
      "<p>Syntax analysis of <code>z + x + y</code> gives 83 02 81 02 82 and finds an error: the = token (01) was expected in the second position.</p>" +
      "<p>Optimisation: <code>w = x + y</code> then <code>v = x + y + z</code> can be changed to <code>w = x + y</code> then <code>v = w + z</code>, so x + y is calculated only once.</p>",
    checks:[
      mc("During which stage of compilation are syntax errors reported, so that code generation is not attempted?", "Syntax analysis", ["Lexical analysis", "Code generation", "Optimisation"], "If parsing the token list against the grammar rules finds an error, code generation does not take place."),
      mc("Which stage of compilation may link in library routines while producing machine code?", "Code generation", ["Lexical analysis", "Syntax analysis", "Optimisation"], "Code generation produces the object code and can link in any library routines the program needs."),
      mc("What is removed from the source code during lexical analysis?", "White space and comments", ["Syntax errors", "Library routines", "Repeated calculations"], "Lexical analysis strips out white space and comments while tokenising the program."),
      mc("Using the keyword table = → 01, + → 02 and symbol table A → 71, B → 72, C → 73, what is the token list for c = a + b?", "73 01 71 02 72", ["71 01 73 02 72", "73 02 71 01 72", "01 73 02 71 72"], "C, =, A, +, B, replaced in order by their tokens from the symbol and keyword tables."),
      mc("What is a typical result of the optimisation stage of compilation?", "A repeated calculation is identified and performed only once", ["A syntax error in the source code is automatically corrected", "A new variable name is added to the symbol table", "The source code is translated into tokens for the first time"], "Optimisation improves the object code, for example by removing unnecessary repeated calculations."),
      tx("Describe what happens during the optimisation stage of compilation. [2]", [["improve","improves","better","more efficient"],["less time","less memory","fewer resources","faster","smaller"],["repeat","repeated calculation","duplicate"]], 2, "The object code produced by code generation is improved so that it uses fewer resources, such as less time or memory, for example by removing calculations that are needlessly repeated.")
    ] },

  { id:"16.2c", code:"16.2.3", title:"Syntax diagrams: the grammar map",
    concept:
      "<p>Every programming language has a <b>grammar</b> (its <b>syntax</b>): the exact rules for what counts as a valid statement. During syntax analysis the compiler checks your program against these rules, a bit like a spell checker for code.</p>" +
      "<p>One way to write the rules is a <b>syntax diagram</b>. Think of it as a <b>train-track map</b>: you start at the dot on the left, follow the arrows, and a string is <b>valid</b> only if you can reach the exit arrow on the right by spelling it out, one character at a time.</p>" +
      "<h4>The pieces of the map</h4>" +
      tbl(["Part of the diagram", "Meaning"], [
        ["Oval or circle", "A <b>terminal</b>: a character or word typed exactly as shown. Nothing more to define."],
        ["Rectangle", "A <b>non-terminal</b>: the name of <b>another diagram</b>. Go and follow that diagram, then come back."],
        ["Arrows in a line", "A <b>sequence</b>: the items must appear in that order."],
        ["Paths one above the other", "<b>Alternatives</b>: choose exactly one path."],
        ["An arrow that loops back", "<b>Repetition</b>: the item can be used again, and again."],
        ["A path that skips an item", "The item is <b>optional</b>."]
      ]) +
      "<p>Start with the first animation (the five track pieces), then follow real strings through the diagrams in the second one.</p>",
    example:
      "<p><b>Worked example.</b> A <i>variable</i> is a letter (A, B or C) followed by a digit (1, 2 or 3). The diagram for <i>variable</i> has two rectangles in a line, and the <i>letter</i> and <i>digit</i> diagrams each have alternative paths.</p>" +
      "<ul><li><b>B3</b> is valid: go to the letter diagram and take B, then the digit diagram and take 3.</li><li><b>CC</b> is invalid: after the letter, the next item must be a digit.</li><li><b>3B</b> is invalid: the letter must come first.</li><li><b>D1</b> is invalid: D is not one of the ovals in the letter diagram.</li><li><b>A4</b> is invalid: 4 is not one of the digit ovals.</li></ul>" +
      "<p><b>Loops and bypasses.</b> If the <i>digit</i> rectangle has an arrow looping back, the digit can be repeated (7, 42, 1032 ...). If a path goes round it, it is optional (A and A3 are both fine).</p>" +
      "<p><b>Exam tip:</b> past papers ask you to complete or draw a syntax diagram and to say whether given strings are valid. Check <b>every character in order</b>, and remember a rectangle means 'go and follow another diagram'.</p>",
    checks:[
      mc("In a syntax diagram, what do two paths drawn one above the other represent?", "Alternatives: exactly one of the paths must be chosen", ["A sequence that must include both paths in order", "An item that is always optional", "An item that must be repeated at least twice"], "Parallel paths offer a choice between alternatives, only one of which is followed."),
      mc("A password diagram requires a digit, then a letter, then an optional second digit. Which string is valid against this diagram?", "3B7", ["B37", "37B", "3BB"], "The order must be digit, then letter, then an optional digit; only 3B7 follows digit-letter-digit exactly."),
      mc("What must be true for a string to be considered valid against a syntax diagram?", "A path can be traced from the start to the exit arrow that spells out the string exactly, character by character", ["The string must contain at least one rectangle", "The diagram must have no alternative paths at all", "The string must be shorter than the diagram itself"], "Validity depends on being able to follow the diagram's arrows and produce precisely that string."),
      mc("Which shape in a syntax diagram represents a terminal symbol?", "An oval or circle", ["A rectangle", "An arrow", "A dot"], "Terminals, typed exactly as shown, are drawn in ovals or circles; rectangles represent non-terminals."),
      tx("Explain the difference between a terminal and a non-terminal in a syntax diagram. [2]", [["terminal","typed exactly","character","oval","circle"],["non-terminal","another diagram","rectangle","refers"]], 2, "A terminal is a character or word typed exactly as shown, drawn in an oval or circle; a non-terminal is the name of another diagram, drawn in a rectangle, which must be followed before returning.")
    ] },

  { id:"16.2cb", code:"16.2.3", title:"Backus-Naur form (BNF): grammar as rules",
    concept:
      "<p>A syntax diagram is a picture of the grammar. <b>Backus-Naur form (BNF)</b> says the same thing in <b>written rules</b>, which is easier to type and for a compiler to read. Each rule says what an item can be <b>replaced with</b>.</p>" +
      "<h4>The symbols</h4>" +
      tbl(["Symbol", "Meaning"], [["&lt; &gt;", "encloses the name of an item that has its own rule (a non-terminal)"], ["::=", "'is defined as'"], ["|", "or: a choice between alternatives"], ["Plain characters (no &lt; &gt;)", "typed exactly as written (terminals)"]]) +
      pre("<variable> ::= <letter><digit>\n<letter>   ::= A | B | C\n<digit>    ::= 1 | 2 | 3") +
      "<p>Two items side by side (no |) are a <b>sequence</b>, like arrows in a line on a diagram. Some books end each rule with a semicolon; the Cambridge papers normally do not.</p>" +
      "<h4>Repetition = recursion</h4>" +
      "<p>BNF has no loop symbol. To repeat, a rule is defined <b>using itself</b> (<b>recursion</b>). The loop-back arrow on a diagram becomes a recursive rule:</p>" +
      pre("<integer> ::= <digit> | <integer><digit>\n<digit>   ::= 0|1|2|3|4|5|6|7|8|9") +
      "<p>An integer is a single digit (the stopping point), <b>or</b> an integer followed by one more digit. So 4 is an integer, then 47, then 472, and so on.</p>" +
      "<h4>Diagram to BNF</h4>" +
      tbl(["Syntax diagram", "BNF"], [["Items in a line", "Items side by side: <code>&lt;a&gt;&lt;b&gt;</code>"], ["Alternative paths", "Separate with <code>|</code>"], ["Loop-back arrow", "A recursive rule: <code>&lt;x&gt; ::= &lt;y&gt; | &lt;x&gt;&lt;y&gt;</code>"], ["Path that skips an item", "Write the rule with and without the item, separated by <code>|</code>"]]) +
      "<p>Tap through the rule anatomy first, then build strings with the rules and watch the parse tree grow.</p>",
    example:
      "<p><b>Worked example.</b> With <code>&lt;variable&gt; ::= &lt;letter&gt;&lt;digit&gt;</code>, <code>&lt;letter&gt; ::= A | B | C</code>, <code>&lt;digit&gt; ::= 1 | 2 | 3</code>:</p>" +
      "<ul><li><b>A1, B3, C2</b> are valid: a letter from the list then a digit from the list.</li><li><b>CC</b> is invalid: the second character must be a digit.</li><li><b>1A</b> is invalid: the letter must come first.</li><li><b>Z2</b> is invalid: Z is not in the list of letters.</li></ul>" +
      "<p><b>Recursive example.</b> <code>&lt;integer&gt; ::= &lt;digit&gt; | &lt;integer&gt;&lt;digit&gt;</code> accepts 7, 42 and 1999. To show 42 is valid: 4 is a &lt;digit&gt; so it is an &lt;integer&gt;; an &lt;integer&gt; followed by the &lt;digit&gt; 2 is an &lt;integer&gt;.</p>" +
      "<p><b>Optional part.</b> A code is a letter, then an optional digit: <code>&lt;code&gt; ::= &lt;letter&gt; | &lt;letter&gt;&lt;digit&gt;</code>.</p>" +
      "<p><b>Exam tip:</b> past papers ask you to complete or write BNF rules and to say whether given strings are valid. Replace the left-most item each time, and check one character at a time.</p>",
    checks:[
      mc("Given <password> ::= <digit><letter> | <digit><letter><digit>, <digit> ::= 0|1|2, <letter> ::= X|Y|Z, which string is valid?", "1X2", ["X12", "12X", "1XY"], "A valid password is a digit, a letter, and then an optional further digit, in that order."),
      mc("Which part of a BNF rule allows an item to be present or absent (optional)?", "Two alternatives, one with the item and one without it, separated by |", ["A rule that is defined using itself", "The symbol ::=", "Enclosing the item in angle brackets < >"], "Writing the rule with and without the item, joined by |, represents an optional element, matching a skip path on a syntax diagram."),
      mc("What is the correct term for an item written inside angle brackets, such as <letter>, in BNF?", "A non-terminal", ["A terminal", "A keyword", "An operator"], "Angle brackets enclose the name of an item defined by its own rule; it is replaced by following that rule."),
      mc("Which recursive BNF rule correctly defines a <word> as one or more letters?", "<word> ::= <letter> | <word><letter>", ["<word> ::= <letter><letter>", "<word> ::= <word>", "<word> ::= <letter> + <letter>"], "The rule gives a stopping case (a single letter) and a recursive case (a word followed by one more letter), allowing any number of letters."),
      fill("Complete the BNF for an <id> made of one letter followed by one or more digits.", "<id> {1} <letter><digitstring>\n<digitstring> {2} <digit> {3} <digitstring><digit>", [["::=", ["=", "->", ":"]], ["::=", ["=", "->", ":"]], ["|", ["&", ",", "+"]]], "::= means 'is defined as'; the recursive rule <digitstring> ::= <digit> | <digitstring><digit> allows one or more digits."),
      tx("State what a recursive BNF rule, such as <integer> ::= <digit> | <integer><digit>, is used to represent. [1]", [["repetition","repeat","loop","any number","one or more"]], 1, "A recursive rule represents repetition, since BNF has no loop symbol and a rule defined using itself allows an item to be repeated any number of times.")
    ] },

  { id:"16.2d", code:"16.2.4", title:"Reverse Polish Notation: converting expressions",
    concept:
      "<p><b>Reverse Polish Notation (RPN)</b> is <b>postfix</b> notation: the operator comes <b>after</b> its operands, so no brackets are needed. A + B is written A B +. Compilers use RPN because the expression can be evaluated from left to right with a stack and no back-tracking.</p>" +
      "<p><b>Converting to RPN by hand:</b></p>" +
      "<ol><li>Find the operation done first (brackets, then × and ÷, then + and −; equal precedence goes left to right).</li><li>Write its two operands then the operator; treat that as one item.</li><li>Repeat until finished.</li></ol>",
    example:
      tbl(["Infix", "Working", "RPN"], [
        ["A − B × C", "B × C first → B C ×, then A (B C ×) −", "A B C × −"],
        ["(A + B) × (C − D)", "A B + and C D − first, then × them", "A B + C D − ×"],
        ["A + B + C × D", "C × D first, then (A + B), then add", "A B + C D × +"],
        ["(A + B + C) × D", "(A + B) + C inside the bracket, then × D", "A B + C + D ×"],
        ["(A + B) × D + (A − B) × C", "two products then added", "A B + D × A B − C × +"]]) +
      "<p>The operands stay in the same left-to-right order; only operators move.</p>",
    checks:[
      mc("Convert A × B + C to RPN.", "A B × C +", ["A B C × +", "A × B C +", "+ × A B C"], "A × B is done first (it has higher precedence than +), so the RPN is A B × C +."),
      mc("Convert A × (B + C) to RPN.", "A B C + ×", ["A B × C +", "A B + C ×", "× A B C +"], "The bracket B + C is done first, giving the operand B C +, then A is multiplied by it."),
      mc("Convert (A − B) × (C + D) to RPN.", "A B − C D + ×", ["A B C D − + ×", "A − B C + D ×", "× − A B + C D"], "Both brackets are converted first (A B − and C D +), then multiplied."),
      mc("Convert A × B − C × D to RPN.", "A B × C D × −", ["A B C D × × −", "A × B C × D −", "− × A B × C D"], "Both multiplications (A × B and C × D) have equal, higher precedence than the subtraction, so they are each converted first, left to right, before the − is applied."),
      mc("Why is no table of operator precedence needed when evaluating an expression that is already in RPN?", "The postfix order of the operators already reflects the correct order of evaluation", ["RPN expressions never contain more than one operator", "RPN removes the need for a stack during evaluation", "RPN only ever uses addition and subtraction"], "Converting to RPN resolves precedence in advance, so the expression can simply be evaluated left to right.")
    ] },

  { id:"16.2e", code:"16.2.4", title:"Evaluating RPN with a stack",
    concept:
      "<p>To evaluate an RPN expression:</p>" +
      "<ol><li>Read the expression from <b>left to right</b>.</li><li>If the item is an <b>operand</b> (value), <b>push</b> it onto the stack.</li><li>If it is an <b>operator</b>, <b>pop</b> the top two values (the <b>first</b> pop is the <b>second operand</b>), apply the operator and <b>push</b> the result.</li><li>At the end, the single value on the stack is the answer.</li></ol>" +
      "<p><b>Careful with − and ÷:</b> for the RPN <code>X Y −</code>, the answer is X − Y, where Y was on the top of the stack.</p>",
    example:
      "<p>Evaluate <code>A B + C D − ×</code> with A = 2, B = 3, C = 4, D = 5:</p>" +
      stacks([["2", "2"], ["3", "2, 3"], ["+", "5"], ["4", "5, 4"], ["5", "5, 4, 5"], ["−", "5, −1 (4 − 5)"], ["×", "−5 (5 × −1)"]]) +
      "<p>Answer: <b>−5</b>.</p>" +
      "<p>Evaluate <code>A B + D × A B − C × +</code> with A = 7, B = 3, C = 5, D = 2: (7 + 3) × 2 = 20; (7 − 3) × 5 = 20; 20 + 20 = <b>40</b>.</p>",
    checks:[
      mc("Evaluate the RPN expression 4 5 2 × +.", "14", ["18", "9", "13"], "5 × 2 = 10; 4 + 10 = 14."),
      mc("Evaluate the RPN expression 9 3 − 2 ×.", "12", ["3", "15", "6"], "9 − 3 = 6; 6 × 2 = 12."),
      mc("Evaluate 2 3 + 4 5 + × (A = 2, B = 3, C = 4, D = 5: A B + C D + ×).", "45", ["14", "20", "9"], "2 + 3 = 5; 4 + 5 = 9; 5 × 9 = 45."),
      mc("When an RPN operator is written as X Y −, which infix expression does it represent?", "X − Y", ["Y − X", "X + Y", "Y ÷ X"], "X was pushed before Y, so Y is on top of the stack and is the second operand being subtracted from X."),
      tx("Show the stack contents when evaluating 7 2 − 3 × (the RPN of (7 − 2) × 3). [3]", [["7"],["2"],["5"],["3"],["15"]], 4, "7 is pushed (7), 2 is pushed (7, 2), − pops 2 and 7 and pushes 5 (5), 3 is pushed (5, 3), × pops 3 and 5 and pushes 15 (15). The result is 15.")
    ] }

  ];

  var TEST = {
    mcq:[
      mc("Which process state is a process in while it waits for a disk read to finish?", "Blocked", ["Running", "Ready", "Terminated"], "It cannot run until the I/O ends."),
      mc("Three processes arrive together with burst times 6, 3 and 8 ms. What is the average waiting time under shortest job first?", "4 ms", ["5 ms", "6.67 ms", "9 ms"], "Order 3, 6, 8: waits 0, 3, 9; total 12; average 4."),
      mc("What does a DMA controller allow?", "Data transfer between memory and a device without the CPU", ["Translation of programs", "Scheduling of processes", "Page replacement"], "The CPU is free for other tasks."),
      mc("A page is needed but is not in RAM. What is this called?", "A page fault", ["A segment fault", "A context switch", "A thrash point"], "The presence flag is 0."),
      mc("Which page replacement algorithm gives the fewest page faults but cannot be implemented?", "Optimal", ["FIFO", "LRU", "Clock"], "It needs future knowledge."),
      mc("Which compilation stage produces the token list?", "Lexical analysis", ["Syntax analysis", "Code generation", "Optimisation"], "Tokenisation happens in lexical analysis."),
      mc("Convert (A + B) × (C − D) to RPN.", "A B + C D − ×", ["A B C D + − ×", "A + B × C − D", "× + A B − C D"], "Brackets first."),
      mc("Evaluate the RPN expression 5 1 2 + 4 × + 3 −.", "14", ["12", "18", "9"], "1 + 2 = 3; 3 × 4 = 12; 5 + 12 = 17; 17 − 3 = 14.")
    ],
    typed:[
      { q:"Explain why a computer with limited RAM may become very slow when many programs are open. [3]", groups:[["virtual memory","swap","paging","pages"],["thrashing","disk","hard disk","moves pages","swapping"],["more time","slow","performance","little processing"]], need:3, model:"The OS uses virtual memory, so pages are constantly swapped between RAM and disk (disk thrashing). The computer spends more time swapping pages than processing, so performance falls." },
      { q:"State what happens in the syntax analysis stage of compilation. [2]", groups:[["token","tokens","tokenised","output from lexical analysis"],["grammar","rules","syntax","bnf","parse","parsing"],["error","errors","reported","code generation is not attempted"]], need:2, model:"The token list from lexical analysis is checked against the grammar rules (syntax) of the language, and any syntax errors are reported; code generation is not attempted if there are errors." },
      { q:"Describe the difference between a page and a frame. [2]", groups:[["page","logical","virtual"],["frame","physical","ram","main memory"],["fixed size","same size","equal size","fixed-size"]], need:2, model:"A page is a fixed-size block of logical (virtual) memory; a frame is a fixed-size block of physical memory (RAM) of the same size into which a page is loaded." }
    ]
  };

  root.ILEARN_LESSONS = (root.ILEARN_LESSONS || []).concat(LESSONS);
  (root.ILEARN_TESTS = root.ILEARN_TESTS || {})[16] = TEST;
})(typeof window !== "undefined" ? window : this);

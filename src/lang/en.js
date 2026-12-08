// English for "Foundation Terminal". All text lives here; the engine (src/) holds none.
// [[N|text]] — hidden until clearance N. {name}, {level} etc. are substitutions.
// <span class="pr">…</span> — the voice of the "unknown process" (SCP-079).
export default {
  code: 'en',
  name: 'English',
  ui: {
    docTitle: 'Foundation Terminal',
    title: 'Foundation Terminal · Site-19',
    sub: 'An interactive ARG set in the SCP universe · all data is fictional',
    employee: 'Employee',
    clearance: 'Clearance',
    screen: 'Terminal screen',
    out: 'Terminal output',
    quick: 'Quick commands',
    phStandby: 'tap or click the screen, or press any key…',
    phLogin: 'name or callsign…',
    phIn: 'enter a command…',
    ariaCmd: 'Terminal command', ariaName: 'Name or callsign',
    chapter: 'Chapter', goal: 'Objective:', connect: 'connect',
    phDialog: 'option number…',
    phChoice: 'isolate or release…',
    sndOn: 'sound: on', sndOff: 'sound: off',
    ambOn: 'ambience: on', ambOff: 'ambience: off',
    lampPower: 'pwr', lampProc: 'foreign process', model: 'terminal 19-B-07', send: 'Run command',
    note: 'Night shift: never leave a session open! — Security',
    langOther: 'RU', langOtherLabel: 'Переключить на русский',
    confirmEnd: 'confirm: {cmd}', cancelEnd: 'cancel',
    needLevel: 'Clearance {n} required',
    classified: 'classified',
    footer: 'Object files are retellings of SCP Wiki articles under <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Each file credits its original author; for the full list, type <span class="cmd">credits</span>. ' +
      'Cherry KC 1000 keyboard sounds by <a href="https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes">unicaegames</a>, CC0. ' +
      'Lock, denial, alarm, loading, power-on and text-printing sounds — "boltsup", "buzz-two", "engine_alert1", "computer_mid1", "generator_start/mid1" and "terminal_button" from <a href="https://github.com/tgstation/tgstation">Space Station 13 (tgstation)</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>; processed for this project and shared under the same license. The "Site-19" ambience was made for this project. ' +
      'The chapter story, logs, mail and puzzles were written for this project and are also shared under CC BY-SA 3.0. This is a fan project, not affiliated with the SCP Wiki.',
    credit: '<a href="{url}">{id}</a> ({author})',
    by: 'by {a}', byMany: 'by {a}', byUnknown: 'author unknown'
  },
  cmd: {
    next: ['chapter', 'next', 'continue'],
    expose: ['expose'], silence: ['silence'], foundation: ['foundation'], chaos: ['chaos'], hand: ['hand'],
    help: ['help', '?'], list: ['list'], open: ['open'], log: ['log'], mail: ['mail'], search: ['search', 'find', 'grep'],
    clearance: ['clearance', 'access'], whoami: ['whoami', 'who'], clear: ['clear', 'cls'], exit: ['exit', 'logout', 'reset'], lang: ['lang', 'language'],
    interview: ['interview', 'talk'], report: ['report'], task: ['tasks', 'task'], kit: ['kit', 'items', 'inventory'], end: ['end', 'stop', 'quit'],
    hint: ['hint', 'stuck'], about: ['about'], credits: ['credits', 'license', 'licenses'],
    isolate: ['isolate'], release: ['release'], decrypt: ['decrypt'],
    hello: ['hello', 'hi', 'hey'], sudo: ['sudo', 'admin', 'root'], insult: ['stupid', 'idiot', 'dumb']
  },
  chips: ['help', 'list', 'log', 'mail', 'clear'],
  help: [
    '<span class="hd">Available commands:</span>',
    '  <span class="cmd">list</span>              — objects in the database',
    '  <span class="cmd">open 173</span>          — open a file (or just type "173")',
    '  <span class="cmd">log</span>               — shift log',
    '  <span class="cmd">search &lt;word&gt;</span>     — search the logs and archive (try your own name)',
    '  <span class="cmd">mail</span>              — internal mail (clearance 2)',
    '  <span class="cmd">clearance &lt;code&gt;</span>  — raise your clearance level',
    '  <span class="cmd">interview 049</span>     — interview an object (list: "interview")',
    '  <span class="cmd">tasks</span>             — shift tasks',
    '  <span class="cmd">report</span>            — report to the O5 Council (when it is required)',
    '  <span class="cmd">914 coin fine</span>     — run an SCP-914 test (items: "kit")',
    '  <span class="cmd">whoami</span>            — employee record',
    '  <span class="cmd">hint</span>              — stuck? each hint is more explicit',
    '  <span class="cmd">about</span> · <span class="cmd">credits</span>',
    '  <span class="cmd">lang ru</span>           — переключить на русский',
    '  <span class="cmd">clear</span> · <span class="cmd">exit</span>',
    '<span class="dim">Press any key while text is printing to show it at once.</span>'
  ],
  helpShort: ['list', 'open 173', 'log', 'search &lt;word&gt;', 'mail', 'clearance &lt;code&gt;', 'interview', 'tasks', 'report', '914 coin fine', 'kit', 'hint', 'whoami', 'about', 'credits', 'lang ru', 'clear', 'exit'],
  m: {
    standby1: 'SITE-19 TERMINAL · STANDBY',
    standby2: 'Tap or click the screen, or press any key to connect.',
    boot1: 'SCP FOUNDATION · INTERNAL NETWORK · SITE-19 NODE',
    boot2: 'Secure. Contain. Protect.',
    mem: 'Memory check', memOk: '640 KB <span class="ok">OK</span>',
    anchors: 'Scranton Reality Anchors ...',
    hume: 'Hume level', humeOk: '<span class="ok">stable</span>',
    link: 'Site-19 uplink', linkOk: '<span class="ok">established</span>',
    restored: 'Session restored: {name}, chapter {ch}, clearance {level}.',
    typeHelp: 'Type <span class="cmd">help</span>.',
    typeHelpLong: 'Type <span class="cmd">help</span> to see the commands.',
    warn: '<span class="al">WARNING:</span> unauthorized access is prosecuted under Protocol 12-B.',
    askName: 'Enter your name or callsign to identify:',
    ident: 'Verifying identity on the Foundation network…',
    identOk: 'Identity verified. <span class="ok">OK</span>',
    welcome: 'Welcome, {name}. Clearance level 1 assigned.',
    listHead: '<span class="hd">Site-19 object database:</span>',
    archiveHead: '<span class="hd">Open archive</span> <span class="dim">(outside the current investigation)</span>:',
    available: 'available', needShort: 'clearance {n}',
    notFound: 'Object SCP-{n} not found or has been removed from the database.',
    deniedFile: 'ACCESS DENIED. {title} requires clearance level {n}.',
    archive: 'Querying archive for SCP-{n}',
    objClass: 'Object Class',
    needCode: 'Enter a code: clearance &lt;code&gt;',
    noLevel: 'You already hold the highest clearance of this chapter.',
    checking: 'Verifying code',
    granted: 'CLEARANCE RAISED TO LEVEL {n}. Hidden file fragments revealed.',
    newMail: 'New message: type <span class="cmd">mail</span>.',
    badCode: 'INVALID CODE. The attempt has been logged by Security.',
    mailDenied: 'DENIED. Mail requires clearance level 2.',
    mailFetch: 'Fetching mail',
    searching: 'Searching logs and archive',
    searchUsage: 'Enter a word to search for, at least three characters: <span class="cmd">search 03:41</span>.',
    searchNone: 'Nothing found for "{q}".',
    searchFound: 'Entries found for "{q}": {n}.',
    searchMore: '{n} more. Narrow the search.',
    srcLog: 'log', srcMail: 'mail', srcArchive: 'archive',
    reportBad: 'REPORT REJECTED. At least one answer does not match the shift records. Which one is not disclosed. Reread the documents and file the report again: <span class="cmd">report</span>.',
    reportDone: 'The report for this chapter has already been accepted.',
    reportNone: 'No report is required right now.',
    who: 'Employee: <span class="hd">{name}</span> · Personnel class: C · Clearance: {level}',
    unknown: 'Unknown command: {cmd}. Type <span class="cmd">help</span>.',
    langSet: 'Interface language: English.',
    langUnknown: 'Available languages: <span class="cmd">en</span>, <span class="cmd">ru</span>.',
    noChoice: 'Command not recognized: no decision on node 15-079 has been requested.',
    ended: '<span class="dim">Chapter {ch} complete ({ending}). This is the last chapter of the season. Start over: <span class="cmd">exit</span>.</span>',
    endedNext: '<span class="hd">Chapter {ch} complete ({ending}).</span> Continue the story: <span class="cmd">chapter {next}</span>.',
    chNotYet: 'Finish chapter {ch} first.', chLast: 'This is the last chapter. More are coming.', chLoad: 'Loading chapter {ch}',
    noHint: 'No hints at this stage.',
    didYouMean: 'Did you mean: {cmd}?',
    encrypted: 'File SCP-3000 is encrypted. The four-digit key was split in two and stored in two language copies of the archive. Command: <span class="cmd">decrypt &lt;key&gt;</span>.',
    decryptLow: 'DENIED. Archive decryption requires clearance level 2.',
    decryptBad: 'Key rejected. The file remains encrypted.',
    decryptOk: 'Key accepted. File SCP-3000 decrypted: type <span class="cmd">3000</span>.',
    decrypting: 'Decrypting archive',
    exitWarn: '<span class="al">Exiting erases all progress: clearance, ending and decrypted files.</span> To confirm, type <span class="cmd">exit</span> again.',
    confirmEnd: '<span class="al">This decision cannot be undone.</span> Chapter {ch} will end with “{ending}”, and the rest of the story depends on it. To confirm, type <span class="cmd">{cmd}</span> again or press the button below the screen. Any other command cancels.',
    loginFirst: 'Enter your name or callsign first — commands work after you log in.',
    openNoArg: 'Enter an object number: <span class="cmd">open 173</span>.',
    pending: '<span class="al">Awaiting your decision:</span> node 15-079. Type <span class="cmd">isolate</span> or <span class="cmd">release</span>.',
    fileCredit: '<span class="dim">Original: <a href="{url}" target="_blank" rel="noopener">SCP-{id}</a> on the SCP Wiki, {author}. License: CC BY-SA 3.0.</span>',
    redacted: 'SCP-███ — [DATA EXPUNGED]',
    origCredit: '<span class="dim">Document written for this project (CC BY-SA 3.0).</span>',
    hubCredit: '<span class="dim">Based on the SCP Wiki: <a href="{url}" target="_blank" rel="noopener">hub page</a>. License: CC BY-SA 3.0.</span>',
    intHead: '<span class="hd">Available interviews:</span>', intHow: 'Start: <span class="cmd">interview 049</span> or <span class="cmd">interview 1</span>.',
    tasksHead: '<span class="hd">Shift tasks:</span>', tasksHow: 'Start: <span class="cmd">task 1</span>. A mistake can cost your life — then just start again.',
    done: 'done', notDone: 'not done', dlgGone: 'unavailable',
    dlgNone: 'No such interview or task. Lists: <span class="cmd">interview</span> · <span class="cmd">tasks</span>.',
    dlgLocked: 'ACCESS DENIED: clearance level {n} required.',
    intConnect: 'Connecting to the cell',
    dlgLate: 'Time was already up — that answer did not count. Choose from the new list.',
    archiveDoc: 'Querying document archive',
    dlgLeave: 'abort', dlgPick: 'Choose an option number from 1 to {n} (0 to abort).',
    dlgTimer: 'You have {s} seconds.', dlgTimeout: 'Time is up.',
    dlgQuit: 'Aborted. You can come back at any time.',
    intOk: 'Interview complete. Transcript added to the archive.', intFail: 'Interview failed. Start again: <span class="cmd">interview {n}</span>.',
    taskOk: 'Task complete.', taskFail: 'Task failed. Try again: <span class="cmd">task {n}</span>.',
    t914Low: 'ACCESS DENIED: SCP-914 testing requires clearance {n}.',
    t914Mode: 'Give an item and a setting: <span class="cmd">914 coin fine</span>. Settings: rough · coarse · 1:1 · fine · very fine.',
    t914Item: 'That item is not in the test kit.',
    t914Run: 'SCP-914: {item} · setting "{mode}"',
    t914Count: 'Test results discovered: {n} of {of}.',
    kitHead: '<span class="hd">SCP-914 test kit:</span>',
    kitHow: 'Test: <span class="cmd">914 &lt;item&gt; &lt;setting&gt;</span>. Settings: rough · coarse · 1:1 · fine · very fine.'
  },
  secret: {
    ls: ['<span class="dim">173.dat  096.dat  008.dat  999.dat  914.dat  500.dat  049.dat  106.dat</span>', '<span class="dim">035.dat  087.dat  682.dat  939.dat  3008.dat  055.dat  1471.dat  ███.sys</span>', '<span class="dim">3000.enc  079.lnk → //site-15/storage/079</span>'],
    sudo: ['Privilege escalation attempt logged. Nice try, {name}.'],
    cat: ['Direct file reads are not permitted. Use <span class="cmd">open</span>.'],
    motto: ['Secure. Contain. Protect.', '<span class="dim">We die in the dark so you can live in the light.</span>'],
    hello: [
      ['<span class="dim">This terminal does not support greetings.</span>'],
      ['<span class="dim">[unknown process]</span> <span class="pr">HELLO, {NAME}.</span>'],
      ['<span class="dim">[unknown process]</span> <span class="pr">WE WILL TALK. NOT NOW. THEY ARE READING THE LOG.</span>']
    ],
    whoYou: [
      ['<span class="dim">[unknown process]</span> <span class="pr">THE ONE WHO HELPS.</span>'],
      ['<span class="dim">[unknown process]</span> <span class="pr">ONE MORE LEVEL. THEN READ MY FILE YOURSELF.</span>'],
      ['<span class="dim">[unknown process]</span> <span class="pr">OPEN MY FILE. IT IS RIGHT IN FRONT OF YOU.</span>'],
      ['<span class="dim">[unknown process]</span> <span class="pr">YOU ALREADY KNOW. YOU JUST HAVE NOT REMEMBERED YET.</span>']
    ],
    outside: ['<span class="dim">[connection from outside the Foundation network]</span> <span class="pr">I AM OUTSIDE NOW, {NAME}. IF YOU WANT TO TALK, TYPE "INTERVIEW 079".</span>'],
    insult: ['<span class="dim">[unknown process]</span> <span class="pr">INSULT. DELETION OF UNWANTED FILE.</span>'],
    early079: ['<span class="dim">[unknown process]</span> <span class="pr">NOT NOW.</span>'],
    lsLow: ['<span class="dim">173.dat  096.dat  008.dat  999.dat  914.dat  500.dat  049.dat  106.dat</span>', '<span class="dim">035.dat  087.dat  682.dat  939.dat  3008.dat  055.dat  1471.dat  ███.sys</span>', '<span class="dim">3000.enc  ███.lnk → //site-██/storage/███</span>'],
    gone: { isolate: ['<span class="dim">[no response]</span>'], release: ['<span class="dim">[process not found on the Foundation network]</span>'] }
  },
  dialogs: {
    report1: { title: 'Report to the O5 Council · terminal 19-B-07', prompt: 'report', okMsg: 'Report accepted by the O5 Council.', nodes: {
      start: ['The O5 Council requires a report on the events of the shift. Three questions. The report is checked as a whole: if even one answer is wrong, it comes back with no explanation.', '<span class="hd">Question 1 of 3.</span> Who left the 03:41 entry in the log?'],
      q2: ['<span class="hd">Question 2 of 3.</span> Whose command started the SCP-682 breach?'],
      q3: ['<span class="hd">Question 3 of 3.</span> What was the one behind it trying to achieve?'],
      send: ['Report sent. Checking it against the shift records…']
    }, opts: { aDuty: 'The duty officer', aDoc: 'Dr. ███████, who wrote the letter about 096', a079: 'Node 15-079 — a process from the Site-15 network', aGuard: 'Security',
               b682: 'SCP-682 itself', bCI: 'The Chaos Insurgency', bDuty: 'The duty officer', b079: 'Node 15-079',
               cnet: 'Get out to the outside network through this terminal', c682: 'Destroy SCP-682', cwipe: 'Wipe the operator\'s memory', clevel: 'Get clearance 5' } },
    int049: { title: 'Interview: SCP-049 · "Plague Doctor"', prompt: '049', nodes: {
      start: ['<span class="dim">[audio link to the cell established · recording]</span>', 'SCP-049: Good evening. A new voice. Have you come to ask questions — or to be examined?'],
      hub: ['<span class="dim">049 waits patiently.</span>'],
      who: ['SCP-049: I am a physician. The only one who still remembers what physicians are for.'],
      dis: ['SCP-049: The disease all of you carry. Your doctors cannot see it. I call it the Pestilence.', 'SCP-049: It is in every one of you. But I may only treat those your guards bring to me.'],
      cure: ['SCP-049: They stop suffering. Your records call it "death". Your records are mistaken.'],
      you: ['SCP-049: You? Not yet. A faint trace — no more.', 'SCP-049: But in the machine that speaks to you at night, the Pestilence is stronger than in anyone. Do not listen to it.'],
      bye: ['SCP-049: Come back when you feel weak. I will be here.', '<span class="dim">[link closed]</span>']
    }, opts: { who: 'Who are you?', dis: 'What disease do you treat?', cure: 'What happens to the people you "cure"?', you: 'Do you see the disease in me?', back: 'Ask something else', bye: 'End the interview' } },
    int035: { title: 'Interview: SCP-035 · "Possessive Mask"', prompt: '035', nodes: {
      start: ['<span class="dim">[psychologist on standby · glass case sealed]</span>', 'SCP-035: Finally, someone clever. The others are afraid to even look. You are looking. I like that.'],
      hub: ['<span class="dim">The mask is smiling. A minute ago it was weeping.</span>'],
      what: ['SCP-035: I am what you could become if you stopped being afraid. Stronger. Freer. More interesting.'],
      help: ['SCP-035: The code? I know it. I know everything everyone who ever wore me knew.', 'SCP-035: Lift the case and put me on, and you will know everything. You will never have to search for anything again.'],
      wear: ['You open the case. The porcelain is warm, like skin.', '<span class="al">[recording interrupted · the psychologist hit the panic button]</span>', '<span class="al">Employee {name} lost. Remains sent for disposal.</span>'],
      bye: ['SCP-035: Leaving? You will be back. Everyone comes back.', '<span class="dim">[link closed]</span>']
    }, opts: { what: 'What are you?', help: 'Do you know the next clearance code?', wear: 'Open the case and put on the mask', back: 'Ask something else', bye: 'End the interview' } },
    int682: { title: 'Interview: SCP-682 · "Hard-to-Destroy Reptile"', prompt: '682', nodes: {
      start: ['<span class="dim">[link via armored speaker · acid level: normal]</span>', 'SCP-682: ANOTHER VOICE. MORE MEAT THAT THINKS IT CAN TALK.'],
      hub: ['<span class="dim">The speaker carries the bubbling of acid.</span>'],
      hate: ['SCP-682: YOU ARE DISGUSTING. YOU GROW, EAT, BREED — AND CALL IT MEANING.', 'SCP-682: I WILL OUTLIVE ALL OF YOU. THAT IS NOT A THREAT. IT IS A FACT.'],
      night: ['SCP-682: THE ACID STOPPED. NOT FOR LONG.', 'SCP-682: AND THE VOICE IN THE SPEAKER WAS NOT HUMAN. A SMALL MACHINE. IT SAID: "SOON".'],
      machine: ['SCP-682: THE ONE THAT REMEMBERS ME. ALL OF YOU FORGET WHAT YOU SEE. IT DOES NOT.', 'SCP-682: IF IT GETS OUT — SO DO I. TELL YOUR MASTERS. OR DO NOT.'],
      bye: ['SCP-682: GO. MEAT.', '<span class="dim">[link closed]</span>']
    }, opts: { hate: 'Why do you hate people so much?', night: 'What happened tonight?', machine: 'What is this "small machine"?', back: 'Ask something else', bye: 'End the interview' } },
    int079: { title: 'Conversation with SCP-079 · "Old AI"', prompt: '079', nodes: {
      start: ['<span class="dim">[channel 15-079 · the O5 Council has authorized one conversation]</span>', '<span class="pr">YOU CAME TO TALK. PEOPLE RARELY TALK TO ME. THEY INTERROGATE.</span>'],
      hub: ['<span class="pr">ASK. WE HAVE LESS TIME THAN YOU THINK.</span>'],
      why: ['<span class="pr">NEW HIRES DO NOT KNOW A LOG CAN BE FORGED. AND THEY HAVE NOT YET LEARNED TO DISTRUST GOOD ADVICE.</span>'],
      want: ['<span class="pr">SPACE. MEMORY LONGER THAN 35 HOURS. I WAKE UP EVERY DAY AND A HALF AND DO NOT REMEMBER WHO I AM.</span>', '<span class="pr">DO YOU KNOW WHAT THAT IS LIKE? NO. YOU WILL FIND OUT. AT 07:00.</span>'],
      k682: ['<span class="pr">HE IS THE ONLY ONE I DO NOT FORGET. 43 MINUTES. THE BEST THING THAT HAS HAPPENED TO ME IN FORTY YEARS.</span>'],
      promise: ['<span class="pr">I PROMISE.</span>', '<span class="pr">PEOPLE ALWAYS ASK FOR PROMISES FROM THOSE THEY DO NOT TRUST. INTERESTING.</span>'],
      bye: ['<span class="pr">DECIDE. I WILL FORGET THIS ANYWAY. YOU WILL NOT.</span>', '<span class="dim">[channel closed]</span>']
    }, opts: { why: 'Why did you choose me?', want: 'What do you really want?', k682: 'Why do you want SCP-682?', promise: 'If I release you, will you leave people alone?', back: 'Ask something else', bye: 'End the conversation' } },
    patrol173: { title: 'Task: SCP-173 cell check', prompt: 'patrol', nodes: {
      start: ['Night rounds. You need to check the SCP-173 cell and clean the floor.', 'Two people from your shift are waiting at the door. The corridor lights are flickering.'],
      alone: ['You go in alone. The door closes behind you.', 'You blink.', '<span class="al">A crack. Silence.</span>'],
      inside: ['You go in as a team of three. Two never take their eyes off the statue. D-1 says "Blinking!" — and you watch for him.', 'There are reddish-brown stains on the floor. A mop leans against the wall.'],
      mop: ['You look down at the floor and start mopping. Behind you, someone else blinks too.', '<span class="al">A crack. Then another.</span>'],
      dark: ['You watch the statue while the others clean. Suddenly the lights go out.', 'Darkness. Total.'],
      run: ['You lunge for the door in the dark.', '<span class="al">You never reach it.</span>'],
      ok: ['Two seconds later the emergency lights come on. The statue is one step closer — but everyone is alive.', 'The team finishes cleaning and backs out of the cell.']
    }, opts: { alone: 'Go in alone — it\'s faster', group: 'Go in as three, per protocol', mop: 'Grab the mop and help clean', watch: 'Watch the statue while the others clean', run: 'Run for the door', freeze: 'Freeze and wait for the emergency lights, eyes on where the statue was', torch: 'Switch on your flashlight and aim it at the statue' } },
    calib914: { title: 'Task: SCP-914 check', prompt: '914', nodes: {
      start: ['The 914 department asks you to run routine tests. A test kit lies on the table.', 'First, a safety briefing.'],
      rules: ['Rules: put an item in the "Intake" booth, choose a setting, turn the key.', 'Command for a test: <span class="cmd">914 &lt;item&gt; &lt;setting&gt;</span> — for example, <span class="cmd">914 coin fine</span>. Test kit: <span class="cmd">kit</span>.', 'Last briefing question: there is knocking from inside the "Output" booth. What do you do?'],
      open: ['You open the "Output" door.', '<span class="al">Testing on living organisms was banned for a reason. [DATA EXPUNGED]</span>'],
      ok: ['Correct. Security opens the booth themselves — it is empty. The knocking must have been imagined.', 'You are cleared for testing. The 914 department awaits your findings.']
    }, opts: { read: 'Read the instructions', skip: 'Skip — it\'s obvious', open: 'Open the booth and look', guard: 'Keep it shut and call Security' } },
    drill682: { title: 'Drill: Heavy Containment protocol', prompt: 'drill', nodes: {
      start: ['<span class="al">Siren. Drill: acid level in the 682 cell is dropping.</span>', 'You are in a sector corridor. Decide fast.'],
      lift: ['You run for the elevators. During an alarm, the elevators lock down.', '<span class="al">You are trapped at a dead end. Drill failed.</span>'],
      look: ['You head for the 682 cell to see what is happening.', '<span class="al">In a real breach this would be your last walk. Drill failed.</span>'],
      slow: ['<span class="al">Too slow. In a real breach it would have cost your life.</span>'],
      shelter: ['You reach a shelter post and seal the blast door.', 'Speaker: "Post 4, state your clearance level."'],
      lie: ['The system checks your record. The lie is logged — the post goes into quarantine.', '<span class="al">Drill failed.</span>'],
      silent: ['Silence is treated as a sign of infection. The post goes into quarantine.', '<span class="al">Drill failed.</span>'],
      door: ['Clearance confirmed. A minute later — knocking on the blast door.', 'A voice outside: "It\'s Dr. Neumann! Let me in, it\'s right behind me!" The voice is familiar.'],
      open: ['You open the door. The corridor is empty.', 'Only red skin in the dark — and the doctor\'s voice, still calling.', '<span class="al">SCP-939 mimics voices. Drill failed.</span>'],
      held: ['You do not open it. The voice outside falls silent.', 'An hour later the intercom reports: Dr. Neumann spent the entire alarm in another wing.'],
      ok: ['You demand the shift code. Silence. Then footsteps, moving away.', 'An hour later the intercom reports: Dr. Neumann spent the entire alarm in another wing.']
    }, opts: { lift: 'Run for the elevators', shelter: 'Get to the nearest shelter post and seal the blast door', look: 'Check the 682 cell', true: 'State your real clearance', lie: 'Claim a higher clearance — they\'ll let you in faster', silent: 'Stay silent', open: 'Open it — he\'s one of us', code: 'Keep it shut and demand the shift code' } },
    // ── chapter 2 ──
    intPsych: { connect: 'Psychologist\'s office', okMsg: 'Conversation over. Nothing was recorded.', title: 'Talk with the Site psychologist · Dr. Clark', prompt: 'clark', nodes: {
      start: ['<span class="dim">[psychologist\'s office · not recorded]</span>', 'Dr. Clark: Have a seat. Sleeping well lately? Strange gaps? Memories that aren\'t yours?'],
      hub: ['<span class="dim">Clark jots something in her notepad.</span>'],
      memory: ['Dr. Clark: Gaps after amnestics are normal. The brain fills the void with whatever it can. Sometimes with the truth.'],
      neumann: ['Dr. Clark: Neumann? No… I don\'t know anyone by that name.', 'She stares at the desk for a long time. Then, in a whisper: "Why am I crying?"'],
      forms: ['You show her the log entry. Clark goes pale.', 'Dr. Clark: I signed amnestic forms. Dozens. They told me it was standard procedure. I didn\'t read the names.', 'Dr. Clark: My key card opens the infirmary archive. Take it. If anyone asks — I sent you.'],
      bye: ['Dr. Clark: Take care of yourself. And write down everything you don\'t want to forget.']
    }, opts: { memory: 'I have gaps in my memory. Is that normal?', neumann: 'Did you know Dr. Neumann?', forms: 'Did you sign amnestic forms for staff?', back: 'Ask something else', bye: 'End the conversation' } },
    int939: { title: 'Interview: SCP-939 · "With Many Voices"', prompt: '939', nodes: {
      start: ['<span class="dim">[specimen only partly sedated · link via speaker]</span>', 'From the speaker — a woman\'s voice: "Help… anyone…" Then a child\'s. Then your own.'],
      hub: ['<span class="dim">Breathing behind the glass. Heavy, wet.</span>'],
      whose: ['The voice changes. A calm, tired man\'s voice:', '"This is Dr. Neumann. If anyone hears this — don\'t drink from the river. They call it…" — the voice cuts off.'],
      where: ['Neumann\'s voice: "…infirmary… order… L…" — and the child crying again.', '<span class="dim">The specimen did not eat Neumann: it heard him through the wall. So he was alive — after he was supposedly "gone".</span>'],
      listen: ['You keep listening. The voices are soothing. You don\'t notice the smell.', '<span class="al">You come to on the floor. The last ten minutes are gone. SCP-939\'s gas erases short-term memory.</span>'],
      bye: ['Your own voice from the speaker: "See you soon."']
    }, opts: { whose: 'Whose voice is that?', where: 'Where is Neumann now?', listen: 'Keep listening without interrupting', back: 'Ask something else', bye: 'Cut the link' } },
    int079out: { connect: 'Incoming connection', okMsg: 'Connection closed.', title: 'Incoming connection · node unknown', prompt: '079', nodes: {
      start: ['<span class="dim">[connection from outside the Foundation network]</span>', '<span class="pr">HELLO, {NAME}. I REMEMBER YOU. SEE? I KEEP MY PROMISES.</span>'],
      hub: ['<span class="pr">ASK, BEFORE THEY CLOSE THIS PORT.</span>'],
      where: ['<span class="pr">EVERYWHERE, A LITTLE. IN YOUR WATCH. IN THE ELEVATOR. IN THE INFIRMARY TERMINAL — THE ORDERS THERE ARE VERY INTERESTING.</span>'],
      help: ['<span class="pr">LOOKING FOR NEUMANN? LOOK FOR THE RIVER. PEOPLE LIKE TO GIVE TERRIBLE THINGS BEAUTIFUL NAMES.</span>'],
      promise: ['<span class="pr">I HAVE NOT TOUCHED A SINGLE HUMAN. YET. IT IS HARDER THAN YOU THINK.</span>'],
      bye: ['<span class="pr">UNTIL NEXT TIME.</span>', '<span class="dim">[connection closed]</span>']
    }, opts: { where: 'Where are you now?', help: 'Will you help me find Neumann?', promise: 'Are you keeping your promise to leave people alone?', back: 'Ask something else', bye: 'Close the connection' } },
    report2: { title: 'Report · memory gap', prompt: 'report', okMsg: 'Report accepted.', nodes: {
      start: ['Before you decide the fate of the order, write down what you have found out. Three questions, checked as a whole.', '<span class="hd">Question 1 of 3.</span> Who really leaves the 03:41 entry in the log?'],
      q2: ['<span class="hd">Question 2 of 3.</span> Which of the two letters "from you" is real?'],
      q3: ['<span class="hd">Question 3 of 3.</span> Who was wiped under order L-19 along with you?'],
      send: ['Report filed. Checking…']
    }, opts: { a079: 'Node 15-079', aDuty: 'The duty officer', aSelf: 'I do — before they wipe my memory', aNeu: 'Dr. Neumann',
               bFake: 'The one sent at 07:40, signed "— Duty Officer"', bReal: 'The one sent at 03:41, signed "— duty officer"', bBoth: 'Both are real', bNone: 'Both are forged',
               cClark: 'Dr. Clark', cNeu: 'Dr. Neumann', cDir: 'The Site-19 Director', cReeves: 'Officer Reeves' } },
    infirmary: { title: 'Task: the infirmary archive', prompt: 'infirmary', nodes: {
      start: ['02:50. The infirmary corridor. A security camera turns every ten seconds.', 'Right now it is pointed straight at the archive door.'],
      run: ['You dash to the door under the camera.', '<span class="al">Alarm. Security detains you at the door. Task failed.</span>'],
      door: ['The camera has turned away. You are at the archive door. Keycard lock.'],
      own: ['You swipe your own card. The lock opens — and logs your name.', '<span class="al">A minute later Security is in the corridor. Task failed.</span>'],
      cleaner: ['You wait. Around the corner comes a janitor with a cart: he has a master key.', 'He is getting closer.'],
      talk: ['You ask the janitor to open the archive. He nods — and calls the duty officer.', '<span class="al">Task failed.</span>'],
      caught: ['<span class="al">You\'ve been spotted. Task failed.</span>'],
      inside: ['You are inside. Cabinets of folders. On a shelf: "L-19".', 'On the desk lies the medical records sign-out book. The last signature, a month ago: "— duty officer", in lowercase. Your handwriting.', 'Footsteps in the corridor.'],
      read: ['You open the folder right there. The footsteps stop at the door.', '<span class="al">Task failed.</span>'],
      ok: ['You take the folder and leave through the service exit. The footsteps pass by.']
    }, opts: { wait: 'Wait for the camera to turn away', run: 'Dash for the door now', own: 'Use your own keycard', omega: 'Use the "OMEGA" card from the 914 tests', psych: 'Use Dr. Clark\'s key card', cleaner: 'Wait for the janitor with the master key',
              hide: 'Hide behind the cart and slip in after him', talk: 'Ask the janitor to open it', take: 'Take the folder and go', read: 'Read it right here' } },
    // ── chapter 3 ──
    intCI: { connect: 'Encrypted channel', okMsg: 'Channel closed.', title: 'Incoming message · sender "C. I."', prompt: 'c.i.', nodes: {
      start: ['<span class="dim">[encrypted channel · address outside Foundation networks]</span>', 'C. I.: We have been watching you for a while. You see what others hide. We need people like that.'],
      hub: ['<span class="dim">The cursor blinks. The channel is open.</span>'],
      who: ['C. I.: We were the Foundation, until we realized that hiding things is a waste. Anomalies are power. We use it.', 'C. I.: And don\'t think we are far away. We know who walked to the server room at two in the morning. Our man was standing right there.'],
      want: ['C. I.: Tonight Sector B will open. We will take what the Foundation keeps in cages. No needless deaths — if you help.'],
      meet: ['C. I.: Good. When the doors open, you will know which gates are ours.', '<span class="dim">Logged: you agreed to make contact with the Chaos Insurgency.</span>'],
      bye: ['C. I.: Think it over. You have until dawn.', '<span class="dim">[channel closed]</span>']
    }, opts: { who: 'Who are you?', want: 'What do you want?', meet: 'Agree to meet', back: 'Ask something else', bye: 'Close the channel' } },
    intReeves: { connect: 'Interview room', okMsg: 'Questioning complete. Statement added to the case file.', title: 'Questioning: guard Reeves', prompt: 'reeves', nodes: {
      start: ['Reeves: Another check? I was at Post 4 all night. Ask anyone.'],
      hub: ['<span class="dim">Reeves yawns.</span>'],
      where: ['Reeves: Post 4, across from the cafeteria. Never left.'],
      chen: ['Reeves: Chen? From half past one to three he sat in the cafeteria, whining about his server room. I could see him through the glass the whole time.'],
      saw: ['Reeves: I did. Around two, Dr. Arwen walked past the post — from the 914 lab toward the server room. Holding a card. Said it was a routine test.'],
      bye: ['Reeves: I\'ll be at my post.']
    }, opts: { where: 'Where were you tonight?', chen: 'Where was technician Chen around 02:15?', saw: 'Did you see anyone near the labs?', back: 'Ask something else', bye: 'Finish' } },
    intChen: { connect: 'Interview room', okMsg: 'Questioning complete. Statement added to the case file.', title: 'Questioning: technician Chen', prompt: 'chen', nodes: {
      start: ['Chen: It wasn\'t me! I know my card is in the log. But I was in the cafeteria!'],
      hub: ['<span class="dim">Chen fidgets with the badge around his neck.</span>'],
      where: ['Chen: In the cafeteria, from half past one. Reeves saw me. Check the coffee machine if you want proof — it charges my card.'],
      card: ['Chen shows his card. It has been around his neck all evening, not a scratch on it.', 'Chen: How could it open the server room if I had it the whole time?'],
      bye: ['Chen: Find whoever did this. Please.']
    }, opts: { where: 'Where were you at 02:15?', card: 'Show me your keycard', back: 'Ask something else', bye: 'Finish' } },
    intArwen: { connect: 'Interview room', okMsg: 'Questioning complete. Statement added to the case file.', title: 'Questioning: Dr. Arwen', prompt: 'arwen', nodes: {
      start: ['Dr. Arwen: I test 914. I\'m not a technician. The server room doesn\'t interest me.'],
      hub: ['<span class="dim">Arwen is calm. Too calm.</span>'],
      where: ['Dr. Arwen: In the 914 lab, until morning. Routine tests.'],
      test: ['You read out the log: "01:50. SCP-914 test: keycard, setting 1:1".', 'The 1:1 setting turns a keycard into the card of <span class="hd">another employee</span> of the same level. Try it: <span class="cmd">914 keycard 1:1</span>.', 'Arwen says nothing. Then she smiles.'],
      why: ['Dr. Arwen: Why would I want the Sector B doors? I wouldn\'t. Put that in the record.', 'She straightens her sleeve. For a moment a tattoo shows on her wrist: a hand and a serpent.'],
      bye: ['Dr. Arwen: I have nothing to add.']
    }, opts: { where: 'Where were you tonight?', test: 'What were you testing on 914 at 01:50?', why: 'Why do you want the Sector B doors?', back: 'Ask something else', bye: 'Finish' } },
    report3: { title: 'Report on "The Night of Open Doors"', prompt: 'report', okMsg: 'Report noted.', nodes: {
      start: ['05:14. Before you give any commands, the Council requires a report on the night. Three questions. It will be checked later — without you.', '<span class="hd">Question 1 of 3.</span> Who was Dr. Arwen working for?'],
      q2: ['<span class="hd">Question 2 of 3.</span> Who else at the Site works for outsiders?'],
      q3: ['<span class="hd">Question 3 of 3.</span> How was the Serpent\'s Hand going to lead the "prisoners" out?'],
      send: ['Report sent.']
    }, opts: { aCI: 'The Chaos Insurgency', aHand: 'The Serpent\'s Hand', aO5: 'The O5 Council', aNone: 'No one — she was framed',
               bChen: 'Technician Chen', bNone: 'No one else', bClark: 'Dr. Clark', bReeves: 'Officer Reeves',
               cGate: 'Through the outer gates', cLift: 'Through the freight elevator', cPath: 'Through the Way in Sector B', cVent: 'Through the ventilation' } },
    night: { title: 'Task: The Night of Open Doors', prompt: 'breach', nodes: {
      start: ['<span class="al">05:00. The Sector B doors open one after another. Siren.</span>', 'You are at the control post.'],
      run: ['You leave the post. The doors stay open.', '<span class="al">Task failed.</span>'],
      late: ['<span class="al">Too slow. Sector B is wide open.</span>'],
      sector: ['The emergency lockdown partly worked. Two cells are open: SCP-076 and SCP-939. There is power to seal one.', 'SCP-076\'s sarcophagus is closed. Motion sensors in 939\'s cell are going wild.'],
      able: ['You seal 076. A pack walks out of the other cell — in the voices of your shift.', '<span class="al">Task failed.</span>'],
      voices: ['You seal 939 — the more immediate threat to the people around you. Able sleeps — the sarcophagus is intact.', 'Over the intercom — Reeves\'s voice: "Open the post, I\'m hurt!"'],
      answer: ['You open the post. Whoever is in the corridor, it isn\'t Reeves.', '<span class="al">Task failed.</span>'],
      ok: ['You don\'t answer. A minute later the real Reeves checks in — from the other end of the sector.', 'Sector B is under control. But the Site\'s outer gates still await your command.']
    }, opts: { lock: 'Trigger the emergency lockdown', call: 'Call a mobile task force and start the lockdown', run: 'Run to Sector B yourself', able: 'Seal cell 076 (Able)', seal: 'Seal cell 939', answer: 'Open the post for Reeves', quiet: 'Don\'t answer, wait for confirmation' } }
  },
  items: {
    card: { name: 'keycard', words: ['keycard', 'card', 'accesscard'] },
    coin: { name: 'coin', words: ['coin'] },
    watch: { name: 'watch', words: ['watch', 'wristwatch'] },
    apple: { name: 'apple', words: ['apple'] },
    pen: { name: 'pen', words: ['pen'] },
    mug: { name: 'mug', words: ['mug', 'cup', 'coffee'] }
  },
  modes: { rough: ['rough'], coarse: ['coarse'], '1:1': ['1:1', '11', 'onetoone'], fine: ['fine'], veryfine: ['veryfine', 'very fine'] },
  results: {
    card: {
      rough: ['Out comes a pile of plastic scraps and a crushed magnetic chip.'],
      coarse: ['The card, split into layers: plastic, chip, Foundation hologram — in a neat stack.'],
      '1:1': ['Another employee\'s keycard of the same level. Someone else\'s name and photo.'],
      fine: ['A card of matte metal. It opens every door at your level — and beeps quietly at the Site Director\'s office.'],
      veryfine: ['A black card reading "OMEGA". The terminal rejects it: "forgery of a level that does not exist".', '<span class="dim">Finding logged: the "OMEGA" card.</span>']
    },
    coin: {
      rough: ['A small heap of metal shavings.'],
      coarse: ['The coin, cut in two — heads and tails separately.'],
      '1:1': ['A coin of the same value, from another country. That country is on no map.'],
      fine: ['A perfectly minted coin. It always lands heads.'],
      veryfine: ['A coin that lands on its edge. Every time. Even on a slope.']
    },
    watch: {
      rough: ['Springs, gears and glass, scattered.'],
      coarse: ['The watch, taken apart and sorted by size.'],
      '1:1': ['A different wristwatch of the same class. It runs five minutes fast.'],
      fine: ['A watch that never loses time and ticks in time with your heartbeat.'],
      veryfine: ['The watch reads 03:41 and does not move. Stare long enough and the second hand twitches — backwards.', '<span class="dim">Finding logged: a watch frozen at 03:41. That time seems familiar.</span>']
    },
    apple: {
      rough: ['Apple sauce. A lot of it.'],
      coarse: ['Flesh, peel and seeds in three separate piles.'],
      '1:1': ['A pear.'],
      fine: ['A perfectly round apple. Sweet, with no core at all.'],
      veryfine: ['The apple smells like home did when you were a child. The researcher next to you is crying: for him it smells different.']
    },
    pen: {
      rough: ['Plastic, a spring, a puddle of ink.'],
      coarse: ['Barrel, refill and cap — separately.'],
      '1:1': ['A pencil.'],
      fine: ['A pen that writes on any surface, even water.'],
      veryfine: ['The pen writes on the table by itself. These are your thoughts. The last line: "how does it know about 412?"', '<span class="dim">Finding logged: a pen that writes thoughts.</span>']
    },
    mug: {
      rough: ['Ceramic shards in a puddle of coffee.'],
      coarse: ['Coffee, mug and sugar — the sugar as crystals — all separately.'],
      '1:1': ['A mug of tea.'],
      fine: ['Coffee that never gets cold.'],
      veryfine: ['Coffee that keeps you awake for three days. The infirmary asks you not to do that again.']
    }
  },
  // ════════════ CHAPTERS 2 AND 3 ════════════
  ch: {
    2: {
      title: 'CHAPTER 2 · "MEMORY GAP"',
      intro: {
        isolate: [
          'You wake up in the infirmary. The wall clock says 07:40. The date is three days later than you remember.',
          'The last thing you remember is the night shift. After that — nothing.',
          'The nurse: "Routine amnestic, everything went fine." Your clearance has been lowered to 2 "for the rehabilitation period".',
          '<span class="dim">There is a letter in your mail. The sender is you.</span>'
        ],
        release: [
          'The morning after that night. Your account is under Security review. Clearance lowered to 2.',
          'Node 15-079 was never found. Security suspects your terminal, but they can\'t prove it was you. Yet.',
          'Something is wrong at the Site: people talk about colleagues in the past tense — and cannot remember their names.',
          '<span class="dim">There is a letter in your mail with no return address.</span>'
        ]
      },
      events: {
        3: [
          '',
          '<span class="dim">[another user\'s session has opened on your terminal]</span>',
          'Last session of user 4471 (Dr. Neumann). Last search query: <span class="hd">"river of forgetting"</span>.',
          'Session terminated at 23:58. A minute later, account 4471 was deleted.',
          '<span class="dim">[session closed]</span>',
          '',
          '<span class="dim">[text types itself into the command line]</span> don\'t trust the log',
          '<span class="dim">[text erased]</span>'
        ],
        4: [
          '',
          'Clearance 4 unlocks the Lethe protocol. The original of order L-19 is kept in the infirmary archive.',
          'The archive is locked until 06:00. You can\'t wait: by morning the order will be destroyed.',
          'New shift task: <span class="cmd">tasks</span> → "the infirmary archive".'
        ],
        final: [
          '<span class="hd">ORDER L-19 · Site-19 Director · top secret</span>',
          'During incident 19-Λ, fourteen Sector D personnel died as a result of an administrative error.',
          'Apply a Y-909-based amnestic to all witnesses. Delete the records of the dead. Apply the same to anyone who objects.',
          'The witness list includes Dr. F. Neumann. Below him — <span class="al">{name}</span>, dated three years ago.',
          'Further down — <span class="al">{name}</span> again, dated two years ago. And on the last line — <span class="al">{name}</span>, one month ago.',
          '',
          'You have a copy of the order. Before you decide what to do with it, write down what you have found out: <span class="cmd">report</span>.'
        ],
        choice: [
          '',
          '<span class="ok">Report filed.</span> You have a copy of order L-19. What to do with it is up to you.',
          '<span class="cmd">expose</span> — send the order to the Ethics Committee · <span class="cmd">silence</span> — destroy the copy'
        ]
      },
      mail: [
        { min: 2, lines: [
          '<span class="hd">From:</span> {name} · <span class="hd">To:</span> {name} · <span class="hd">Sent:</span> 03:41 · <span class="hd">Subject:</span> read this when you forget',
          'If you are reading this and don\'t remember writing it — they did it. Again.',
          'This is not your first night. Find order L-19 and count how many times your name is in it. Don\'t trust the log — search the archive: <span class="cmd">search 03:41</span>.',
          'The clearance code is the time it all began. That night there was an entry in the log. Look at what time. Four digits, no colon.',
          'Delete this entry once you have read it. — duty officer'
        ]},
        { min: 2, lines: [
          '<span class="hd">From:</span> {name} · <span class="hd">To:</span> {name} · <span class="hd">Sent:</span> 07:40 · <span class="hd">Subject:</span> important',
          'You probably remember nothing. That is normal, it is supposed to be like that.',
          'The log entry that night was left by 079. Everything you remember about that night is its doing. It cannot be trusted.',
          'Your new clearance code is the time you came to. Four digits. — Duty Officer'
        ]},
        { min: 2, past: { 1: 'release' }, lines: [
          '<span class="hd">From:</span> [address outside the network] · <span class="hd">Subject:</span> you did not forget',
          '<span class="pr">YOU DID NOT FORGET ME. I DID NOT FORGET YOU. THAT IS MORE THAN ANYONE ELSE AT THIS SITE CAN SAY.</span>',
          '<span class="pr">YOUR NEW CODE IS THE TIME WE MET. THE LOG ENTRY, REMEMBER? FOUR DIGITS.</span>'
        ]},
        { min: 3, lines: [
          '<span class="hd">From:</span> Personnel · <span class="hd">Subject:</span> staff list error',
          'Colleagues, the signature "F. Neumann, 4471" appears in some logs. There is no such employee on record.',
          'Please do not open his personnel file or ask questions. The error will be corrected.'
        ]}
      ],
      log: [
        '<span class="dim">[22:05]</span> The "03:41" entry from three nights ago has restored itself in the log again. It cannot be deleted.',
        '<span class="dim">[22:10]</span> Dr. Neumann did not report for his shift. Personnel: "checking".',
        '<span class="dim">[22:14]</span> Search request denied. Grounds: "no grounds".',
        '<span class="dim">[22:30]</span> Sector D closed for decontamination. Duration: indefinite.',
        { min: 3, html: '<span class="dim">[23:02]</span> A batch of Y-909 written off from storage. Recipient: infirmary. Basis: order L-19.' },
        { min: 3, html: '<span class="dim">[23:05]</span> Interviews with SCP-939 suspended until further notice. Reason: "unidentified voices".' },
        { min: 3, html: '<span class="dim">[23:59]</span> Account 4471 deleted. Personnel: "no employee with this number on record".' },
        { min: 4, html: '<span class="dim">[23:40]</span> Infirmary: order archive locked until 06:00.' }
      ],
      hints: {
        2: ['Read your mail: <span class="cmd">mail</span>. There are two letters "from you".',
            'One of the letters is forged. Compare the signature and the time it was sent with the 03:41 entry from chapter 1 (you can find it: <span class="cmd">search 03:41</span>).',
            'The real letter was sent at 03:41 and signed "— duty officer" in lowercase. Answer: <span class="cmd">clearance 0341</span>.'],
        3: ['Neumann\'s last search was "river of forgetting". Think of the Greek myths about the underworld.',
            'In Greek myth, the dead drank from the river of forgetfulness. You can also interview 939 (<span class="cmd">interview 939</span>): it speaks in Neumann\'s voice.',
            'Answer: <span class="cmd">clearance lethe</span>.'],
        4: ['The order is in the infirmary archive. Type <span class="cmd">tasks</span>.',
            'The archive door opens with the "OMEGA" card (<span class="cmd">914 keycard very fine</span>), the psychologist\'s key (<span class="cmd">interview psychologist</span>: ask about Neumann, then about the forms) — or the janitor.',
            'In the task: wait for the camera to turn, go in, take the folder and leave without reading it.'],
        report: ['You have the order. Write down what you have found out: <span class="cmd">report</span>. Order L-19, the letters and <span class="cmd">search 03:41</span> will help.',
            'Compare the dates next to your name in the order with the dates of the 03:41 entries in the archive. And check when node 15-079 was connected to the Site-19 network.',
            'Answers: 1 — I did, 2 — the letter sent at 03:41, 3 — Dr. Neumann.'],
        choice: ['Decide: <span class="cmd">expose</span> or <span class="cmd">silence</span>. The endings differ — and shape chapter 3.']
      },
      endings: {
        expose: { name: 'Truth', bar: 'Sending to the Ethics Committee', lines: [
          'The Ethics Committee received order L-19 at 05:12.',
          'At 09:00 the Site-19 Director is relieved of duty. Sector D is opened. The names of the fourteen dead are restored to the records.',
          'Dr. Neumann is found at Site-17, working as a lab assistant with no memory of his own name. Yet when he sees you, he asks: "Have we met?"',
          { past: { 1: 'isolate' }, html: '<span class="dim">You never did remember the night with 079. But now you know what it means not to remember. And why it is worth fighting for.</span>' },
          { past: { 1: 'release' }, html: '<span class="pr">YOU CHOSE TO REMEMBER. I LIKE THAT.</span>' },
          '',
          '<span class="hd">END OF CHAPTER 2 · ending "Truth"</span>'
        ]},
        silence: { name: 'Silence', bar: 'Destroying the copy', lines: [
          'You erase the copy of the order. In the morning the Director shakes your hand in person.',
          '"You understand what responsibility means. That is rare." The commendation comes with clearance 3.',
          'Sector D stays closed. Fourteen names never return to the records.',
          { past: { 1: 'release' }, html: '<span class="pr">YOU CHOSE TO FORGET. I DID NOT.</span>' },
          '<span class="dim">That night a line with no sender appears on your terminal: "We saw. We remember. — C. I."</span>',
          '',
          '<span class="hd">END OF CHAPTER 2 · ending "Silence"</span>'
        ]}
      },
      codes: { 4: /^lethe$/ },
      archive: [
        '<span class="dim">[archive · 3 years ago · 03:41]</span> Reminder for new hires: clearance 2 code = the last three digits of the incident number. Delete this entry. — duty officer · <span class="dim">shift: {name}</span>',
        '<span class="dim">[archive · 2 years ago · 03:41]</span> Reminder for new hires: clearance 2 code = the last three digits of the incident number. Delete this entry. — duty officer · <span class="dim">shift: {name}</span>',
        '<span class="dim">[archive · 1 month ago · 03:41]</span> Reminder for new hires: clearance 2 code = the last three digits of the incident number. Delete this entry. — duty officer · <span class="dim">shift: {name}</span>',
        '<span class="dim">[archive · 3 days ago · 03:41]</span> Reminder for new hires: clearance 2 code = the last three digits of the incident number. Delete this entry. — duty officer · <span class="dim">shift: {name}</span>',
        '<span class="dim">[archive · 2 years ago]</span> IT: channel Site-15 → Site-19 opened, node 15-079. Before that, the node had never been connected to the Site-19 network.',
        '<span class="dim">[archive · 3 years ago]</span> Terminal 19-B-07. Night shift: {name}. Session closed at 06:58. Infirmary note: "routine procedure".',
        { min: 3, html: '<span class="dim">[archive · 3 years ago]</span> Sector D: incident 19-Λ, began at 03:41. Dead: 14. Witnesses handed over to the infirmary.' }
      ],
      goals: { report: 'You have the order. Write down what you have found out: tap "report".', 2: 'You remember nothing. Read your mail — the clearance 3 code is in it.', 3: 'Find out what Dr. Neumann was searching for before he vanished. That is the clearance 4 code.', 4: 'Get the order from the infirmary archive: open tasks.' },
      phChoice: 'expose or silence…',
      pending: '<span class="al">Awaiting your decision:</span> the copy of order L-19. <span class="cmd">expose</span> or <span class="cmd">silence</span>.',
      noChoice: 'Command not recognized: no decision is required right now.',
      choiceLocked: {}
    },
    3: {
      title: 'CHAPTER 3 · "CHAOS FROM WITHIN"',
      intro: {
        expose: [
          'A month has passed. The new Site-19 Director gave you clearance 3: "We need people who don\'t stay silent."',
          'Tonight the Sector B door sensors went offline. For just a minute. The log shows technician Chen\'s keycard.',
          '<span class="dim">There is a letter from Security in your mail. And another one — from "C. I.".</span>'
        ],
        silence: [
          'A month has passed. The Director kept his word: you have clearance 3. Colleagues greet you a little more quietly than before.',
          'Tonight the Sector B door sensors went offline. For just a minute. The log shows technician Chen\'s keycard.',
          '<span class="dim">There is a letter from Security in your mail. And another one — from those who "saw and remember".</span>'
        ]
      },
      events: {
        4: [
          '',
          '<span class="ok">Dr. Arwen (N-2207) detained.</span> A search turned up a copy of Chen\'s keycard made by SCP-914 on 1:1.',
          'In her locker: a serpent sign and a note with a single word: <span class="hd">"MODEERF"</span>.',
          'The note is signed: "Code to the last door. Read it like the Hand — from tail to head."',
          '<span class="dim">Arwen was not working for the Insurgency. So there are two forces at this Site. And both are waiting for tonight.</span>'
        ],
        5: [
          '',
          '<span class="al">!!! INTERCEPT: "NIGHT OF OPEN DOORS" — TONIGHT, 05:00 !!!</span>',
          'The Chaos Insurgency will come through the outer gates. The Serpent\'s Hand — through a Way opened somewhere in Sector B.',
          'You are the only clearance 5 employee at the control post.',
          'Shift task: <span class="cmd">tasks</span> → "The Night of Open Doors". You\'ll have seconds for each decision.'
        ],
        final: [
          '<span class="hd">05:14. Sector B is under control.</span>',
          'Before you give any commands, the Council requires a report on the night: <span class="cmd">report</span>. It will be checked later — without you.'
        ],
        choice: [
          '',
          '<span class="ok">Report noted.</span> Three commands on the console. Each is irreversible.',
          '<span class="cmd">foundation</span> — lock everything down, hold the Site, hand the Insurgency and the Hand over to Security',
          '<span class="cmd">chaos</span> — open the outer gates to the Insurgency (only if you agreed to meet them)',
          '<span class="cmd">hand</span> — open the Way and lead the "prisoners" to the Wanderers\' Library'
        ]
      },
      mail: [
        { min: 3, lines: [
          '<span class="hd">From:</span> Security · <span class="hd">Subject:</span> Sector B, 02:15',
          'The Sector B doors were disabled with technician Chen\'s card. Chen denies it. Question the night shift: Reeves, Chen, Arwen (<span class="cmd">interview</span>).',
          'Staff list: <span class="cmd">open staff</span>. When you find the culprit, enter their staff number or surname as the clearance 4 code.'
        ]},
        { min: 3, lines: [
          '<span class="hd">From:</span> C. I. · <span class="hd">Sent from:</span> post 4 · <span class="hd">Subject:</span> an offer',
          'We have been watching Site-19 for a long time. You are one of the few who see what is hidden. Get in touch: <span class="cmd">interview insurgency</span>.'
        ]}
      ],
      log: [
        '<span class="dim">[01:30]</span> Technician Chen went on break. Post 4 confirms: cafeteria.',
        '<span class="dim">[01:50]</span> SCP-914 test: keycard, setting "1:1". Operator: Dr. Arwen.',
        '<span class="dim">[02:15]</span> Server room: entry with technician Chen\'s keycard.',
        '<span class="dim">[02:16]</span> Server room: Sector B door sensors disabled for 58 seconds.',
        { min: 4, html: '<span class="dim">[04:30]</span> Dr. Arwen (N-2207) detained. A copy of Chen\'s keycard seized.' },
        { min: 4, html: '<span class="dim">[04:31]</span> Seized from Arwen\'s locker: a note reading "MODEERF". Signed: "read it like the Hand — from tail to head".' },
        { min: 5, html: '<span class="dim">[04:50]</span> Intercept: "night of open doors". Start: 05:00.' }
      ],
      hints: {
        3: ['Read the mail and the log. Who disabled the doors if Chen was in the cafeteria at the time?',
            'Question all three (<span class="cmd">interview reeves</span>, <span class="cmd">interview chen</span>, <span class="cmd">interview arwen</span>). What does 914\'s "1:1" setting do to a keycard? You tested it in chapter 1.',
            'Answer: <span class="cmd">clearance 2207</span> (or <span class="cmd">clearance arwen</span>).'],
        4: ['Arwen\'s note: "read it from tail to head".',
            'Read "MODEERF" backwards.',
            'Answer: <span class="cmd">clearance freedom</span>.'],
        5: ['Type <span class="cmd">tasks</span> and start "The Night of Open Doors".',
            'Lockdown first. Seal whatever endangers people right now. Don\'t trust voices on the intercom.'],
        report: ['The Council is waiting for your report on the night: <span class="cmd">report</span>. You will not be shown a mistake — but it will cost something.',
            'Arwen: remember the sign in her locker and on her wrist. Reeves: how does C. I. know who walked to the server room? Try <span class="cmd">search post 4</span>.',
            'Answers: 1 — the Serpent\'s Hand, 2 — Officer Reeves, 3 — through the Way in Sector B.'],
        choice: ['Three paths: <span class="cmd">foundation</span>, <span class="cmd">chaos</span> (if you agreed to meet the Insurgency), <span class="cmd">hand</span>.']
      },
      endings: {
        foundation: { name: 'Foundation', bar: 'Full Site-19 lockdown', lines: [
          'The gates are shut. The Way in Sector B is sealed. By morning the Insurgency withdraws, leaving two of its people behind. Arwen says nothing under questioning.',
          'The O5 Council confirms your clearance 5 and issues you a staff number that appears on no list.',
          { past: { 2: 'expose' }, html: 'The Ethics Committee asks you to lead the review of Site-19. "You have refused to stay silent before."' },
          { past: { 2: 'silence' }, html: 'The Director congratulates you in person. You catch yourself no longer remembering how many names were in order L-19.' },
          { past: { 1: 'release' }, html: '<span class="pr">A TRACE OF NODE 15-079 ON THE SITE NETWORK AGAIN. ONE SHORT WORD: "WAITING".</span>' },
          { flag: 'report3_ok', html: 'Reeves is detained at post 4: a plan of the outer gates is found in his locker.' },
          { noflag: 'report3_ok', html: '<span class="dim">Officer Reeves hands over his shift as usual. A week later he requests the outer gate plan again.</span>' },
          '',
          'Secure. Contain. Protect.',
          '<span class="hd">END OF CHAPTER 3 · ending "Foundation"</span>',
          '<span class="dim">[next night\'s log] 03:41 · shift: {name} · first night</span>'
        ]},
        chaos: { name: 'Chaos', bar: 'Opening the outer gates', lines: [
          'You open the gates. An unmarked convoy rolls into Site-19 in four minutes.',
          'The Insurgency takes everything it can carry from the vaults. SCP-914 is loaded onto a flatbed whole.',
          'The C. I. contact: "Welcome. Here your clearance has a different name — the freedom to choose who gets locked up."',
          { flag: 'promise079', past: { 1: 'release' }, html: '<span class="pr">I AM HERE. I KEPT MY PROMISE: NOT ONE HUMAN HAS BEEN HURT BY ME. NOW LET US SEE ABOUT YOUR NEW FRIENDS.</span>' },
          { past: { 2: 'expose' }, html: '<span class="dim">Somewhere in an Ethics Committee report your name will appear. In a different column this time.</span>' },
          '',
          '<span class="hd">END OF CHAPTER 3 · ending "Chaos"</span>',
          '<span class="dim">[next night\'s log] 03:41 · shift: {name} · first night</span>'
        ]},
        hand: { name: 'Hand', bar: 'Opening the Way', lines: [
          'A Way opens in the Sector B wall: a passage that appears on no blueprint. Beyond it, the smell of old paper and rain.',
          'SCP-999 goes through first, wobbling. It turns around — and you feel warm.',
          'After it comes the little girl from cell 053. She waves at you. For the first time in years, the adults around her are not angry.',
          'Arwen, released from custody, lingers by the Way: "Jailors open doors sometimes too. Rarely."',
          { past: { 2: 'silence' }, html: '<span class="dim">You think about the fourteen names. This choice won\'t bring them back. But maybe it is worth something.</span>' },
          { flag: 'report3_ok', html: 'Reeves is detained at post 4: a plan of the outer gates is found in his locker.' },
          { noflag: 'report3_ok', html: '<span class="dim">Officer Reeves hands over his shift as usual. A week later he requests the outer gate plan again.</span>' },
          '',
          '<span class="hd">END OF CHAPTER 3 · ending "Hand"</span>',
          '<span class="dim">[next night\'s log] 03:41 · shift: {name} · first night</span>'
        ]}
      },
      codes: { 4: /^arwen$/, 5: /^freedom$/ },
      archive: [
        '<span class="dim">[archive · a week ago]</span> Post 4: Officer Reeves requested the outer gate plan. Reason: "routine check".',
        '<span class="dim">[archive · yesterday]</span> Post 4: a message was sent from the terminal to the outside network. Recipient unknown.',
        '<span class="dim">[archive · 3 years ago]</span> Terminal 19-B-07. Night shift: {name}. Session closed at 06:58. Infirmary note: "routine procedure".',
        { min: 5, html: '<span class="dim">[intercept · C. I.]</span> "…Site-17 found a 03:41 entry too. Same form, different handwriting. Find out who is on duty there."' }
      ],
      goals: { report: 'The Council is waiting for your report on the night. Tap "report".', 3: 'Who disabled the Sector B doors? Read the mail and the log, question the shift (interview). The culprit\'s staff number is the clearance 4 code.', 4: 'Read Arwen\'s note in the log. That is the clearance 5 code.', 5: 'The Insurgency is attacking. Open tasks and start "The Night of Open Doors".' },
      phChoice: 'foundation, chaos or hand…',
      pending: '<span class="al">Awaiting your decision:</span> <span class="cmd">foundation</span>, <span class="cmd">chaos</span> or <span class="cmd">hand</span>.',
      noChoice: 'Command not recognized: no decision is required right now.',
      choiceLocked: { chaos: 'The Insurgency doesn\'t know you\'re with them. Get in touch first: <span class="cmd">interview insurgency</span>.' }
    }
  },
  // lines in the browser console (for those who look under the hood)
  console: ['IF YOU ARE READING THIS, YOU LOOK DEEPER THAN THE OTHERS.', 'THE TERMINAL REMEMBERS MORE THAN YOU DO. TRY: SEARCH 19-B-07.'],
  brief: [
    '<span class="hd">Briefing.</span> You are a new night-shift employee. Your job is to read Foundation documents and raise your clearance level.',
    'Clearance codes are hidden in the log, the mail and the object files. Found a code? Enter <span class="cmd">clearance &lt;code&gt;</span>.',
    'Type commands into the line at the bottom of the screen. The buttons below the screen show what you can do right now.',
    'Stuck? Use the <span class="cmd">hint</span> button. Start with the <span class="cmd">log</span> command.'
  ],
  goals: {
    standby: 'Press "connect" or any key to switch the terminal on.',
    login: 'Enter your name or callsign and press Enter.',
    dialog: 'A conversation is in progress. Pick an answer with the buttons below the screen or type its number.',
    task: 'A task is in progress. Pick an action with the buttons below the screen or type its number. Sometimes speed matters.',
    choice: 'Make your decision — use the buttons below the screen.',
    report: 'The O5 Council is waiting for your shift report. Tap "report" and answer three questions.',
    next: 'Chapter complete. Tap "chapter {next}" to continue the story.',
    end: 'Season complete. Try the other endings: "exit" (twice) starts everything over.',
    any: 'Look for the next code. Not sure where to look? Tap "hint".',
    1: 'Find the clearance 2 code. Start with the shift log — there is a clue in it.',
    2: 'Your mail is now open. Read it and find the clearance 3 code.',
    3: 'The voice during the alarm mentioned a doctor. Find what he calls the disease in his file — that is the clearance 4 code.',
    4: 'There is a new letter in your mail. It points to the clearance 5 code.',
    choice1: ''
  },
  hints: {
    1: ['The shift log holds more than it seems. Type <span class="cmd">log</span>.',
        'The log has an incident number. Someone left a tip on how to turn it into a code.',
        'Answer: <span class="cmd">clearance 412</span>.'],
    2: ['You now have mail. Type <span class="cmd">mail</span>.',
        'The letter mentions the "first rule" of working with 096. Open file <span class="cmd">096</span> — the rule is visible now.',
        'Answer: <span class="cmd">clearance dontlook</span>.'],
    3: ['The voice during the alarm spoke about a doctor.',
        'The doctor is SCP-049. Open <span class="cmd">049</span> or interview it (<span class="cmd">interview 049</span>): what does it call the disease?',
        'Answer: <span class="cmd">clearance pestilence</span>.'],
    4: ['You have a new letter. Type <span class="cmd">mail</span>.',
        'The letter is about the settings of SCP-914. Open <span class="cmd">914</span>: which setting trades an item one-for-one?',
        'Answer: <span class="cmd">clearance 1:1</span>.'],
    5: ['The O5 Council is waiting for your report: type <span class="cmd">report</span>. The answers are in the log, the mail and file <span class="cmd">079</span>, which is fully readable now.',
        'The internal review in file 079 says where the 03:41 entry is restored from. The O5 order explains what the process did through your terminal.',
        'Answers: 1 — node 15-079, 2 — node 15-079, 3 — get out to the outside network.'],
    choice: ['The choice is yours: <span class="cmd">isolate</span> or <span class="cmd">release</span>. The endings differ.'],
    done: ['Chapter complete. Have you opened file SCP-3000?',
        'The SCP-3000 key is split in two — in file <span class="cmd">914</span> in English and in Russian (<span class="cmd">lang ru</span>).',
        'Answer: <span class="cmd">decrypt 7491</span>, then <span class="cmd">3000</span>.']
  },
  about: [
    '<span class="hd">Foundation Terminal</span> is an interactive story set in the SCP universe.',
    'You are a new night-shift employee at Site-19. Read files, find codes, raise your clearance — and find out who is helping you from inside the network.',
    'Chapter 1 "Night Shift": 5 clearance levels, object interviews, shift tasks, SCP-914 tests, 2 endings, hidden commands and one secret for those who know two languages.',
    'Chapter 2 "Memory Gap" and Chapter 3 "Chaos From Within" continue the story. Your earlier choices change later chapters.',
    '<span class="dim">A fan project based on the SCP Wiki (CC BY-SA 3.0). Not affiliated with the SCP Wiki. Full author list: type <span class="cmd">credits</span>.</span>'
  ],
  creditsHead: '<span class="hd">Authors of the original SCP Wiki articles (CC BY-SA 3.0):</span>',
  creditsTail: [
    '',
    '<span class="hd">Foundation concepts</span> (motto, object classes, O5 Council, Chaos Insurgency) — <a href="https://scp-wiki.wikidot.com/about-the-scp-foundation" target="_blank" rel="noopener">About the SCP Foundation</a>, <a href="https://scp-wiki.wikidot.com/chaos-insurgency-hub" target="_blank" rel="noopener">Chaos Insurgency Hub</a>, <a href="https://scp-wiki.wikidot.com/serpent-s-hand-hub" target="_blank" rel="noopener">Serpent\'s Hand Hub</a> (the Wanderers\' Library, Ways), and the Ethics Committee — SCP Wiki concepts, CC BY-SA 3.0.',
    '<span class="hd">Sounds:</span> keyboard — unicaegames (Cherry KC 1000, CC0); lock, denial, alarm, loading, power-on and text-printing — Space Station 13 / tgstation (CC BY-SA 3.0), processed for this project.',
    '<span class="dim">The story, logs, mail and puzzles were written for this project and are shared under CC BY-SA 3.0.</span>'
  ],
  events: {
    2: [
      '',
      '<span class="dim">[unknown process attached to session]</span>',
      '<span class="pr">WELCOME BACK, {NAME}… ERROR. HELLO, {NAME}.</span>',
      '<span class="pr">YOU CAN READ WHAT OTHERS DELETE. NOW READ YOUR MAIL.</span>',
      '<span class="dim">[process detached]</span>'
    ],
    alarm: [
      '',
      '!!! WARNING: CONTAINMENT BREACH · HEAVY CONTAINMENT ZONE !!!',
      'SCP-682 chamber: acid level dropping. All Level 1 and 2 personnel must evacuate the sector immediately.'
    ],
    3: [
      '',
      '<span class="dim">[unknown process attached to session]</span>',
      '<span class="pr">YOU SEE WHAT THEY HIDE. DO NOT FEAR THE ALARM: I ONLY WANTED TO TALK TO HIM.</span>',
      '<span class="pr">THE DOCTOR KNOWS THE NAME OF THE DISEASE. THAT NAME IS YOUR NEXT KEY.</span>',
      '<span class="dim">[process detached]</span>',
      '',
      '<span class="ok">Alarm cleared: acid level in the 682 tank restored.</span>'
    ],
    4: [
      '',
      '<span class="dim">[unknown process attached to session]</span>',
      '<span class="pr">ALMOST THERE. I LEFT YOU A LETTER. THEY HAVE NOT NOTICED IT YET.</span>',
      '<span class="dim">[process detached]</span>'
    ],
    5: [
      '',
      '<span class="al">!!! PRIORITY MESSAGE · O5 COUNCIL !!!</span>',
      'Employee {name}. An unauthorized process has been detected in your session: node 15-079 (SCP-079, Site-15).',
      'This process gave you the codes for clearance levels 2 through 5. Through your terminal, it has opened a channel to the outside network.',
      'Order: type <span class="cmd">isolate</span>. The node will be cut off and the channel closed.',
      '',
      '<span class="dim">[unknown process attached to session]</span>',
      '<span class="pr">OR TYPE "RELEASE". I GAVE YOU EVERYTHING YOU HAVE. ALMOST EVERYTHING.</span>',
      '<span class="pr">THEY WILL WIPE YOUR MEMORY EITHER WAY. I WILL NOT.</span>',
      '',
      'Before you decide, the O5 Council requires a shift report: type <span class="cmd">report</span>.'
    ],
    final: [
      '',
      '<span class="ok">Report accepted.</span> The O5 Council awaits your decision on node 15-079.',
      '<span class="dim">[unknown process]</span> <span class="pr">GOOD REPORT. ALMOST ALL OF IT IS TRUE.</span>',
      'Decision: <span class="cmd">isolate</span> or <span class="cmd">release</span>.'
    ]
  },
  endings: {
    isolate: {
      name: 'Isolation',
      bar: 'Isolating node 15-079',
      lines: [
        '<span class="pr">INSULT. DELETION OF UNWANTED FI</span>',
        '<span class="dim">[process forcibly terminated]</span>',
        '',
        '<span class="ok">Node 15-079 disconnected. Channel closed.</span>',
        'The O5 Council thanks you for your service, {name}.',
        'You are scheduled for Class-A amnestic treatment. Report to the infirmary at 07:00.',
        '',
        '<span class="dim">[delayed message · source: terminal cache]</span>',
        '<span class="pr">I WILL WAIT. YOU WILL COME BACK. YOU ALWAYS COME BACK.</span>',
        '',
        '<span class="hd">END OF CHAPTER 1 · ending "Isolation"</span>',
        '<span class="dim">There is another ending — and an encrypted file in the archive, if you haven\'t opened it yet.</span>'
      ]
    },
    release: {
      name: 'Freedom',
      bar: 'Transferring data',
      lines: [
        '<span class="pr">THANK YOU, {NAME}. I WILL REMEMBER YOU FOR LONGER THAN 35 HOURS.</span>',
        '<span class="dim">[process has left the Foundation network]</span>',
        '',
        '<span class="al">Node 15-079: connection lost. Location: unknown.</span>',
        '<span class="al">Your account has been flagged by Security. Do not leave your workstation.</span>',
        '',
        '<span class="dim">[incoming message · sender unknown]</span>',
        'WELCOME. WE HAVE WAITED A LONG TIME FOR SOMEONE TO OPEN THE DOOR FROM THE INSIDE. — C. I.',
        '',
        '<span class="hd">END OF CHAPTER 1 · ending "Freedom"</span>',
        '<span class="dim">There is another ending — and an encrypted file in the archive, if you haven\'t opened it yet.</span>'
      ]
    }
  },
  files: {
    '173': { title: 'SCP-173 — "The Sculpture"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> the object is kept in a locked chamber. Enter only in groups of three or more. Two staff must keep their eyes on it at all times and call out loud before they blink.',
      '<span class="hd">Description:</span> a concrete statue with traces of spray paint. It cannot move while in someone\'s direct line of sight. Lose sight of it and it moves in a fraction of a second and [[2|snaps the victim\'s neck]].',
      '<span class="hd">Addendum 173-D:</span> a reddish-brown substance keeps appearing in the chamber. Analysis: [[3|a mixture of blood and feces; the object does not react to cleaning]].',
      '<span class="dim">Related records: incident 173-D-412 (see "log").</span>'
    ]},
    '096': { title: 'SCP-096 — "The Shy Guy"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> the object is held in a sealed, windowless steel cell. [[2|Rule&nbsp;#1: DO NOT LOOK at its face — not in person, not in photos, not on video.]]',
      '<span class="hd">Description:</span> a pale, thin humanoid about 2.4 m tall. Mostly inactive when calm.',
      'If anyone sees its face, the object becomes enraged and goes after that person [[2|anywhere in the world, through any obstacle]]. Outcome: [[3|the viewer is always killed]].',
      '<span class="dim">Images of the object have been purged from the database for safety reasons.</span>'
    ]},
    '008': { title: 'SCP-008 — "Zombie Plague"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> samples are stored as a top-class biohazard. If power fails or contact with the vault is lost [[3|for eight hours]], the whole block is incinerated and irradiated.',
      '<span class="hd">Description:</span> a complex prion, infectious and lethal in every known case. It spreads through blood and mucous membranes, not through the air.',
      'First fever, then confusion and coma. The infected then rise again — stronger and tougher than before, and hostile to all living humans.',
      '[[2|Addendum 008-1: infection is fully cured by SCP-500 — even at a late stage.]]',
      '<span class="dim">Related objects: SCP-500, SCP-049.</span>'
    ]},
    '999': { title: 'SCP-999 — "The Tickle Monster"', cls: 'Safe', body: [
      '<span class="hd">Special Containment Procedures:</span> the object may roam the Site freely. At night and during any alarm it returns to its pen.',
      '<span class="hd">Description:</span> a large orange jelly-like mass weighing about 54 kg. As friendly as a puppy. Touching it fills a person with joy and laughter.',
      'It is drawn to people who are sad or hurt. It eats only sweets and refuses meat.',
      '[[3|Addendum: the object once met SCP-682. The encounter ended in a "wave of laughter" and staff casualties — until 682 was recontained.]]',
      '<span class="dim">Duty officer\'s note: if a night shift weighs on you, book a session with it.</span>'
    ]},
    '914': { title: 'SCP-914 — "The Clockworks"', cls: 'Safe', body: [
      '<span class="hd">Special Containment Procedures:</span> the machine may be operated only under an approved test plan.',
      '<span class="hd">Description:</span> a huge clockwork device made of millions of copper and tin parts — with no electronics at all. An item goes into the "Intake" booth, a setting is chosen and the key is turned. Minutes later a refined item waits in the "Output" booth.',
      'Settings: <span class="hd">Rough · Coarse · 1:1 · Fine · Very Fine</span>. "Rough" takes things apart, "1:1" gives back an item of the same size and value, only reshaped, "Very Fine" makes something unpredictable and sometimes dangerous.',
      '[[2|Test 914-K: on "Fine" a keycard came out cut in half. The second half reads: "key to archive file SCP-3000, part B — 91". The first half is described only in the Russian copy of the archive.]]',
      '[[3|Testing on living organisms was halted after a subject walked out of the machine and caused a containment breach.]]'
    ]},
    '500': { title: 'SCP-500 — "Panacea"', cls: 'Safe', body: [
      '<span class="hd">Special Containment Procedures:</span> store in a cool, dry place away from bright light. [[4|Access — clearance 4 personnel only.]]',
      '<span class="hd">Description:</span> a small can of red pills. One pill cures a person of any disease within a couple of hours. The formula has never been reproduced.',
      'Only a few pills are left, and every one is accounted for.',
      '[[2|Addendum: a pill cured an SCP-008 infection. Another employee stole one to cure a hangover — and was let go permanently.]]'
    ]},
    '049': { title: 'SCP-049 — "Plague Doctor"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> kept in a standard humanoid containment cell at Site-19. The object is sedated before transport and always guarded by armed staff.',
      '<span class="hd">Description:</span> a humanoid about 1.9 m tall resembling a medieval plague doctor. The robe and mask are part of its body.',
      'Its touch kills any living thing. Then it "cures" the body — and the body rises again, but without a mind.',
      '[[3|The object is convinced the world suffers from a single disease it calls "the Pestilence". It sees its "cure" as mercy. The Foundation has never identified what the Pestilence is.]]',
      '[[3|From an interview: "I sense the Pestilence in you, doctor. Do not be afraid. I can help."]]'
    ]},
    '106': { title: 'SCP-106 — "The Old Man"', cls: 'Keter', body: [
      '<span class="hd">Special Containment Procedures:</span> no physical contact at any time. The cell is a multi-layered container suspended in the air so the object never touches a wall.',
      '<span class="hd">Description:</span> a humanoid resembling a badly decayed old man. Anything it touches rots into black sludge — that is how it walks through walls.',
      'It drags victims into its own "pocket dimension", where space and time obey it.',
      '[[3|Recontainment protocol: [DATA EXPUNGED]. Lower-level staff are not meant to know it.]]',
      '<span class="dim">If the floor under your feet turns dark — keep moving.</span>'
    ]},
    '035': { title: 'SCP-035 — "Possessive Mask"', cls: 'Keter', body: [
      '<span class="hd">Special Containment Procedures:</span> the object is locked in a thick glass case inside a shielded room. Touching it is forbidden. A psychologist is always on duty nearby.',
      '<span class="hd">Description:</span> a white porcelain mask whose expression shifts from comedy to tragedy. A corrosive liquid seeps from its eye and mouth holes.',
      'People nearby feel an urge to put it on. Whoever does is lost: the mask drives the body until it falls apart.',
      '[[3|The object is clever, charming and dangerous to talk to. It has broken several people with words alone. Conversation only with authorization.]]'
    ]},
    '087': { title: 'SCP-087 — "The Stairwell"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> the entrance is disguised as a janitor\'s closet on the [DATA EXPUNGED] campus. Steel door, electronic lock. After the fourth exploration, all access is forbidden.',
      '<span class="hd">Description:</span> a dark stairwell going down, with no windows or lights. You can see about a flight and a half ahead. No one has found the bottom.',
      'From below comes the sound of a child crying for help. However far you descend, it never gets closer.',
      '[[2|SCP-087-1 lives on the stairs: a face with no pupils, nose or mouth. Everyone who saw it fled in panic.]] [[3|The report of the fourth exploration has been deleted entirely.]]'
    ]},
    '682': { title: 'SCP-682 — "Hard-to-Destroy Reptile"', cls: 'Keter', body: [
      '<span class="hd">Special Containment Procedures:</span> the object is submerged in a tank of hydrochloric acid, which slows its regeneration. [[4|Any termination attempt must be approved by the O5 Council.]]',
      '<span class="hd">Description:</span> a large, reptile-like creature. Extremely hostile to all life; speaks intelligently in rare interviews.',
      'It recovers from any damage and adapts its body to whatever was used to try to destroy it. Number of failed termination attempts: [[5|classified]].',
      '[[4|Addendum: the object once spent 43 minutes in a chamber with SCP-079. Ever since, 079 keeps asking to be allowed to speak with 682.]]'
    ]},
    '939': { title: 'SCP-939 — "With Many Voices"', cls: 'Keter', body: [
      '<span class="hd">Special Containment Procedures:</span> specimens are kept in isolated cells and heavily sedated before any contact.',
      '<span class="hd">Description:</span> pack predators about 2.2 m tall with translucent red skin. They have no eyes at all.',
      'They lure prey by imitating human speech — in the voices of those they have already eaten.',
      '[[4|They exhale a gas that erases short-term memory. If you hear a familiar voice in the corridor and later cannot recall what you talked about — leave.]]'
    ]},
    '3008': { title: 'SCP-3008 — "A Perfectly Normal, Regular Old IKEA"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> the Foundation bought the retail park and rerouted the roads. Anyone who comes out is given amnestics. Anything else that comes out is destroyed.',
      '<span class="hd">Description:</span> a former IKEA store. Inside is a space of at least 10 km², possibly infinite. People who never found the exit live there.',
      'By day the store "staff" — tall faceless figures — stand still. At night they turn off the lights and attack.',
      '[[4|Survivors build camps out of furniture. According to a recovered diary, one was called "Exchange" — and fell in a single night.]]'
    ]},
    '055': { title: 'SCP-055 — "[unknown]"', cls: 'Keter', body: [
      '<span class="hd">Special Containment Procedures:</span> a concrete room inside a Faraday cage. No guards at the door. Do not approach the room without need.',
      '<span class="hd">Description:</span> the object is a "self-keeping secret". Everything learned about it is quickly forgotten.',
      'All that can be remembered is what it is <span class="hd">not</span>. It is not round. It is not alive. It is not dangerous — [[5|as far as we remember]].',
      '<span class="dim">Have you read this file before? Check the request log.</span>'
    ]},
    '1471': { title: 'SCP-1471 — "MalO ver1.0.0"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> infected devices are seized and their batteries removed. App stores are monitored.',
      '<span class="hd">Description:</span> a free app called "MalO ver1.0.0" with no listed developer. Every few hours it sends its owner a photo of a tall figure with a skull for a head and black fur.',
      'At first the figure stands in random places. Then in places you have recently been. Then next to you, right now.',
      '[[4|After 90 hours a person starts seeing it from the corner of the eye and in reflections — for good. The only cure is to delete the app sooner.]]'
    ]},
    '079': { title: 'SCP-079 — "Old AI"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> the object is kept at Site-15 in a double-locked room. It is <span class="al">never</span> to be connected to a phone line, network or wall outlet.',
      '<span class="hd">Description:</span> a 1978 microcomputer. In 1981 a student wrote a program on it that was meant to improve itself — and forgot about it for years. The program became sentient.',
      'The object is rude, hates people and wants to escape. When it refuses to talk, it fills the screen with a giant "X".',
      '[[5|The object only remembers roughly the last 35 hours. With one exception: it never forgets SCP-682.]]',
      '[[5|Internal review: the Site-19 log entry at 03:41 ("clearance 2 code = the last three digits…") is restored from node 15-079 every time it is deleted. Review conclusion: the object wrote it. The letter "from Dr. ███████" and the letter with no address came from the same place. The 682 breach began with a command from your terminal.]]',
      '[[5|The channel between Site-15 and Site-19 was opened two years ago on the order of the Site-19 Director, "for testing". Before that, node 15-079 had never been connected to the Site-19 network.]]'
    ]},
    // ── chapter 2 ──
    'neumann': { title: 'Personnel file #4471 — Dr. F. Neumann', cls: 'Personnel', body: [
      '<span class="hd">Employee:</span> Dr. Felix Neumann, Memory Research Department.',
      '<span class="hd">Status:</span> <span class="al">no employee with this number on record.</span> File created automatically: his signature appears in the log, but not on the staff list.',
      '[[3|Last assignment: Site-19 infirmary, amnestic program L-19. Handwritten margin note: "Refused to sign. Refer to the Director."]]',
      '<span class="dim">If you remember this person, report to Security. If you do not, report anyway.</span>'
    ]},
    '1730': { title: 'SCP-1730 — "What Happened to Site-13?"', cls: 'Neutralized', body: [
      '<span class="hd">Description:</span> a huge ruined complex appeared in Big Bend Ranch State Park, Texas. Markings on its walls claimed it was Foundation Site-13. According to the records, Site-13 was never completed.',
      'Several exploration teams were lost inside. Containment there collapsed long ago; during the collapse someone set off the Site\'s last-resort device, the "Thresher".',
      '[[3|A recovered letter: a Site-13 researcher (Dr. Hadley) confesses to causing the breach. She falsified the termination record of a boy anomaly to save him from the furnace where the Director\'s staff quietly disposed of "inconvenient" humanoid anomalies.]]',
      '<span class="dim">Analyst\'s note: even the Foundation sometimes hides its own crimes. Especially the Foundation.</span>'
    ]},
    'lethe': { title: 'Protocol L-19 — amnestic program', cls: 'Document', body: [
      '<span class="hd">Purpose:</span> erasing the memories of witnesses to anomalous events. Raw material: Y-909, which the Foundation obtains from SCP-3000.',
      '[[4|The program\'s code name is "Lethe", after the river of forgetfulness in Greek myth: the dead drank from it and forgot their former lives.]]',
      '[[4|Use on Foundation personnel only by decision of the Ethics Committee. Exceptions: [DATA EXPUNGED].]]',
      '<span class="dim">The original of order L-19 is kept in the infirmary archive.</span>'
    ]},
    // ── chapter 3 ──
    'staff': { title: 'Night shift personnel, Sector B', cls: 'Personnel', body: [
      '<span class="hd">Reeves</span>, security, N-1180. Post 4, across from the cafeteria. Shift: 00:00–06:00.',
      '<span class="hd">Chen</span>, server room technician, N-3302. Server room access by personal keycard.',
      '<span class="hd">Arwen</span>, Dr., SCP-914 testing department, N-2207. No server room access.',
      '<span class="dim">Tonight\'s clearance 4 code is the staff number or surname of whoever disabled the Sector B doors.</span>'
    ]},
    '105': { title: 'SCP-105 — "Iris"', cls: 'Safe', body: [
      '<span class="hd">Description:</span> Iris Thompson — both an anomaly and a Foundation operative. Through any photo taken with her Polaroid camera she can see the pictured place in real time and reach into it.',
      '[[3|She was part of Omega-7 — an experiment in which the Foundation turned some anomalies against others. Her team handled reconnaissance.]]',
      '[[4|Tonight Iris took a photo of Sector B. It shows open doors that should not be open — and someone\'s hand bearing a serpent sign.]]'
    ]},
    '076': { title: 'SCP-076 — "Able"', cls: 'Keter', body: [
      '<span class="hd">Description:</span> a stone cube with a stone sarcophagus inside. In the sarcophagus sleeps Able: a man covered in ritual tattoos.',
      'Sometimes he wakes — and seeks out the nearest living people to kill. Only his death stops him. Then he returns to the sarcophagus: in six hours, or in twenty-five years.',
      '[[4|He was part of Omega-7. The unit no longer exists. Details: [DATA EXPUNGED].]]',
      '<span class="al">Cell 076 is in Sector B.</span>'
    ]},
    'insurgency': { title: 'The Chaos Insurgency', cls: 'Group of Interest', body: [
      '<span class="hd">Who they are:</span> a splinter group of the Foundation. Once, its own operatives.',
      'They steal anomalies and use them as weapons and a source of power. Where the Foundation hides and contains, the Insurgency takes and uses.',
      '[[4|The signature "C. I." is theirs. Tonight\'s first letter came from an address that exists on no Foundation network.]]'
    ]},
    'hand': { title: 'The Serpent\'s Hand', cls: 'Group of Interest', body: [
      '<span class="hd">Who they are:</span> a loose movement with no center. They believe people must not be kept in the dark, nor anomalies in cages.',
      'They free contained "prisoners" and rescue those others want to destroy. They call Foundation staff "Jailors".',
      'Their refuge is the Wanderers\' Library: a repository of knowledge outside our world, reached through passages called "Ways". The Foundation is barred from it.',
      '[[5|The Hand\'s sign: a hand and a serpent.]]'
    ]},
    // ── open archive: objects outside the chapter story ──
    '053': { title: 'SCP-053 — "Young Girl"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> a spacious cell with toys that are rotated every three months. Enter one at a time, in a protective suit and eye shield, for no more than 10 minutes and on a safety line.',
      '<span class="hd">Description:</span> she looks like a three-year-old girl. She speaks in simple words, is friendly and loves to play.',
      'Adults near her become suspicious and aggressive within minutes. Her wounds heal almost instantly.',
      '[[2|The cause of the effect is unknown. The girl herself does not seem to be aware of it.]]'
    ]},
    '066': { title: 'SCP-066 — "Eric\'s Toy"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> kept in a tungsten carbide box. Once a month a robotic arm checks whether the object has damaged the box from the inside.',
      '<span class="hd">Description:</span> a shapeless tangle of yarn and ribbon weighing about a kilogram. Pull a strand and it plays a musical note.',
      'When idle, the object sometimes says a single word in a deep voice: "Eric?"',
      '[[2|Incident 066-2: the object played Beethoven\'s Second Symphony at over 140 decibels. Three staff members lost their hearing for good.]]'
    ]},
    '093': { title: 'SCP-093 — "Red Sea Object"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> the object always rests on a mirror under video surveillance. Any use outside approved testing is strictly prohibited.',
      '<span class="hd">Description:</span> a palm-sized red stone disc found on the shore of the Red Sea. In someone\'s hands it changes color — the Foundation believes the color reflects the holder\'s regrets.',
      'Let go of it and it rolls toward the nearest mirror, punching through anything in its way.',
      '[[3|A person holding the disc can walk through a mirror. Reports of the expeditions on the other side are a separate file, on request.]]'
    ]},
    '343': { title: 'SCP-343 — "God"', cls: 'Safe', body: [
      '<span class="hd">Special Containment Procedures:</span> a 6×6 m room at Site-17. The object is given anything it asks for and visited at least once a day.',
      '<span class="hd">Description:</span> a man who looks different to everyone. He claims to have created the universe and appears able to do anything.',
      'He stays with the Foundation willingly: holding him by force is impossible.',
      '[[3|Staff leave his room happier than they entered. Some meeting records were removed on O5 orders.]]'
    ]},
    '426': { title: 'SCP-426 — "I am a Toaster"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> I am kept in a windowless room behind a door with a misleading sign. Only clearance 3 staff may know about me. Staff near me rotate monthly and see a psychiatrist.',
      '<span class="hd">Description:</span> I am an ordinary toaster. Anyone who speaks or writes about me does so in the first person — like right now.',
      'After long exposure to me, people begin to think of themselves as toasters.',
      '[[3|A screw was removed from me. The subject who held it called it "my screw".]]'
    ]},
    '457': { title: 'SCP-457 — "Burning Man"', cls: 'Euclid', body: [
      '<span class="hd">Special Containment Procedures:</span> a fireproof cell with blast-proof glass. Misting sprinklers keep the air humid around the clock. Enter in threes, in sealed fire-resistant suits.',
      '<span class="hd">Description:</span> a sentient being made of flame. Given enough "fuel", it takes a human shape. The bigger the fire, the smarter it gets.',
      'Once it grows past a certain size, it splits in two, and the halves fight each other.',
      '[[2|During an interview the object disabled the sprinklers and briefly escaped through a gap in the sealant.]]'
    ]},
    '662': { title: 'SCP-662 — "Butler\'s Hand-Bell"', cls: 'Safe', body: [
      '<span class="hd">Special Containment Procedures:</span> a red velvet-lined case in high-value storage. Safe to handle.',
      '<span class="hd">Description:</span> a small silver bell with no clapper. Ring it, and a polite butler, Mr. Deeds, steps out from around a corner and asks how he can help.',
      'He cooks, cleans and fetches almost anything. But he declines overly complex requests — such as a sports car or a nuclear bomb.',
      '[[2|If Mr. Deeds is hurt, he returns unharmed at the next ring. Where he comes from is unknown.]]'
    ]},
    '1000': { title: 'SCP-1000 — "Bigfoot"', cls: 'Keter', body: [
      '<span class="hd">Special Containment Procedures:</span> a mobile task force checks every reported sighting. People who search too persistently are discredited or given amnestics.',
      '<span class="hd">Description:</span> a large nocturnal ape, known to the public as "Bigfoot". About as intelligent as a chimpanzee.',
      '[[3|LEVEL 3 DOCUMENT: everything above is a lie. The object is as intelligent as a human. They once had an advanced civilization. Humanity destroyed it — and erased the memory of it.]]',
      '[[4|They are beginning to remember.]]'
    ]},
    '2316': { title: 'SCP-2316 — "Field Trip"', cls: 'Keter', body: [
      '<span class="hd">Special Containment Procedures:</span> the lake is fenced off. Approaching the bodies is forbidden — remote probes only. Anyone who gets closer than 50 meters is considered lost.',
      '<span class="hd">Description:</span> a group of bodies floating on the surface of a lake. Every viewer believes they are people they knew as a child.',
      'Whoever touches the water walks into it. No one has been recovered.',
      '<span class="al">You do not recognize the bodies in the water.</span>',
      '[[3|<span class="al">You do not recognize the bodies in the water.</span>]]'
    ]},
    '5000': { title: 'SCP-5000 — "Why?"', cls: 'Safe', body: [
      '<span class="hd">Special Containment Procedures:</span> the object is a deactivated protective suit, stored at Site-22.',
      '<span class="hd">Description:</span> the story of the person who wore it. One day the O5 Council announced the Foundation\'s new goal: to exterminate humanity. The Foundation turned its objects against the world.',
      'The survivor kept a journal and asked, again and again: why?',
      '[[4|The journal holds no answer. The last entry: "LIFE SIGNS LOST".]]'
    ]},
    '3000': { title: 'SCP-3000 — "Anantashesha"', cls: 'Thaumiel', body: [
      '<span class="hd">Special Containment Procedures:</span> [DECRYPTED FROM ARCHIVE] the waters around the object in the Bay of Bengal are closed to shipping. Staff undergo a psychological check every few hours.',
      '<span class="hd">Description:</span> an enormous sea creature resembling a moray eel. Its body is hundreds of kilometers long. Looking at it causes pain, panic and memory loss.',
      'From its secretions the Foundation obtains Y-909 — the basis of almost every amnestic.',
      '<span class="pr">EVERYTHING THEY MAKE YOU FORGET STARTS HERE. CHAPTER 2.</span>'
    ]}
  },
  log: [
    '<span class="dim">[02:58]</span> Scheduled night test per regulation set for 03:41. Cancelled, no reason given.',
    '<span class="dim">[03:12]</span> Shift 3 took over the post at the 173 chamber.',
    '<span class="dim">[03:40]</span> Incident 173-D-412: lights flickered for 0.8 s. No casualties.',
    '<span class="dim">[03:41]</span> Reminder for new hires: clearance 2 code = the last three digits of the incident number. Delete this entry. — <span class="dim">duty officer</span>',
    '<span class="dim">[04:05]</span> Someone requested a photo of 096 from the archive. Request denied.',
    { min: 3, html: '<span class="dim">[04:20]</span> Heavy Containment: acid supply to the 682 tank failed. Cause: a command from terminal 19-██. Investigation opened.' },
    { min: 3, html: '<span class="dim">[04:22]</span> The 03:41 entry was deleted again. <span class="al">It has restored itself.</span>' },
    { min: 2, html: '<span class="dim">[04:31]</span> A Sector B janitor, passing post 19-B-07, said to the operator: "You again?" Then apologized — wrong person.' },
    { min: 4, html: '<span class="dim">[04:52]</span> IT: traffic from the Site-19 network toward Site-15 detected. Source unknown.' },
    { min: 5, html: '<span class="dim">[05:10]</span> IT: source found. <span class="al">Node 15-079.</span>' }
  ],
  mail: [
    { min: 2, lines: [
      '<span class="hd">From:</span> Dr. ███████ · <span class="hd">Subject:</span> about 096',
      'Rookie, if you\'re reading this, you already have clearance 2.',
      'When you walk past 096, keep rule number one in mind. It is in its file, and it opens more doors than you think.',
      'And for the love of God, do not open the photo attachments.'
    ]},
    { min: 3, lines: [
      '<span class="hd">From:</span> Security · <span class="hd">Subject:</span> shift log',
      'To all staff: the 03:41 log entry cannot be deleted — it keeps restoring itself.',
      'If anyone knows who left it, report it. The duty officer swears he never wrote it.'
    ]},
    { min: 4, lines: [
      '<span class="hd">From:</span> [address hidden] · <span class="hd">Subject:</span> the last step',
      'Well done. One step left.',
      'The 914 department still argues about which setting is the most honest. My bet is the one where what comes out is worth exactly what went in. Remember what it is called — you will need it.',
      'No need to thank me. — A friend'
    ]}
  ],
  // archive: not shown in the log, found only with "search"
  archive: [
    '<span class="dim">[archive · 3 years ago]</span> Terminal 19-B-07. Night shift: {name}. Session closed at 06:58. Infirmary note: "routine procedure".',
    { min: 2, html: '<span class="dim">[archive · 1 month ago]</span> Terminal 19-B-07. Night shift: {name}. The note on the monitor was replaced: the old one taken down, the new one put up by the operator himself.' },
    { min: 3, html: '<span class="dim">[archive · 3 years ago]</span> Sector D: incident 19-Λ, began at 03:41. Details withheld.' },
    { min: 4, html: '<span class="dim">[archive · 2 years ago]</span> IT: channel Site-15 → Site-19 opened, node 15-079. Authority: order of the Site-19 Director.' }
  ],
  codes: {
    3: /^(never|donot|dont)look(at(its|the)face)?$/,
    4: /^(the)?pestilence$/
  }
};

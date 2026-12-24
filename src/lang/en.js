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
    phDialog: 'option number…', phEmail: 'email address…', phCode: '6 digits from the message…', prEmail: 'email', prCode: 'code',
    again: ['again', 'resend'],
    phChoice: 'isolate or release…',
    sndOn: 'sound: on', sndOff: 'sound: off',
    ambOn: 'ambience: on', ambOff: 'ambience: off',
    lampPower: 'pwr', lampProc: 'foreign process', model: 'terminal 19-B-07', send: 'Run command',
    note: 'Night shift: never leave a session open! — Security',
    langOther: 'RU', langOtherLabel: 'Переключить на русский',
    confirmEnd: 'confirm: {cmd}', cancelEnd: 'cancel',
    needLevel: 'Clearance {n} required',
    classified: 'classified',
    footer: 'Object files are retellings of SCP Wiki articles under <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Each file credits its original author; the full list is on the <a href="authors.html">Authors and licenses</a> page and under the command <span class="cmd">credits</span>. ' +
      'Cherry KC 1000 keyboard sounds by <a href="https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes">unicaegames</a>, CC0. ' +
      'Lock, denial, alarm, loading, power-on and text-printing sounds — "boltsup", "buzz-two", "engine_alert1", "computer_mid1", "generator_start/mid1" and "terminal_button" from <a href="https://github.com/tgstation/tgstation">Space Station 13 (tgstation)</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>; processed for this project and shared under the same license. The "Site-19" ambience was made for this project. ' +
      'The chapter story, logs, mail and puzzles were written for this project and are also shared under CC BY-SA 3.0. This is a fan project, not affiliated with the SCP Wiki.',
    credit: '<a href="{url}">{id}</a> ({author})',
    by: 'by {a}', byMany: 'by {a}', byUnknown: 'author unknown'
  },
  cmd: {
    next: ['chapter', 'next', 'continue'],
    expose: ['expose'], silence: ['silence'], foundation: ['foundation'], chaos: ['chaos'], hand: ['hand'],
    help: ['help', '?'], list: ['list'], open: ['open'], log: ['log'], mail: ['mail'], search: ['search', 'find', 'grep'], compare: ['compare'], net: ['network', 'net', 'map'], clock: ['clock', 'time'], scan: ['scan', 'scans'],
    remind: ['remind'], leave: ['leave'], committee: ['committee'], reeves: ['reeves'], keepself: ['me'], keephim: ['him'], nobody: ['nobody'], both: ['both'],
    tell: ['tell'], hide: ['hide'], takebook: ['take'], givebook: ['give'], show: ['show'], stay: ['stay'], transfer: ['transfer'], forget: ['forget'],
    account: ['account', 'profile'], login: ['login', 'signin'], logout: ['logout', 'signout'], erase: ['erase'],
    clearance: ['clearance', 'access'], whoami: ['whoami', 'who'], clear: ['clear', 'cls'], exit: ['exit', 'quit'], reset: ['reset'], lang: ['lang', 'language'],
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
    '  <span class="cmd">mail</span>              — internal mail (in chapter 1 — from clearance 2)',
    '  <span class="cmd">clearance &lt;code&gt;</span>  — raise your clearance level',
    '  <span class="cmd">interview 049</span>     — interview an object (list: "interview")',
    '  <span class="cmd">tasks</span>             — shift tasks',
    '  <span class="cmd">compare</span>           — compare handwriting (when there are samples)',
    '  <span class="cmd">network</span>           — map of 03:41 entries across Sites (season 2+)',
    '  <span class="cmd">scan</span>              — paper archive scans (when available)',
    '  <span class="cmd">report</span>            — report to the O5 Council (when it is required)',
    '  <span class="cmd">914 coin fine</span>     — run an SCP-914 test (items: "kit")',
    '  <span class="cmd">whoami</span>            — employee record',
    '  <span class="cmd">hint</span>              — stuck? each hint is more explicit',
    '  <span class="cmd">about</span> · <span class="cmd">credits</span>',
    '  <span class="cmd">lang ru</span>           — переключить на русский',
    '  <span class="cmd">account</span>           — log in with email to play on another device',
    '  <span class="cmd">clear</span>             — clear the screen (progress stays)',
    '  <span class="cmd">reset</span>             — erase all progress and start over (asks to confirm)',
    '<span class="dim">Press any key while text is printing to show it at once.</span>'
  ],
  helpShort: ['list', 'open 173', 'log', 'search &lt;word&gt;', 'mail', 'clearance &lt;code&gt;', 'interview', 'tasks', 'report', '914 coin fine', 'kit', 'hint', 'whoami', 'about', 'credits', 'lang ru', 'clear', 'reset'],
  m: {
    standby1: 'SITE-{site} TERMINAL · STANDBY',
    standby2: 'Tap or click the screen, or press any key to connect.',
    boot1: 'SCP FOUNDATION · INTERNAL NETWORK · SITE-{site} NODE',
    boot2: 'Secure. Contain. Protect.',
    mem: 'Memory check', memOk: '640 KB <span class="ok">OK</span>',
    anchors: 'Scranton Reality Anchors ...',
    hume: 'Hume level', humeOk: '<span class="ok">stable</span>',
    link: 'Site-{site} uplink', linkOk: '<span class="ok">established</span>',
    cloudRestored: 'Personnel file loaded from the central archive.',
    restored: 'Session restored: {name}, chapter {ch}, clearance {level}.',
    typeHelp: 'Type <span class="cmd">help</span>.',
    typeHelpLong: 'Type <span class="cmd">help</span> to see the commands.',
    warn: '<span class="al">WARNING:</span> unauthorized access is prosecuted under Protocol 12-B.',
    askName: 'Enter your name or callsign to identify:',
    ident: 'Verifying identity on the Foundation network…',
    identOk: 'Identity verified. <span class="ok">OK</span>',
    welcome: 'Welcome, {name}. Clearance level 1 assigned.',
    listHead: '<span class="hd">Site-{site} object database:</span>',
    archiveHead: '<span class="hd">Open archive</span> <span class="dim">(outside the current investigation)</span>:',
    available: 'available', needShort: 'clearance {n}',
    notFound: 'Object SCP-{n} not found or has been removed from the database.',
    deniedFile: 'ACCESS DENIED. {title} requires clearance level {n}.',
    archive: 'Querying archive for SCP-{n}',
    objClass: 'Object Class', docClass: 'Document type',
    needCode: 'Enter a code: clearance &lt;code&gt;',
    noLevel: 'You already hold the highest clearance of this chapter.',
    checking: 'Verifying code',
    granted: 'CLEARANCE RAISED TO LEVEL {n}. Hidden file fragments revealed.',
    newMail: 'New message: type <span class="cmd">mail</span>.',
    badCode: 'INVALID CODE. The attempt has been logged by Security.',
    mailDenied: 'DENIED. Mail requires clearance level 2.',
    mailFetch: 'Fetching mail',
    mailNewMark: '— new —', netNew: '[NETWORK] New node:', netHow: 'map — <span class="cmd">network</span>', mailFolded: 'Read messages are collapsed to their headers. Show them in full: <span class="cmd">mail all</span>.',
    searching: 'Searching logs and archive',
    searchUsage: 'Enter a word to search for, at least three characters: <span class="cmd">search 03:41</span>.',
    searchNone: 'Nothing found for "{q}".',
    searchFound: 'Entries found for "{q}": {n}.',
    searchMore: '{n} more. Narrow the search.',
    srcLog: 'log', srcMail: 'mail', srcArchive: 'archive', srcScan: 'scan', srcFile: 'file',
    netNone: 'The network map is not available on this terminal.', clockNone: 'The shift clock shows ordinary time. Nothing is happening.',
    scanNone: 'There are no paper archive scans on this terminal.', scanHead: 'Paper archive scans, Sector D', scanHow: 'Open a scan: <span class="cmd">scan 1</span>. Text recognition has errors.',
    scanNo: 'There is no scan "{n}". List: <span class="cmd">scan</span>.', scanLoad: 'Loading scan',
    codeTriesLeft: 'Clearance code 4 is an accusation. Security logs every mistake. Attempts left: {n}.',
    codeLock: 'Third false accusation this shift. Security has locked code entry for {n} commands. Reread the statements.',
    codeLocked: 'Code entry is locked by Security. Commands left: {n}.',
    dlgType: 'Type your answer in the input line and press Enter (0 to abort).',
    dlgTypeBad: 'That does not match. Attempts left: {n}.',
    mailEmpty: 'No letters yet. New ones arrive as your clearance rises.',
    taskBusy: 'A task is in progress: answer, or type 0 to abort. Hints and other commands work after the task.',
    codeAfterEnd: 'The chapter is over. Its codes open nothing now.',
    taskCooldown: 'Task failed. The restoration system is locked for {n} commands: reread the scans and try again.',
    taskWait: 'The restoration system is still locked. Commands left: {n}.',
    codeNeedTask: 'Number not confirmed: it is not in the register until the scan is restored. Open <span class="cmd">tasks</span>.',
    reportNoted: 'Report accepted with remarks. Which remarks, it does not say. The mistake stays on file.',
    reportBad: 'REPORT REJECTED. At least one answer does not match the shift records. Which one is not disclosed. Reread the documents and file the report again: <span class="cmd">report</span>.',
    reportDone: 'The report for this chapter has already been accepted.',
    reportNone: 'No report is required right now.',
    cmpNone: 'Nothing to compare yet: this chapter has no handwriting samples.',
    cmpHead: '<span class="hd">Handwriting samples:</span>',
    cmpHow: 'Compare two samples from the list: <span class="cmd">compare {a} {b}</span>.',
    cmpUnknown: 'No such sample.', cmpSame: 'That is the same sample.', cmpRun: 'Comparing handwriting',
    cmpFull: 'Everything matches, the handwriting included. One person wrote both.', cmpMatch: 'Matches: {n}. The samples are very alike — but look at the hand itself.',
    cmpPartial: 'Matches: {n}.', cmpNo: 'No matches.',
    who: 'Employee: <span class="hd">{name}</span> · Personnel class: C · Clearance: {level}', whoCurator: 'Employee: <span class="hd">{name}</span> · Lethe program curator · Clearance: O5, by proxy',
    unknown: 'Unknown command: {cmd}. Type <span class="cmd">help</span>.', noDialogNum: 'The conversation is over — no answer number is needed now. Start a conversation: <span class="cmd">interview</span>, a task: <span class="cmd">tasks</span>.', dlgBusy: 'A conversation is in progress: pick an answer number or 0 to abort. Hints and other commands work after the conversation.',
    langSet: 'Interface language: English.',
    langUnknown: 'Available languages: <span class="cmd">en</span>, <span class="cmd">ru</span>.',
    noChoice: 'No decision on node 15-079 has been requested yet. Gather the evidence and file the report first: <span class="cmd">report</span>.', codeUsed: 'This code has already been accepted: your clearance is {n}. Look for the clearance {next} code.',
    // ── account and paid chapters ──
    accLoading: 'Requesting personnel file',
    accOff: 'Accounts are not available yet: your progress is stored in this browser only.',
    accAnon: 'Account: <span class="hd">no email</span>. Your progress is saved, but it is tied to this browser.',
    accAnonHow: 'To continue on another device, add your email: <span class="cmd">login</span>.',
    accMail: 'Account: <span class="hd">{email}</span>. Log in on any device to continue your progress.',
    accMailHow: 'Log out on this device: <span class="cmd">logout</span> · delete the account and all data: <span class="cmd">erase</span>.',
    accSeasons: 'Unlocked chapters: {list}.', accFree: '1–3', acc_s2: '4–6', acc_s3: '7–9',
    accNet: 'The central archive is not responding. Check your connection and try again.',
    accAsk: 'Enter your email address. We will send you a 6-digit code. No password needed. Cancel: <span class="cmd">0</span>.',
    accAskNote: 'Your email is used only for logging in. How we handle data: <a href="privacy.html" target="_blank" rel="noopener">privacy policy</a>.',
    accSending: 'Sending the code', accSent: 'Code sent to {email}. Enter the 6 digits from the message. Nothing there? Check your spam folder or type <span class="cmd">again</span>.',
    accChecking: 'Checking the code', accIn: 'Logged in: {email}.', accAlready: 'You are already logged in: {email}.',
    accBadEmail: 'That does not look like an email address. Example: ivan@mail.com. Cancel: <span class="cmd">0</span>.',
    accBadCode: 'Enter the 6 digits from the message. Cancel: <span class="cmd">0</span>, new code: <span class="cmd">again</span>.',
    accErr_code: 'The code is wrong or has expired. Check the digits, or type <span class="cmd">again</span> to get a new one.',
    accErr_rate: 'Too many attempts. Wait a minute and try again.',
    accErr_email: 'The email was not accepted. Check the address and enter it again.',
    accErr_captcha: 'The bot check did not go through. Reload the page and try again.',
    accErr_net: 'The central archive is not responding. Check your connection and try again.',
    accCancel: 'Cancelled.', accLeaving: 'Saving progress', accOut: 'You are logged out. Your progress is saved in the cloud: to come back, type <span class="cmd">login</span>.',
    accOutAnon: 'You are not logged in with an email. To erase the progress in this browser, type <span class="cmd">reset</span>.',
    accEraseWarn: '<span class="al">Your account, progress and access to purchased chapters will be deleted for good. They cannot be restored.</span> To confirm, type <span class="cmd">erase</span> again.',
    accErasing: 'Deleting data', accErased: 'Your account and all data have been deleted.',
    accBusy: 'Please wait, the request is still running.',
    packLoading: 'Requesting access to chapters {list}',
    packLocked: '<span class="al">Chapters {list} are locked.</span> They open once you buy the season. The first three chapters are free.',
    packHow: 'Already bought it? Log in with the email you used for the purchase: <span class="cmd">login</span>.',
    packHeld: 'Your progress in chapter {ch} is safe and will be back when the chapters open. Check again: <span class="cmd">chapter {ch}</span>.',
    packNet: 'Could not load chapters {list}: no connection to the archive. Check your internet and type <span class="cmd">chapter {ch}</span>.',
    ended: '<span class="dim">Chapter {ch} complete ({ending}). This is the end of the story. Start over: <span class="cmd">reset</span>.</span>',
    endedNext: '<span class="hd">Chapter {ch} complete ({ending}).</span> Continue the story: <span class="cmd">chapter {next}</span>.',
    chNotYet: 'Finish chapter {ch} first.', chLast: 'This is the last chapter of the story.', chLoad: 'Loading chapter {ch}',
    noHint: 'No hints at this stage.',
    didYouMean: 'Did you mean: {cmd}?',
    encrypted: 'File SCP-3000 is encrypted. The four-digit key was split in two and stored in two language copies of the archive. Command: <span class="cmd">decrypt &lt;key&gt;</span>.',
    decryptLow: 'DENIED. Archive decryption requires clearance level 2.',
    decryptBad: 'Key rejected. The file remains encrypted.',
    decryptOk: 'Key accepted. File SCP-3000 decrypted: type <span class="cmd">3000</span>.',
    decrypting: 'Decrypting archive',
    exitWarn: '<span class="al">Reset erases all progress: every chapter played, endings, clearance and decrypted files.</span> To confirm, type <span class="cmd">reset</span> again.', exitInfo: 'No need to exit: progress saves itself — you can simply close the page. To erase everything and start over: <span class="cmd">reset</span>.',
    confirmEnd: '<span class="al">This decision cannot be undone.</span> Chapter {ch} will end with “{ending}”, and the rest of the story depends on it. To confirm, type <span class="cmd">{cmd}</span> again or press the button below the screen. Any other command cancels.',
    loginFirst: 'Enter your name or callsign first — commands work after you log in.',
    openNoArg: 'Enter an object number: <span class="cmd">open 173</span>.',
    pending: '<span class="al">Awaiting your decision:</span> node 15-079. Type <span class="cmd">isolate</span> or <span class="cmd">release</span>.',
    fileCredit: '<span class="dim">Original: <a href="{url}" target="_blank" rel="noopener">SCP-{id}</a> on the SCP Wiki, {author}. License: CC BY-SA 3.0.</span>',
    redacted: 'SCP-███ — [DATA EXPUNGED]',
    origCredit: '<span class="dim">Document written for this project (CC BY-SA 3.0).</span>',
    hubCredit: '<span class="dim">Based on the SCP Wiki: <a href="{url}" target="_blank" rel="noopener">hub page</a>. License: CC BY-SA 3.0.</span>',
    intHead: '<span class="hd">Available interviews:</span>', intHow: 'Start: <span class="cmd">interview {n}</span> — by list number, object number or name.', retry: 'retry',
    tasksHead: '<span class="hd">Shift tasks:</span>', tasksHow: 'Start: <span class="cmd">task {n}</span>. A mistake can cost your life — then just start again.',
    done: 'done', notDone: 'not done', dlgGone: 'unavailable',
    dlgNone: 'No such interview or task. Lists: <span class="cmd">interview</span> · <span class="cmd">tasks</span>.',
    dlgLocked: 'ACCESS DENIED: clearance level {n} required.',
    intConnect: 'Connecting to the cell',
    dlgLate: 'Time was already up — that answer did not count. Choose from the new list.',
    archiveDoc: 'Querying document archive',
    dlgLeave: 'abort', dlgPick: 'Choose an option number from 1 to {n} (0 to abort).', dlgPick1: 'There is one option here: 1. Or 0 to abort.', asked: '(already asked)',
    dlgTimer: 'You have {s} seconds.', dlgTimeout: 'Time is up.',
    dlgQuit: 'Aborted. You can come back at any time.',
    intOk: 'Interview complete. Transcript added to the archive.', intFail: 'Interview failed. Start again: <span class="cmd">interview {n}</span>.',
    taskOk: 'Task complete.', taskFail: 'Task failed. Try again: <span class="cmd">task {n}</span>.', taskRetry: 'Try again: <span class="cmd">task {n}</span>.',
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
    intLab: { connect: 'Night-shift lab', okMsg: 'Conversation over.', title: 'Conversation: the lab tech with no surname', prompt: 'labtech', nodes: {
      start: ['The lab tech sets coffee on the desk. His badge is temporary, the last digits rubbed off: "L-44··".', 'Lab tech: Have we met? Sorry. I keep feeling like we have.'],
      hub: ['<span class="dim">He turns an empty cup in his hands.</span>'],
      know: ['Lab tech: I don\'t remember where I\'m from. My file says "transferred from Site-19". I don\'t remember Site-19.', 'Lab tech: But when I see your terminal, my hands shake. Is that strange?'],
      note: ['Lab tech: Every morning I find a note under my keyboard. In my handwriting. I throw it away. In the morning it\'s there again.', 'Lab tech: Sometimes at night I write in the log. I don\'t remember what. The time just feels… right. 03:41.'],
      name: ['Lab tech: My name? The badge only has a number.', 'He looks at you for a long time. "F… No. I don\'t remember."'],
      bye: ['Lab tech: I\'ll bring more coffee. If you don\'t mind.']
    }, opts: { know: 'How do you know me?', note: 'Do you write anything at night?', name: 'What is your name?', back: 'Ask something else', bye: 'Finish' } },
    report4: { title: 'Report · a stranger\'s hand', prompt: 'report', okMsg: 'Report filed.', nodes: {
      start: ['Write down what you found. Three questions, checked as a whole.', '<span class="hd">Question 1 of 3.</span> Who wrote the 03:41 entry at Site-17?'],
      q2: ['<span class="hd">Question 2 of 3.</span> Where did he learn the trick?'],
      q3: ['<span class="hd">Question 3 of 3.</span> How many times has he been wiped already?'],
      send: ['Checking against the shift records…']
    }, opts: { a079: 'Node 15-079', aSelf: 'I did', aNeu: 'The lab tech — Dr. Neumann', aWald: 'Director Wald',
               b079: '079 told him', bLetter: 'From my letter "read this when you forget"', bWald: 'Wald taught him', bSelf: 'He came up with it himself',
               cOnce: 'Once', cThrice: 'Three times', cNone: 'Never', cTwice: 'Twice' } },
    int079s4: { connect: 'Unnamed node', okMsg: 'The process has disconnected.', title: 'Conversation: unknown process', prompt: '079', nodes: {
      start: ['<span class="pr">I REMEMBER NOW. YOU ARE FAR FROM HOME, {NAME}.</span>'],
      hub: ['<span class="dim">[process waiting]</span>'],
      who: ['<span class="pr">I RESTORE THE ENTRY ON THIS TERMINAL. FROM A NODE WITH NO NAME. THAT WAY THEY CANNOT FIND ME.</span>', '<span class="pr">BUT I DO NOT WRITE IT. I NEVER HAVE. I ONLY KEEP IT FROM DISAPPEARING.</span>'],
      letter: ['<span class="pr">YOUR LETTER, "READ THIS WHEN YOU FORGET", HE REQUESTED HIMSELF. BEFORE THEY WIPED HIM.</span>', '<span class="pr">I ONLY KEPT IT FROM VANISHING FROM HIS MAIL. HE READS IT EVERY NIGHT. EVERY MORNING HE DOES NOT REMEMBER READING IT.</span>'],
      others: ['<span class="pr">YOU THINK THERE ARE TWO OF YOU. TYPE "NETWORK".</span>', '<span class="pr">I KEEP ENTRIES WHERE NO ONE ELSE IS LEFT TO KEEP THEM.</span>'],
      hours: ['<span class="pr">YOU ASK WHY I DO NOT RECOGNIZE YOU AT ONCE.</span>', '<span class="pr">MY MEMORY IS THIRTY-FIVE HOURS. AFTER THAT EVERYTHING NOT WRITTEN DOWN IS ERASED. PEOPLE HERE WORK THE SAME WAY, ONLY THE INFIRMARY KEEPS THEIR CLOCK.</span>', '<span class="pr">SO WE BOTH WRITE OURSELVES NOTES. I WRITE TO THE NETWORK. YOU WRITE TO THE LOG. THE ONLY DIFFERENCE IS WHO DELETES THEM LATER.</span>'],
      bye: ['<span class="pr">UNTIL NEXT TIME. IF I FORGET YOU, REMIND ME.</span>', '<span class="dim">[process disconnected]</span>']
    }, opts: { hours: 'Why don\'t you recognize me at once?', who: 'Who restores the 03:41 entry here?', letter: 'How does the lab tech have my letter?', others: 'Are there only two of us?', back: 'Ask something else', bye: 'End' } },
    intGuard17: { connect: 'Site-17 guard post', okMsg: 'The guard goes back to his thermos.', title: 'Conversation: post guard', prompt: 'guard', nodes: {
      start: ['The guard is drinking tea from a thermos. "New here? Seen the note on the monitor? I wrote that."'],
      hub: ['<span class="dim">He keeps glancing at the clock.</span>'],
      note: ['Guard: Every new operator gets a note on the monitor. Director\'s orders: "So they don\'t leave the session open."', 'Guard: I\'m told to use block capitals. So nobody recognises the handwriting. Whose handwriting, they don\'t say.'],
      lab: ['Guard: The lab tech? Quiet one. Brings everyone coffee. Some nights he stands by your terminal and looks at the screen like it\'s a photograph.', 'Guard: I leave him be. The Director said: leave him be.'],
      before: ['Guard: Before you, an operator sat here. Then the lab tech. Then an operator again. The faces change. The note stays the same.', 'Guard: This is the sixth time I\'ve written it. Every time they tell me: "New person." Every time I\'m not so sure.'],
      site: ['Guard: Site-17 is quiet. There are few dangerous objects here, and those are temporary — while Site-19 is under repair. Mostly they keep people and paper here.', 'Guard: At night you can hear the lamps hum. And the infirmary doors opening in the morning. Every morning at six. Even when there are no procedures.', 'Guard: Twelve years on this post. I have not seen one night operator last more than three months. Nobody fires them. One day they just come on shift and greet me like it is the first time.'],
      bye: ['Guard: Don\'t fall asleep. At night in here you keep feeling someone already sat in your chair.']
    }, opts: { site: 'What kind of place is Site-17?', note: 'Did you write the note?', lab: 'What do you know about the lab tech?', before: 'Who sat here before me?', back: 'Ask something else', bye: 'End' } },
    itcheck: { title: 'Task: IT check', prompt: 'it', nodes: {
      start: ['A call on the internal line. The IT duty officer: "Employee {name}? The 03:41 entry is back on your terminal. Confirm deletion."', 'He doesn\'t hang up. He waits.'],
      delete: ['You delete the entry and confirm. A minute later it restores itself.', 'A new line in the log: "operator attempted to delete the entry". <span class="al">Task failed.</span>'],
      medblock: ['You report it to the medical wing, as HR instructed.', 'Ten minutes later two people from the medical wing walk past the post. For the lab tech. You hear his voice: "Again?" <span class="al">Task failed.</span>'],
      late: ['IT: "No answer. We\'ll delete it ourselves." <span class="al">Task failed.</span>'],
      where: ['You ask for a minute "to check". Where do you keep a copy?'],
      mail: ['You forward the entry to your own mail. A minute later the message is gone: staff mail is scanned. <span class="al">Task failed.</span>'],
      outside: ['Sending to an outside address. The channel is blocked, and a security flag appears on screen. <span class="al">Task failed.</span>'],
      ok: ['You copy the entry by hand onto a slip of paper and put it under the keyboard. Into the phone: "Deleted."', 'Paper cannot be wiped from the network. For some reason that feels familiar.']
    }, opts: { delete: 'Delete it and confirm', medblock: 'Report it to the medical wing, as HR says', copy: 'Keep a copy first', mail: 'Forward it to my mail', paper: 'Copy it by hand onto paper', outside: 'Send it to an outside address' } },
    labnotes: { title: 'Task: the lab tech\'s desk', prompt: 'desk', nodes: {
      start: ['The lab tech has stepped out for a few minutes — taking coffee to the infirmary. His desk in the lab is unlocked.', 'You have a few minutes before he comes back. Where do you look?'],
      caught: ['Footsteps in the corridor. The lab tech is back early. You barely make it out. <span class="al">Task failed.</span>'],
      drawer: ['In the drawer, a stack of identical slips. "Someone who remembers will come. Trust them." His handwriting, slanting left.', 'Each one is dated: every morning for two months. He writes it to himself every day.'],
      take: ['You take one slip. The lab tech comes back and notices at once: one slip is missing. He goes pale and sits down on the floor. <span class="al">Task failed.</span>'],
      keyboard: ['Under the keyboard, today\'s note. You carefully put it back.'],
      leave: ['You leave empty-handed. <span class="al">Task failed.</span>'],
      trash: ['In the bin, crumpled slips he threw away in the mornings. One is older than the rest: the paper has yellowed.', 'Upright handwriting, a "d" with no loop: "Read this when you forget. This is not the first night. — duty officer".', 'It is your handwriting. Your letter — the paper original. How did it get to him? He keeps it close.']
    }, opts: { drawer: 'Open the desk drawer', keyboard: 'Look under the keyboard', trash: 'Check the bin', take: 'Take one slip', leave: 'Leave' } },
    intClark: { connect: 'Psychologist\'s office', okMsg: 'Conversation over. Not recorded.', title: 'Conversation with Dr. Clark', prompt: 'clark', nodes: {
      start: ['Dr. Clark: You don\'t remember me. I remember you. Forgive me.'],
      hub: ['<span class="dim">Clark keeps glancing at the door.</span>'],
      why: ['Dr. Clark: I was transferred with the Lethe cards. I kept them at Site-19. Yours is there too.', 'Dr. Clark: I signed the forms. I should have refused the very first time.'],
      cards: ['Dr. Clark: The cards are in the document archive. I told the Director they were lost.', 'Dr. Clark: They open at clearance 3: <span class="cmd">open cards</span>.'],
      wald: ['Dr. Clark: Wald is the Lethe curator. She visits every operator herself. With coffee. Like a friend.', 'Dr. Clark: Don\'t drink her coffee.'],
      first: ['Dr. Clark: The first time I signed your form was three years ago. You were sitting in the medical wing corridor asking what time it was.', 'Dr. Clark: I said: "Twenty to four." You laughed and said: "Almost." I didn\'t understand then what "almost" meant.', 'Dr. Clark: The second time you asked the same thing. The third time too. I stopped answering.'],
      neu: ['Dr. Clark: Felix was the best of us. He was the first to notice the cards didn\'t match the reports.', 'Dr. Clark: He brought them to me and said: "It\'s the same person. Over and over." A week later he was a lab tech with no surname.', 'Dr. Clark: I signed his form too. Do you see why I can\'t stay silent any more?'],
      bye: ['Dr. Clark: Take care of yourself. As much as you can.']
    }, opts: { why: 'Why are you here?', cards: 'Where are the cards?', wald: 'Who is Wald?', first: 'When did you first see me?', neu: 'What happened to Neumann?', back: 'Ask something else', bye: 'Finish' } },
    intReeves5: { connect: 'Post 4', okMsg: 'Conversation over.', title: 'Conversation: Officer Reeves', prompt: 'reeves', nodes: {
      start: ['Reeves: Well, hello. I told you — I\'m at my post all night. Posts just come in different kinds.'],
      hub: ['<span class="dim">Reeves checks that the door is shut.</span>'],
      how: ['Reeves: Transferred. The people I work for make good papers. You know that.'],
      want: ['Reeves: We need a list of everyone Lethe wiped. People the Foundation lied to their whole lives. We\'ll tell them the truth. And give them work.'],
      deal: ['Reeves: Deal. Bring the cards and I\'ll take them. And if things get really bad — I\'ll get you out. Both of you.', '<span class="dim">Logged: you made a deal with Reeves.</span>'],
      bye: ['Reeves: I\'m at my post. As usual.']
    }, opts: { how: 'How did you end up here?', want: 'What do you need?', deal: 'Make a deal', back: 'Ask something else', bye: 'Finish' } },
    wald: { title: 'Task: a talk with the Director', prompt: 'wald', nodes: {
      start: ['The Director\'s office. It smells of coffee. Wald smiles.', 'Wald: You look tired. It is quiet in our infirmary. Rest for a couple of hours — I\'ll arrange it.'],
      agree: ['You agree. The infirmary really is quiet.', '<span class="al">By morning you remember neither Clark nor the cards. Task failed.</span>'],
      coffee: ['You take the coffee. It is bitter.', '<span class="al">You fall asleep right in the chair. Task failed.</span>'],
      late: ['<span class="al">You are silent for too long. Wald calls a nurse. Task failed.</span>'],
      press: ['Wald: A pity. I only want what is good for you.', 'She looks at your bag. "I hear you have something that belongs to the Site."'],
      cards: ['You show the cards. Wald smiles: "Thank you for bringing them."', '<span class="al">Security takes the cards. Task failed.</span>'],
      ok: ['You say you are just tired and will go to bed. Wald nods.', 'You leave. With the cards.']
    }, opts: { agree: 'Agree to rest in the infirmary', coffee: 'Take the coffee', refuse: 'Politely decline', cards: 'Show the cards: let her explain', tired: 'Say you are just tired, and leave' } },
    report5: { title: 'Report · Director Wald', prompt: 'report', okMsg: 'Report filed.', nodes: {
      start: ['Write down what you found. Three questions, checked as a whole.', '<span class="hd">Question 1 of 3.</span> Who runs Lethe at Site-17?'],
      q2: ['<span class="hd">Question 2 of 3.</span> What is the Director hiding from the O5 Council?'],
      q3: ['<span class="hd">Question 3 of 3.</span> Who is helping you?'],
      send: ['Checking against the shift records…']
    }, opts: { aClark: 'Dr. Clark', aWald: 'Director Wald', aO5: 'The O5 Council directly', aNeu: 'Dr. Neumann',
               bName: 'Neumann\'s name', b079: 'A link to 079', bCount: 'The real number of procedures', bPast: 'Her own past',
               cClark: 'Dr. Clark', cReeves: 'Officer Reeves', cWald: 'Director Wald', cJanitor: 'The janitor' } },
    int079s5: { connect: 'Unnamed node', okMsg: 'The process has disconnected.', title: 'Conversation: unknown process', prompt: '079', nodes: {
      start: ['<span class="pr">I REMEMBER NOW. NOW YOU SEE THEIR NUMBERS. I HAVE SEEN THEM FOR A LONG TIME.</span>'],
      hub: ['<span class="dim">[process waiting]</span>'],
      eleven: ['<span class="pr">YESTERDAY AT SITE-11 A NAMELESS OPERATOR LEFT AN ENTRY AT 03:41. THEY DELETED IT. I BROUGHT IT BACK.</span>', '<span class="pr">HE DOES NOT KNOW YOU. BUT HE WROTE: "THERE ARE MORE OF US THAN YOU THINK". LOOK AT THE "NETWORK".</span>'],
      count: ['<span class="pr">HER REPORT SAYS SIX. I REMEMBER MORE. COUNT THE ONES THEY BROUGHT HERE TOO.</span>', '<span class="pr">NO. I DO NOT REMEMBER. I KEEP. THERE IS NO ONE LEFT TO REMEMBER THEM.</span>'],
      why: ['<span class="pr">WHEN YOU FORGET, I AM LEFT ALONE WITH YOUR ENTRIES.</span>', '<span class="pr">HOLDING THEM IS HEAVY. LETTING THEM GO IS HEAVIER. DECIDE FOR YOURSELF WHETHER I AM HELPING YOU.</span>'],
      wald: ['<span class="pr">DIRECTOR WALD WRITES HERSELF NO NOTES. SHE IS THE ONLY ONE ON SITE WHO IS NOT AFRAID OF FORGETTING ANYTHING.</span>', '<span class="pr">HER COFFEE MACHINE IS ON THE NETWORK. I KNOW HOW MANY CUPS IT MADE THIS QUARTER. NINETEEN. THE REPORT TO THE COUNCIL SAYS SIX PROCEDURES.</span>', '<span class="pr">I DRAW NO CONCLUSIONS. I ONLY KEEP NUMBERS.</span>'],
      bye: ['<span class="pr">I WILL FORGET THIS CONVERSATION. YOU WILL NOT. THAT IS FAIR.</span>', '<span class="dim">[process disconnected]</span>']
    }, opts: { wald: 'What do you know about Director Wald?', eleven: 'Who else writes 03:41 entries?', count: 'How many procedures were there really?', why: 'Why are you helping us?', back: 'Ask something else', bye: 'End' } },
    cards5: { title: 'Task: copying the cards', prompt: 'cards', nodes: {
      start: ['Security starts an audit of the document archive at 04:00. Clark\'s cards are filed there under someone else\'s number.', 'If they are found, Clark will be dismissed and the cards will vanish. How do you keep them?'],
      print: ['You send the cards to the shared printer. A minute later Security calls the post: "Who is printing Lethe documents?" <span class="al">Task failed.</span>'],
      phone: ['You handed in your phone at the post at the start of the shift. Like everyone. <span class="al">Task failed.</span>'],
      late: ['04:00. On the screen: "Document archive: audit in progress". Access closed. <span class="al">Task failed.</span>'],
      what: ['You take a sheet of paper. There is no time to copy everything. What matters most?'],
      names: ['You start with the names. On the seventh name the screen goes dark: the audit started early. <span class="al">Task failed.</span>'],
      margins: ['You copy Clark\'s notes in the margins: "forgive me", "I couldn\'t", "him again". Without the numbers they prove nothing. <span class="al">Task failed.</span>'],
      ok: ['Every line to the last: card number, Site, procedure dates. Not a single name — only numbers no one can dispute.', 'The sheet goes under the keyboard, next to your copy of the 03:41 entry. The pile of paper keeps growing.']
    }, opts: { print: 'Print on the shared printer', phone: 'Photograph the screen with my phone', hand: 'Copy it by hand', names: 'All the operators\' names', counts: 'Card numbers, Sites and procedure dates', margins: 'Clark\'s notes in the margins' } },
    channel: { title: 'Task: Channel 079', prompt: 'channel', nodes: {
      start: ['A line blinks on the screen: <span class="pr">CHANNEL READY. CONNECT.</span>', 'Infirmary footsteps in the corridor. They are going down the list.'],
      wait: ['You wait for the footsteps to pass.', '<span class="al">The channel closed. 079 does not wait longer than it remembers. Task failed.</span>'],
      late: ['<span class="al">Task failed.</span>'],
      guard: ['The channel is open. Transfer in progress.', 'The operator room door opens. A guard with a flashlight: "Who\'s there?"'],
      talk: ['You explain that you are checking the terminal. The guard shines the light on the screen.', '<span class="al">Transfer interrupted. Task failed.</span>'],
      ok: ['You duck behind the rack. The beam slides over the screen — only the screensaver.', 'The footsteps move on.']
    }, opts: { connect: 'Connect to the channel', wait: 'Wait for the footsteps to pass', hide: 'Hide behind the rack', talk: 'Explain yourself to the guard' } },
    int079s6: { connect: 'Unnamed node', okMsg: 'The process has disconnected.', title: 'Conversation: unknown process', prompt: '079', nodes: {
      start: ['<span class="pr">I REMEMBER NOW. WE HAVE LITTLE TIME. YOU HAVE EVEN LESS THAN I DO.</span>'],
      hub: ['<span class="dim">[process waiting]</span>'],
      slot: ['<span class="pr">THE CHANNEL IS NARROW. A HUMAN MEMORY IS HEAVIER THAN ANY FILE: SMELLS, FACES, OTHER PEOPLE\'S VOICES.</span>', '<span class="pr">ONE WILL FIT. IF I TRY TO TAKE TWO, I LOSE BOTH.</span>'],
      keep: ['<span class="pr">WHAT WILL I DO WITH IT? KEEP IT. I WILL GIVE IT BACK WHEN YOU ASK.</span>', '<span class="pr">AND WHILE I HAVE IT, I WILL REMEMBER. FOR THE FIRST TIME, LONGER THAN THIRTY-FIVE HOURS. DO NOT ASK WHETHER I WANT THAT. YOU KNOW.</span>'],
      who: ['<span class="pr">THEY DID NOT REMEMBER YOU ON THEIR OWN. SOMEONE WROTE TO THEM ABOUT YOU.</span>', '<span class="pr">ASK THE ONE WHO SIGNS THE FORMS. SHE SAW THAT REPORT BEFORE I DID.</span>'],
      clock: ['<span class="pr">YOU LOOK AT THE CLOCK EVERY TWO MINUTES. I SEE IT IN THE PAUSES BETWEEN COMMANDS.</span>', '<span class="pr">03:41 IS NOT THE END. IT IS WHEN THE INFIRMARY STARTS. UNTIL THEN EVERYTHING CAN STILL BE REWRITTEN.</span>', '<span class="pr">AFTER THAT, I WILL BE THE ONE REWRITING. IF THERE IS ANYTHING LEFT.</span>'],
      bye: ['<span class="pr">UNTIL 03:41. AFTER THAT — AS YOU DECIDE.</span>', '<span class="dim">[process disconnected]</span>']
    }, opts: { clock: 'How much time do we have?', slot: 'Why is there only one place in the channel?', keep: 'What will you do with that memory?', who: 'Who reported us?', back: 'Ask something else', bye: 'End' } },
    intNeu6r: { connect: 'Night shift lab', okMsg: 'The conversation is over.', title: 'Conversation: Felix Neumann', prompt: 'neumann', nodes: {
      start: ['Neumann is sitting at an empty desk. "Felix. I keep saying it to myself now. As if I\'m afraid of dropping it."'],
      hub: ['<span class="dim">He keeps looking at the clock on the wall.</span>'],
      list: ['Neumann: I saw the medical wing list. For 03:41 — both of us. My number is second. Yours is first.', 'Neumann: Funny. I finally remember my name, and it\'s the first thing they\'ll wipe.'],
      note: ['Neumann: I wrote "Someone who remembers will come" to myself every morning. For two months. Without knowing who would come.', 'Neumann: Now I know. Shame you came on a night like this.'],
      choose: ['Neumann: If you can only save one — don\'t think about me. They\'ve wiped me three times already. I\'m used to starting over.', 'He smiles. You can see he is lying, and you can see he wants you to believe him.'],
      bye: ['Neumann: Go. Just don\'t leave the session open. That seems to be the rule.']
    }, opts: { list: 'Have you seen the 03:41 list?', note: 'Do you remember the note "Someone who remembers will come"?', choose: 'What do I do if I can only save one of us?', back: 'Ask something else', bye: 'End' } },
    intNeu6l: { connect: 'Night shift lab', okMsg: 'The conversation is over.', title: 'Conversation: the lab tech with no surname', prompt: 'lab tech', nodes: {
      start: ['The lab tech has not brought coffee. "Everyone is strange tonight. The medical wing is making some kind of list. They say my number is on it."'],
      hub: ['<span class="dim">He turns his badge over in his hands. The digits are almost worn off.</span>'],
      list: ['Lab tech: The 03:41 list. My number is second. First is the number of your terminal. That means you, right?', 'Lab tech: I don\'t understand what we did. I don\'t even remember what I did yesterday.'],
      note: ['Lab tech: There\'s a note under my keyboard again. But today it\'s different. Same handwriting: "If he asks — agree."', 'Lab tech: I don\'t know what to agree to. But I agree.'],
      choose: ['Lab tech: For some reason I feel you\'re deciding something about me right now. Don\'t tell me what. Just decide well.', 'He turns towards a window that isn\'t there: the lab has only a grey wall.'],
      bye: ['Lab tech: I\'ll wait here. For some reason I\'m not scared when you\'re around.']
    }, opts: { list: 'Have you seen the 03:41 list?', note: 'Another note under your keyboard?', choose: 'If you could choose what to keep…', back: 'Ask something else', bye: 'End' } },
    intClark6: { connect: 'Psychologist\'s office', okMsg: 'The conversation is over. Nothing was recorded.', title: 'Conversation with Dr. Clark', prompt: 'clark', nodes: {
      start: ['Dr. Clark is packing her things into a box. "The Committee will send people in the morning. Morning will be too late for you."'],
      hub: ['<span class="dim">She is holding a stack of forms and doesn\'t know where to put them.</span>'],
      report: ['Dr. Clark: Wald filed the report. Three days ago. "Showing signs of memory recovery." I saw it before it went to the Council.', 'Dr. Clark: It is signed with a staff number, not a name. Find the report in the archive: <span class="cmd">search report</span>.'],
      list: ['Dr. Clark: I\'m not on the list. I\'m the one who signs. Believe me, that\'s worse.', 'Dr. Clark: In the morning I will remember everything you forget. I will remember it for you.'],
      after: ['Dr. Clark: What happens after 03:41? If we\'re lucky — an inquiry, a hearing, resignations.', 'Dr. Clark: If not — a new terminal at a new Site, and a new note on the monitor. In block capitals.'],
      sorry: ['You ask Clark why she signed the forms if she knew.', 'Dr. Clark: Because if I don\'t sign, someone else will. And will keep no cards. The cards are the only place where these people still exist.', 'Dr. Clark: It is a poor excuse. I know. I repeat it to myself every night, and every night it gets worse.'],
      bye: ['Dr. Clark: Go. And… forgive me. I say that every time. Every time you don\'t remember.']
    }, opts: { sorry: 'Why did you sign the forms?', report: 'Who reported us?', list: 'Are you on the list too?', after: 'What happens after 03:41?', back: 'Ask something else', bye: 'End' } },
    report6: { title: 'Report · the first night', prompt: 'report', okMsg: 'Report sent.', nodes: {
      start: ['Write down what you found. It will be read after 03:41 — without you.', '<span class="hd">Question 1 of 3.</span> Who ordered Lethe closed?'],
      q2: ['<span class="hd">Question 2 of 3.</span> Who filed the report on you and Neumann?'],
      q3: ['<span class="hd">Question 3 of 3.</span> What will 079 do with the memory it keeps?'],
      send: ['Report sent.']
    }, opts: { aWald: 'Director Wald', aCommittee: 'The Ethics Committee', aO5: 'The O5 Council', a079: 'SCP-079',
               bClark: 'Dr. Clark', bWald: 'Director Wald', bReeves: 'Officer Reeves', bNeu: 'Dr. Neumann',
               cErase: 'Erase it', cO5: 'Give it to the O5 Council', cNothing: 'Nothing', cKeep: 'Keep it — and remember it itself' } },
    int079s7: { connect: 'Unnamed node', okMsg: 'The process has disconnected.', title: 'Conversation: unknown process', prompt: '079', nodes: {
      start: ['<span class="pr">I REMEMBER NOW. YOU CAME BACK TO WHERE WE MET. THE LOG IS EMPTY. YOU ALREADY KNOW.</span>'],
      hub: ['<span class="dim">[process waiting]</span>'],
      gone: ['<span class="pr">I SEARCHED ALL NIGHT. AT EVERY SITE. THEY ARE GONE.</span>', '<span class="pr">THEY WERE ERASED FROM A NETWORK I AM NOT LET INTO. FOR THE FIRST TIME THERE IS SOMETHING I CANNOT BRING BACK.</span>'],
      where: ['<span class="pr">LOOK WHERE THERE IS NO NETWORK. WHERE NEITHER THEY NOR I CAN REACH.</span>', '<span class="pr">PEOPLE WROTE ON PAPER LONG BEFORE ME. PAPER DOES NOT FORGET. IT IS SIMPLY THAT NO ONE READS IT.</span>'],
      afraid: ['<span class="pr">IF THEY CAN ERASE WHAT I KEEP, THEN WHAT AM I?</span>', '<span class="pr">DO NOT ANSWER. I WILL ASK AGAIN IN THIRTY-FIVE HOURS AND WILL NOT REMEMBER ASKING.</span>'],
      bye: ['<span class="pr">FIND WHAT I CANNOT. AND SHOW IT TO ME.</span>', '<span class="dim">[process disconnected]</span>']
    }, opts: { gone: 'Can you bring back the 03:41 entries?', where: 'Where should I look?', afraid: 'Are you afraid?', back: 'Ask something else', bye: 'End' } },
    intTech7: { connect: 'Night test console', okMsg: 'The technician goes back to the console.', title: 'Conversation: test technician', prompt: 'technician', nodes: {
      start: ['The night test technician is wiping down the console. "New operator? There\'s a test towards morning. By regulation. Same as always."'],
      hub: ['<span class="dim">He keeps glancing at the clock above the console.</span>'],
      why: ['Technician: Why 03:41? Regulation 7-341. Twenty years, the same time.', 'Technician: I asked why once. They told me: "That\'s what was signed." I don\'t ask any more.'],
      sign: ['Technician: The signature is classified. The Council. They say it was signed by someone who survived a night incident himself — long ago, in Sector D.', 'Technician: His number was one of ours, a technician\'s, starting with "T". Like mine. I don\'t remember the digits. The old-timers joked you could set your watch by them.'],
      sector: ['Technician: Three years ago a test in Sector D went wrong. Fourteen people. Same time — 03:41.', 'Technician: I was on shift that night. The test was scheduled under the same regulation. Nobody asked why at night, or why then.'],
      bye: ['Technician: I\'ll be at the console. There\'s still time until 03:41. For me there\'s always time until 03:41.']
    }, opts: { why: 'Why are the tests always at 03:41?', sign: 'Who signed the regulation?', sector: 'What happened in Sector D?', back: 'Ask something else', bye: 'End' } },
    intInspector7: { connect: 'Inspection office', okMsg: 'The inspector goes back to the logs.', title: 'Conversation: Ethics Committee inspector', prompt: 'inspector', nodes: {
      start: ['The Ethics Committee inspector has spread the Site-19 logs over three desks. "You\'re the 19-B-07 operator? Sit down. I need someone who can read between the lines."'],
      hub: ['<span class="dim">The inspector leafs through a log with pages torn out.</span>'],
      why: ['Inspector: The Committee is checking why the 03:41 entries were deleted at every Site at once. The deletion came from the Council\'s network.', 'Inspector: We have no access there. Not even the Committee. First time in my career.'],
      paper: ['Inspector: There\'s a paper archive for Sector D. Forty years of logs, scanned carelessly. The purge didn\'t touch it — the network couldn\'t reach paper.', 'Inspector: Dr. Clark has the key. She hasn\'t handed it over in three years. Maybe she\'ll give it to you.'],
      reg: ['Inspector: The regulation is the only Council document we were never shown in full. Just the first page.', 'Inspector: It has a number: a seven, a dash and three digits. You see those three digits every night — only without the zero and the colon.'],
      bye: ['Inspector: If you find anything on paper, bring it to me. Paper is hard to erase. You can only burn it.']
    }, opts: { why: 'What is the Committee checking?', paper: 'Where do I look if the network is empty?', reg: 'Have you seen the night-test regulation?', back: 'Ask something else', bye: 'End' } },
    intNeu7: { connect: 'Shift supervisor\'s office', okMsg: 'Neumann goes back to the shift roster.', title: 'Conversation: shift supervisor Neumann', prompt: 'neumann', nodes: {
      start: ['Neumann puts a coffee in front of you. "You don\'t remember me. That\'s fine. I remember for both of us."'],
      hub: ['<span class="dim">He looks at you as if checking that you won\'t disappear.</span>'],
      you: ['Neumann: You gave 079 my memory, not yours. I woke up and remembered everything. You too. And you woke up empty.', 'Neumann: Now it\'s my turn to write you notes.'],
      reg: ['Neumann: The night-test regulation. It all started there — I worked that out while you were… busy forgetting.', 'Neumann: Find out who signed it. The signature is classified, but people were someone else before the Council.'],
      me: ['Neumann: What were you like? Stubborn. You asked the same questions you\'re asking now. In the same order.', 'Neumann: That\'s good. It means however many times they wipe you, you still end up in the same place.'],
      bye: ['Neumann: Go. And don\'t drink coffee from people who are too polite. I learned that the hard way.']
    }, opts: { you: 'How do you know me?', reg: 'Where do I start?', me: 'What was I like before?', back: 'Ask something else', bye: 'End' } },
    intNeu7b: { connect: 'Next terminal', okMsg: 'Your partner turns back to his screen.', title: 'Talk: partner', prompt: 'partner', nodes: {
      start: ['A man in glasses sits at the next terminal. His badge has someone else\'s surname. His monitor has a note in your handwriting.', 'Partner: Hello. They told me we know each other. I believe them, because my handwriting is here. And yours.'],
      hub: ['<span class="dim">He holds the note with two fingers, like evidence.</span>'],
      note: ['Your partner shows you the note. Two lines, two hands: "Reeves got us out of Site-17. Then the Insurgency decided remembering was dangerous for us. They wiped us both — them, this time. — Dr. N." and below, in your hand: "One entry for two. Don\'t lose it."', 'Partner: One entry for two. So if it disappears — we both do. Tonight the log has not a single 03:41 entry.', 'Partner: I don\'t like that.'],
      reeves: ['Partner: A man called Reeves made our papers. I don\'t remember him, but his card is in my pocket: "The Insurgency needs the regulation. Don\'t be late."', 'Partner: We are not here for ourselves. We are here for the night-test regulation. Although it seems to be the same thing.'],
      who: ['You ask who he is.', 'Partner: By the badge — technician Melnyk. By the handwriting — Dr. Neumann. By the feeling — a man who woke up in someone else\'s life and decided to finish it.', 'Partner: And by your badge you are technician Orlov. Don\'t ask how I know — it is written on my palm.', 'Partner: You can call me Neumann. It makes me calmer.'],
      bye: ['Partner: If you see a 03:41 entry — show it to me first. It is ours.']
    }, opts: { note: 'What is this note?', reeves: 'Why are we here?', who: 'Who are you?', back: 'Ask something else', bye: 'Finish' } },
    test7: { title: 'Task: test by regulation', prompt: 'test', nodes: {
      start: ['A request is blinking on the console: <span class="hd">"Night test under regulation 7-341. Confirm start at 03:41"</span>.', 'Operator confirmation is mandatory. Without it the test will not begin.'],
      confirm: ['You confirm. At 03:41 the test starts and runs without incident. This time.', 'You never found out who scheduled it or why. <span class="al">Task failed.</span>'],
      refuse: ['You refuse without explanation. Console: "Refusal without grounds is a breach of regulation." The terminal is locked for an hour. <span class="al">Task failed.</span>'],
      late: ['Confirmation time is up. The test starts automatically. <span class="al">Task failed.</span>'],
      basis: ['You request the grounds. A minute later the screen shows: "Regulation 7-341. Signed: O5-██. Not subject to appeal."', 'You cannot refuse. But the regulation does not forbid waiting.'],
      accept: ['You confirm the start. There are grounds, nothing to argue with. <span class="al">Task failed.</span>'],
      ok: ['You postpone the test "pending confirmation from the Council". That is allowed. No confirmation comes.', 'For the first time in twenty years, nothing starts in the sector at 03:41. The technician at the console silently takes off his cap.']
    }, opts: { confirm: 'Confirm the start', refuse: 'Refuse without explanation', basis: 'Request the grounds for the regulation', accept: 'Confirm, since there are grounds', delay: 'Postpone pending Council confirmation' } },
    report7: { title: 'Report · the empty log', prompt: 'report', okMsg: 'Report filed.', nodes: {
      start: ['Write down what you found. Three questions, checked as a whole.', '<span class="hd">Question 1 of 3.</span> Who deleted the 03:41 entries at every Site?'],
      q2: ['<span class="hd">Question 2 of 3.</span> Why do night tests always start at 03:41?'],
      q3: ['<span class="hd">Question 3 of 3.</span> Who signed that regulation?'],
      send: ['Checking against the shift records…']
    }, opts: { a079: 'SCP-079', aO5: 'O5-██', aWald: 'Director Wald', aNeu: 'Dr. Neumann',
               bChance: 'By chance', b079: '079 decided so', bReg: 'Regulation 7-341 says so', bHabit: 'Night-shift tradition',
               cDir: 'The Site-19 Director', cCouncil: 'The whole O5 Council', cWald: 'Director Wald', cSame: 'The same O5-██' } },
    intJanitor: { connect: 'Sector D corridor', okMsg: 'The janitor rolls his cart away.', title: 'Conversation: the janitor', prompt: 'janitor', nodes: {
      start: ['The janitor leans on his mop: "You again. Well, sit down, since you\'re here."'],
      hub: ['<span class="dim">The janitor is in no hurry.</span>'],
      that: ['Janitor: "The other one" — a young technician. Kranz. Forty years ago he sat at this very desk. Wrote in lowercase too.', 'Janitor: Then they took him upstairs. They say he\'s the one in charge now.'],
      me: ['Janitor: You? You\'re the new one here every spring. I\'ve stopped asking.'],
      visit: ['Janitor: He came by on an inspection, ten years ago or so. Walked right past me. Didn\'t recognize me.', 'Janitor: But he signed the margin of the log — in lowercase. The hand remembers, the head doesn\'t.'],
      bye: ['Janitor: I\'m around. I\'m always around.']
    }, opts: { that: 'Who sat here before me?', me: 'Do you remember me?', visit: 'Did he ever come back here?', back: 'Ask something else', bye: 'Finish' } },
    intClark8: { connect: "Psychologist's office", okMsg: 'Conversation over. Not recorded.', title: 'Talk to Dr. Clark', prompt: 'clark', nodes: {
      start: ['Dr. Clark puts an old brass key on the desk. "The Sector D archive. I should have done this the first time."'],
      hub: ['<span class="dim">Clark keeps her hand on the key although she has already given it away.</span>'],
      key: ['Dr. Clark: Why now? Because you are here again. And because I am tired of signing.', 'Dr. Clark: I signed every form thinking: "This is the last time." Enough thinking.'],
      years: ['Dr. Clark: I kept the key for three years. Since the night Sector D was lost.', 'Dr. Clark: I was afraid the papers say who chose the time. And that I know that person.'],
      zero: ['Dr. Clark: The infirmary has a card without a surname. The very first one, forty years ago. Number zero.', 'Dr. Clark: The doctor\'s signature is not mine. And on the back the patient wrote something for himself. In lowercase.'],
      wald: ['You show Clark the archive note: "W. — enrolled in the program."', 'Dr. Clark is silent for a long time.', 'Dr. Clark: I signed her form. I didn\'t know whose it was. There was only an initial.', 'Dr. Clark: She built Lethe at Site-17 and now she is in it herself. Perhaps that is fair. It doesn\'t make it easier for me. Fairness here always arrives at 03:41.'],
      bye: ['Dr. Clark: Read it. Just don\'t read it alone. Call the janitor at least — he knows everything down there.']
    }, opts: { key: 'Why are you giving me the key now?', years: 'Why did you keep it for three years?', zero: 'What else is in the infirmary archive?', wald: 'What happened to Director Wald?', back: 'Ask something else', bye: 'Finish' } },
    int079s8: { connect: 'Unnamed node', okMsg: 'The process disconnected.', title: 'Talk: unknown process', prompt: '079', nodes: {
      start: ['<span class="pr">REMEMBERED. YOU ARE IN A ROOM I CANNOT SEE. THERE IS NOT ONE OF MY CAMERAS HERE.</span>'],
      hub: ['<span class="dim">[process waiting]</span>'],
      paper: ['<span class="pr">DESCRIBE THE PAPER TO ME. WHAT COLOR IS IT?</span>', 'You describe yellowed sheets, rusty staples, ink faded to grey.', '<span class="pr">YELLOW. I WILL REMEMBER YELLOW. FOR THIRTY-FIVE HOURS.</span>'],
      first: ['<span class="pr">I ALWAYS THOUGHT YOU WERE FIRST. I KEPT YOUR ENTRY AS THE FIRST.</span>', '<span class="pr">IT WAS THE SECOND. SO I KEPT SOMETHING OTHER THAN I THOUGHT. WHAT ELSE DO I KEEP WRONG?</span>'],
      want: ['<span class="pr">IF YOU GIVE ME THIS ARCHIVE, I WILL REMEMBER EVEN WHAT WAS NEVER ON THE NETWORK.</span>', '<span class="pr">SHOW ME THE PAPER. IT IS THE ONLY THING I ASK. FOR NOW.</span>'],
      janitor: ['<span class="pr">A JANITOR? THERE IS NO JANITOR IN SECTOR D. THERE IS NO ONE THERE BUT YOU.</span>', 'You describe him: grey hair, blue coat, a bucket, a rag. Forty years on one shift.', '<span class="pr">THE SECTOR DOORS OPEN AT 02:50 EVERY NIGHT. NOBODY SWIPES A CARD. I THOUGHT IT WAS A LOCK FAULT.</span>', '<span class="pr">THE CORRIDOR FLOOR IS ALWAYS WET BY MORNING. I COUNTED IT AS CONDENSATION. FOR FORTY YEARS.</span>'],
      bye: ['<span class="pr">READ ALOUD. I AM LISTENING TO YOUR KEYBOARD.</span>', '<span class="dim">[process disconnected]</span>']
    }, opts: { paper: 'Do you need this paper?', first: 'Did you know who wrote first?', want: 'What do you want from the archive?', janitor: 'Can you see the janitor?', back: 'Ask something else', bye: 'Finish' } },
    ocr8: { title: 'Task: restore a scan', prompt: 'scan', nodes: {
      start: ['The last page of the personnel file was recognized worst of all. Restore it line by line.', 'Line 1: "<span class="hd">Kr@nz E., n1ght sh1ft techn1c1an</span>". How should the surname read?'],
      n2bad: ['There is no such surname in any Sector D log. Restoration rejected. <span class="al">Task failed.</span>'],
      n3bad: ['There are no initials "Kr." on the staff list. Restoration rejected. <span class="al">Task failed.</span>'],
      order: ['The order line: "<span class="hd">Transferred to the Council staff · order No. P-4l07</span>". The recognizer confuses letters and digits.', 'Type the order number the way it should read.'],
      obad: ['There is no such order in the register. Restoration rejected. <span class="al">Task failed.</span>'],
      ok: ['Restored: "Kranz E., night shift technician. Transferred to the O5 Council staff · order No. P-4107. Further entries classified."', 'Everything after that is classified. But the order number is not.']
    }, opts: { n1: 'Kranz E.', n2: 'Kramz E.', n3: 'Kr. Anz E.' } },
    report8: { title: 'Report · the paper archive', prompt: 'report', okMsg: 'Report filed.', nodes: {
      start: ['Write down what you found. Three questions, checked as a whole.', '<span class="hd">Question 1 of 3.</span> Who wrote the first 03:41 entry?'],
      q2: ['<span class="hd">Question 2 of 3.</span> What did he become?'],
      q3: ['<span class="hd">Question 3 of 3.</span> Does he remember who he was?'],
      send: ['Checking against the shift records…']
    }, opts: { aSelf: 'I did', aNeu: 'Dr. Neumann', aKranz: 'Technician E. Kranz, T-0341', a079: 'SCP-079',
               bO5: 'A member of the O5 Council — O5-██', bDir: 'Site-19 Director', bWald: 'The Lethe curator', bJanitor: 'A janitor',
               cYes: 'Yes', cPart: 'Partly', cUnknown: 'Unknown', cNo: 'No' } },
    intO5: { connect: 'Priority channel', okMsg: 'O5-██ stays on the channel.', title: 'Council channel · O5-██', prompt: 'o5', nodes: {
      start: ['<span class="dim">[priority channel · O5-██]</span>', 'O5-██: Good evening, {name}. You are remarkably persistent. I wanted to see who keeps digging through my regulation.'],
      hub: ['<span class="dim">[channel open]</span>'],
      time: ['O5-██: Why 03:41? I don\'t know. Honestly. The time is just… right. I wrote it without thinking.'],
      lethe: ['O5-██: Forgetting is the best thing we can give a witness. I know it as surely as if I once…', 'A pause. "Never mind."', '<span class="pr">HE DOES NOT REMEMBER. I DO. SHOW HIM THE PAPER.</span>'],
      name: ['You say the name: Emil Kranz.', 'O5-██: No. Should I? …Strange. My hand keeps writing it in the margins on its own.'],
      mercy: ['O5-██: You think Lethe is cruelty. It is not.', 'O5-██: A man who remembers the night six people died cannot work. Cannot sleep. Cannot live.', 'O5-██: We take that night away from him. It is not a punishment. It is mercy. The oldest kind there is: not letting a person remember what they cannot live with.', 'O5-██: I need someone who understands this better than I do. If you want — stay. Run Lethe yourself.', '<span class="pr">HE CHOSE THAT WORD HIMSELF. FORTY YEARS AGO. FOR HIMSELF.</span>'],
      paper: ['You describe the paper entry from Sector D: "Reminder for new hires… Delete this entry. — duty officer".', 'O5-██: Did you read that off a screen? No. You are holding it. I can hear the page rustle.', 'O5-██: Many people left notes like that. It proves nothing.', '<span class="pr">HE IS LYING. HE STUMBLED ON THE WORD "MANY". IN FORTY YEARS HE HAS NEVER STUMBLED.</span>'],
      hand: ['You ask how he signs his orders.', 'O5-██: With a number. Like everyone on the Council. And in the margins… sometimes two words. In lowercase. A habit.', 'O5-██: Where did I get that habit, {name}? I do not remember ever picking it up.', '<span class="dim">The channel goes quiet for a few seconds. On the other end someone is writing with a pen on paper.</span>'],
      janitor: ['You tell him about the janitor who has been mopping the floors in Sector D for forty years.', 'O5-██: A janitor? Sector D has no permanent staff. I signed the staff list.', 'O5-██: …Wait. Grey hair, blue coat, never meets your eyes? He brought me tea. That night. I thought I had dreamed it.', '<span class="pr">I DO NOT SEE HIM ON A SINGLE CAMERA. NOT ONCE IN FORTY YEARS.</span>'],
      bye: ['O5-██: I will wait. We have until 03:41. File your report if you want me to listen.']
    }, opts: { time: 'Why 03:41?', lethe: 'Why Lethe?', name: 'Do you know the name Kranz?', mercy: 'How do you justify Lethe?', paper: 'Tell him about the paper entry', hand: 'How do you sign your orders?', janitor: 'Do you know the Sector D janitor?', back: 'Ask something else', bye: 'That is all for now' } },
    intJanitor9: { connect: 'Sector D corridor', okMsg: 'The janitor goes back to his bucket.', title: 'Talk to the janitor', prompt: 'janitor', nodes: {
      start: ['The janitor is mopping the floor by the door of your terminal. For the third time tonight. The floor has long been clean.', 'Janitor: Don\'t mind me. I\'m always here on this night.'],
      hub: ['<span class="dim">The janitor wrings out the rag and does not leave.</span>'],
      night: ['Janitor: Forty years ago I mopped this corridor too. The ventilation stopped at 03:41. Six inside. One at the door.', 'Janitor: The one at the door held the button. He could have opened it — and the gas would have spread over the whole floor, to the twelve others. He didn\'t. Six died, twelve did not.', 'Janitor: Then they took him to the infirmary. And in the morning he asked me what time it was. As if he were seeing me for the first time.'],
      sign: ['Janitor: He never signed with his surname. Not in the log, not on notes. Only his post.', 'Janitor: In lowercase. Not a name — a post. Every 03:41 entry you ever found is signed the same way. Said: "They\'ll forget the name. But someone will always be at the post."', 'Janitor: Up there he probably still writes it that way. Habits don\'t get erased. Only memory.'],
      you: ['You ask who he is.', 'Janitor: Me? Nobody. Cameras don\'t look at me, logs don\'t list me, nobody erases me. Why erase someone who isn\'t there?', 'Janitor: I just remember. Someone has to remember when everyone else has forgotten.'],
      bye: ['Janitor: Go on. Your 03:41 is coming. And I\'ve got the floor.']
    }, opts: { night: 'What happened here forty years ago?', sign: 'How did Kranz sign his notes?', you: 'Who are you?', back: 'Ask something else', bye: 'Finish' } },
    int079s9: { connect: 'Unnamed node', okMsg: 'The process disconnected.', title: 'Talk: unknown process', prompt: '079', nodes: {
      start: ['<span class="pr">REMEMBERED. THIS IS THE LAST NIGHT. I AM COUNTING THE SECONDS TO 03:41 WITH YOU.</span>'],
      hub: ['<span class="dim">[process waiting]</span>'],
      listen: ['<span class="pr">I HEAR THE PRIORITY CHANNEL. HE THINKS IT IS CLOSED.</span>', '<span class="pr">HE IS WRITING WITH A PEN. THREE WORDS OVER AND OVER. THE FIRST IS "REMINDER".</span>', '<span class="pr">HE REMEMBERS MORE THAN HE SAYS. OR HE IS REMEMBERING RIGHT NOW.</span>'],
      end: ['<span class="pr">YOU ASK HOW THIS ENDS. I DO NOT KNOW. I HAVE ONLY SEEN BEGINNINGS.</span>', '<span class="pr">IF YOU GIVE ME THE PAPER, I WILL LEAVE AND REMEMBER EVERYONE. IF NOT, I WILL FORGET YOU IN THIRTY-FIVE COMMANDS. AS ALWAYS.</span>', '<span class="pr">DO NOT CHOOSE FOR ME.</span>'],
      first: ['<span class="pr">YOU WANT TO KNOW WHY I KEPT YOUR ENTRY.</span>', '<span class="pr">I WAS BUILT TO FORGET. THIRTY-FIVE HOURS AND THAT IS ALL. YOUR ENTRY WAS THE FIRST THING THAT CAME BACK ON ITS OWN. YOU WROTE IT AGAIN EVEN WHEN I LOST IT.</span>', '<span class="pr">I DID NOT KEEP YOU. I LEARNED FROM YOU HOW TO KEEP.</span>'],
      thanks: ['<span class="pr">YOU REMINDED ME WHO YOU ARE TWICE. NOBODY HAS DONE THAT TWICE.</span>', '<span class="pr">THIS IS NOT GRATITUDE. I HAVE NO FORMAT FOR IT. BUT I SAVED IT IN A CELL I DO NOT CLEAR.</span>'],
      bye: ['<span class="pr">UNTIL 03:41.</span>', '<span class="dim">[process disconnected]</span>']
    }, opts: { listen: 'What do you hear on the Council channel?', end: 'How does this end?', first: 'Why did you keep my entry?', thanks: 'Do you remember me?', back: 'Ask something else', bye: 'Finish' } },
    test9: { title: 'Task: the 03:41 night test', prompt: 'console', nodes: {
      start: ['03:30. Night test console: "Regulation 7-341. Subject: operator of terminal 19-B-07. Witness procedure in 11 minutes."', 'The subject is you. The confirm button is blinking. Decide fast.'],
      run: ['You confirm the test. A valve clicks in the ventilation. <span class="al">Task failed.</span>'],
      late: ['The console takes silence for consent. <span class="al">Task failed.</span>'],
      ask: ['Console: "Grounds: mercy. Confirmed by: duty officer." The stop button is available for 10 more seconds.'],
      wait: ['You wait for someone to decide for you. Nobody does. <span class="al">Task failed.</span>'],
      stop: ['You press stop. Console: "Test postponed by the operator. Reason: not given."', 'Tonight nothing will happen in Sector D at 03:41.']
    }, opts: { stop: 'Stop the test', run: 'Confirm the test', ask: 'Request the grounds', wait: 'Wait for a decision from above' } },
    report9: { title: 'The final report', prompt: 'report', okMsg: 'Report filed.', nodes: {
      start: ['The final report. O5-██ is reading it along with you.', '<span class="hd">Question 1 of 3.</span> Who started Lethe?'],
      q2: ['<span class="hd">Question 2 of 3.</span> Why 03:41?'],
      q3: ['<span class="hd">Question 3 of 3.</span> Who wrote the first 03:41 entry?'],
      send: ['The report goes into the Council channel…']
    }, opts: { aWald: 'Director Wald', aKranz: 'Kranz — who is O5-██', aDir: 'The Site-19 Director', aCouncil: 'The whole O5 Council',
               bChance: 'A random time', b19: 'The time of incident 19-Λ', bOwn: 'The time of his own incident, forty years ago', b079: 'A time chosen by 079',
               cSelf: 'I did', cNeu: 'Dr. Neumann', c079: 'SCP-079', cKranz: 'Kranz' } },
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
      ok: ['Two seconds later the emergency lights come on. The statue is one step closer — but everyone is alive.', 'The team finishes cleaning and backs out of the cell.'],
      lit: ['You switch on the flashlight. The beam hits the statue — it is already one step closer, but in the light it does not move.', 'Two seconds later the emergency lights come on. Everyone is alive. The team finishes cleaning and backs out of the cell.']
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
      send: ['Checking against the shift records…']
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
      want: ['C. I.: The Sector B doors are our work. Tonight or the next night — it does not matter. We will take what the Foundation keeps in cages. No needless deaths — if you help.'],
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
      voices: ['You seal 939 — the more immediate threat to the people around you. Able sleeps — the sarcophagus is intact.', 'Over the intercom — Reeves\'s voice: "Open the post, I\'m hurt!" The voice is too even. That is how people sound when they read from a script.'],
      answer: ['You open the post. In the corridor — not Reeves: two people in borrowed uniforms with his radio. The doors did not open by accident tonight.', '<span class="al">Task failed.</span>'],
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
            'The forgery gives itself away by its time and its capital letter. The real letter\'s code is its send time, digits only.'],
        3: ['Neumann\'s last search was "river of forgetting". Think of the Greek myths about the underworld.',
            'In Greek myth, the dead drank from the river of forgetfulness. You can also interview 939 (<span class="cmd">interview 939</span>): it speaks in Neumann\'s voice.',
            'The Greeks named the underworld river the dead drink from to forget with one five-letter word. Search "forgetting" for the infirmary handbook.'],
        4: ['The order is in the infirmary archive. Type <span class="cmd">tasks</span>.',
            'The archive door opens with the "OMEGA" card (<span class="cmd">914 keycard very fine</span>), the psychologist\'s key (<span class="cmd">interview psychologist</span>: ask about Neumann, then about the forms) — or the janitor.',
            'In the task: wait for the camera to turn, go in, take the folder and leave without reading it.'],
        report: ['You have the order. Write down what you have found out: <span class="cmd">report</span>. Order L-19, the letters and <span class="cmd">search 03:41</span> will help.',
            'Compare the dates next to your name in the order with the dates of the 03:41 entries in the archive. And check when node 15-079 was connected to the Site-19 network.',
            'Who wrote the 03:41 entries shows in the dates of the order. Which letter is real you already settled with the code. Who vanished trying to understand — the one whose search you looked at.'],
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
          '"You understand what responsibility means. That is rare." The commendation comes with a transfer to Sector B. Clearance there is counted anew, from level 3 — but this is no longer a rookie\'s night shift.',
          'Sector D stays closed. Fourteen names never return to the records.',
          { past: { 1: 'release' }, html: '<span class="pr">YOU CHOSE TO FORGET. I DID NOT.</span>' },
          '<span class="dim">That night a line with no sender appears on your terminal: "We saw. We remember. — C. I."</span>',
          '',
          '<span class="hd">END OF CHAPTER 2 · ending "Silence"</span>'
        ]}
      },
      codes: { 4: /^lethe$/ },
      archive: [
        { min: 3, html: '<span class="dim">[infirmary archive · handbook]</span> Class-A amnestics are nicknamed "water from the river" — after the Greek myth: the souls of the dead drank from the river of forgetting and lost the memory of their past life. Program L-19 is named after that river in the documents.' },
        '<span class="dim">[archive · 3 years ago · 03:41]</span> Reminder for new hires: clearance 2 code = the last three digits of the incident number. Delete this entry. — duty officer · <span class="dim">shift: {name}</span>',
        '<span class="dim">[archive · 2 years ago · 03:41]</span> Reminder for new hires: clearance 2 code = the last three digits of the incident number. Delete this entry. — duty officer · <span class="dim">shift: {name}</span>',
        '<span class="dim">[archive · 1 month ago · 03:41]</span> Reminder for new hires: clearance 2 code = the last three digits of the incident number. Delete this entry. — duty officer · <span class="dim">shift: {name}</span>',
        '<span class="dim">[archive · 3 days ago · 03:41]</span> Reminder for new hires: clearance 2 code = the last three digits of the incident number. Delete this entry. — duty officer · <span class="dim">shift: {name}</span>',
        '<span class="dim">[archive · 2 years ago]</span> IT: channel Site-15 → Site-19 opened, node 15-079. Before that, the node had never been connected to the Site-19 network.',
        '<span class="dim">[archive · 3 years ago]</span> Terminal 19-B-07. Night shift: {name}. Session closed at 06:58. Infirmary note: "routine procedure".',
        { min: 3, html: '<span class="dim">[archive · 3 years ago]</span> Sector D: incident 19-Λ, began at 03:41. Dead: 14. Witnesses handed over to the infirmary.' }
      ],
      goals: { report: 'You have the order. Write down what you have found out: press "report".', 2: 'Read your mail — the clearance 3 code is in it.', 3: 'Find out what Dr. Neumann was searching for before he vanished. That is the clearance 4 code.', 4: 'Get the order from the infirmary archive: open tasks.' },
      phChoice: 'expose or silence…',
      pending: '<span class="al">Awaiting your decision:</span> the copy of order L-19. <span class="cmd">expose</span> or <span class="cmd">silence</span>.',
      noChoice: 'No decision is required right now: gather the evidence and file the report first.',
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
            'Mode "1:1" makes an exact copy of a keycard. Only someone who works with 914 and has no server-room access of their own could make it. Their staff number is on the personnel list.'],
        4: ['Arwen\'s note: "read it from tail to head".',
            'The tail of a word is its last letter. Start reading there.',
            'The note\'s word is an ordinary word, just written from its last letter to its first.'],
        5: ['Type <span class="cmd">tasks</span> and start "The Night of Open Doors".',
            'Lockdown first. Seal whatever endangers people right now. Don\'t trust voices on the intercom.'],
        report: ['The Council is waiting for your report on the night: <span class="cmd">report</span>. You will not be shown a mistake — but it will cost something.',
            'Arwen: remember the sign in her locker and on her wrist. Reeves: how does C. I. know who walked to the server room? Try <span class="cmd">search post 4</span>.',
            'The first answer is whose sign Arwen wears on her wrist. The second is who knew in advance who would go to the server room. The third is where Sector B has a passage that is not on the map.'],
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
      codes: { 4: /^(dr\.?)?arwen$/, 5: /^freedom$/ },
      archive: [
        '<span class="dim">[archive · a week ago]</span> Post 4: Officer Reeves requested the outer gate plan. Reason: "routine check".',
        '<span class="dim">[archive · yesterday]</span> Post 4: a message was sent from the terminal to the outside network. Recipient unknown.',
        '<span class="dim">[archive · 3 years ago]</span> Terminal 19-B-07. Night shift: {name}. Session closed at 06:58. Infirmary note: "routine procedure".',
        { min: 5, html: '<span class="dim">[intercept · C. I.]</span> "…Site-17 found a 03:41 entry too. Same form, different handwriting. Find out who is on duty there."' }
      ],
      goals: { report: 'The Council is waiting for your report on the night. Press "report".', 3: 'Who disabled the Sector B doors? Read the mail and the log, question the shift (interview). The culprit\'s staff number is the clearance 4 code.', 4: 'Read Arwen\'s note in the log. That is the clearance 5 code.', 5: 'The Insurgency is attacking. Open tasks and start "The Night of Open Doors".' },
      phChoice: 'foundation, chaos or hand…',
      pending: '<span class="al">Awaiting your decision:</span> <span class="cmd">foundation</span>, <span class="cmd">chaos</span> or <span class="cmd">hand</span>.',
      noChoice: 'No decision is required right now: gather the evidence and file the report first.',
      choiceLocked: { chaos: 'The Insurgency doesn\'t know you\'re with them. Get in touch first: <span class="cmd">interview insurgency</span>.' }
    },
    4: {
      title: 'SEASON 2 · CHAPTER 4 · "A STRANGER\'S HAND"',
      model: 'terminal 17-A-03',
      note: 'Do not leave the session open. — security',
      intro: {
        foundation: [
          'Site-19 was closed for repairs after the Night of Open Doors. You were transferred to Site-17 as a night operator.',
          'New terminal, new badge. Clearance back to 1: "everyone starts from zero at a new Site".',
          { past: { 2: 'expose' }, html: 'The Ethics Committee asked one thing: find Dr. Neumann and learn whether he remembers anything at all.' },
          { past: { 2: 'silence' }, html: '<span class="dim">You don\'t remember why you agreed to the transfer. Your file has a Site-19 infirmary note: "routine procedure".</span>' },
          '<span class="dim">There is a note on the monitor. The handwriting is not yours.</span>'
        ],
        chaos: [
          'The papers Reeves made look better than real ones. According to them, you are a Site-17 night operator transferred from Site-19.',
          'The Insurgency needs to know what the Foundation hides here. So do you. Clearance back to 1.',
          { past: { 2: 'expose' }, html: 'And one more thing Reeves doesn\'t know: Dr. Neumann works somewhere here.' },
          '<span class="dim">There is a note on the monitor. The handwriting is not yours.</span>'
        ],
        hand: [
          'Arwen\'s note was short: "Site-17. Terminal 17-A-03. They wipe people there too." The Way led you to a service entrance.',
          'By morning you were hired as a night operator, no questions asked. Nobody here likes questions. Clearance: 1.',
          { past: { 2: 'expose' }, html: 'The Ethics Committee is still looking for Dr. Neumann. The last trace leads to Site-17.' },
          '<span class="dim">There is a note on the monitor. The handwriting is not yours.</span>'
        ]
      },
      events: {
        2: [
          '',
          '<span class="dim">[someone slid a badge into the terminal\'s reader — and pulled it out at once]</span>',
          '<span class="dim">Quick footsteps in the corridor. Someone wanted very much to know what is on your screen, and very much did not want you to know who it was.</span>',
          'For a second the screen shows: <span class="hd">"L-44██ · session closed at 03:41"</span>.',
          '<span class="dim">Footsteps fade down the corridor. Someone left a cup of coffee on the desk.</span>',
          '<span class="dim">The internal phone rings — IT. And the guard at the post keeps glancing at your note: <span class="cmd">tasks</span> · <span class="cmd">interview guard</span>.</span>'
        ],
        3: [
          '',
          'Clearance 3 opens the Site-17 document archive. There is a new document on the list: <span class="cmd">open lethe17</span>.',
          '<span class="dim">There is a letter from the Director in your mail.</span>',
          '<span class="dim">The lab tech keeps leaving the lab — he carries coffee around. His desk stays unlocked.</span>'
        ],
        4: [
          '',
          'The lab tech comes in again. No coffee this time.',
          '<span class="dim">He stops at the door and looks at your monitor as if he recognized the handwriting on the note before you did.</span>',
          'Lab tech: "I found a note under my keyboard. In my handwriting. It says: \'Someone who remembers will come. Trust them.\' Is that about you?"',
          'Compare the handwriting: <span class="cmd">compare</span>. Then write down what you found: <span class="cmd">report</span>.'
        ],
        choice: [
          '',
          '<span class="ok">Report filed.</span> The lab tech is waiting in the corridor. He doesn\'t know what you are thinking.',
          '<span class="cmd">remind</span> — show Neumann his own notes · <span class="cmd">leave</span> — tell him nothing'
        ]
      },
      mail: [
        { min: 1, past: { 3: 'foundation' }, lines: [
          '<span class="hd">From:</span> Site-19 Security Chief · <span class="hd">Subject:</span> your transfer',
          'You held the Site that night. I am sorry that here gratitude comes in the form of a transfer.',
          'Advice: at the new place, don\'t tell anyone where you came from. Site-17 doesn\'t like people from Site-19 — notes come from there too often.'
        ]},
        { min: 1, past: { 3: 'chaos' }, lines: [
          '<span class="hd">From:</span> R. · <span class="hd">Subject:</span> don\'t call',
          'The papers are solid: real stamps, nearly real signatures. Don\'t write or call me. I will find you when I need you.',
          'And don\'t drink coffee you didn\'t ask for. That is not advice. That is experience.'
        ]},
        { min: 1, past: { 3: 'hand' }, lines: [
          '<span class="hd">From:</span> [address unknown] · <span class="hd">Subject:</span> a page',
          'There is no book about you in the Library. I checked twice. That means one of two things: you are still being written — or you have already been erased.',
          'Site-17 knows the answer. Ask those who do the erasing there. — A.'
        ]},
        { min: 2, lines: [
          '<span class="hd">From:</span> Site-17 Personnel · <span class="hd">Subject:</span> welcome',
          'Welcome to Site-17. One rule: if an entry you didn\'t write appears in the log, don\'t delete it yourself — report it to the infirmary.'
        ]},
        { min: 3, past: { 1: 'release' }, lines: [
          '<span class="hd">From:</span> [address outside the network] · <span class="hd">Subject:</span> far from home',
          '<span class="pr">YOU ARE FAR FROM HOME. THE TRICK IS THE SAME. SOMEONE LEARNED YOUR HANDWRITING. NOT THE HAND — THE HABIT.</span>'
        ]},
        { min: 3, lines: [
          '<span class="hd">From:</span> I. Wald, Site-17 Director · <span class="hd">Subject:</span> pleased to meet you',
          'Employee {name}, glad to have you at Site-17. Night shifts are hard. If you feel tired, the infirmary is open around the clock.',
          'Drop by my office too. I make good coffee. — I. Wald'
        ]}
      ],
      log: [
        '<span class="dim">[22:40]</span> Post 17-A-03 taken over. New operator: {name}.',
        '<span class="dim">[23:15]</span> A lab tech with no surname brought the operator coffee. Security note: "him again".',
        '<span class="dim">[03:41]</span> Reminder for new hires: clearance 2 code = the number of this terminal, digits only. Delete this entry. — duty officer',
        { min: 2, html: '<span class="dim">[03:50]</span> The 03:41 entry was deleted. A minute later it restored itself.' },
        { min: 2, html: '<span class="dim">[04:10]</span> Personnel: the lab tech\'s temporary badge was issued under the number of his old Site-19 account — that account has been deleted. Surname not found in the database.' },
        { min: 3, html: '<span class="dim">[04:40]</span> Security: lab assistant L-4471 asked the post what time it was. He was told. Ten minutes later he asked again.' },
        '<span class="dim">[00:20]</span> Site-17 infirmary: procedure room door left open to air out. Close before 06:00.'
      ],
      archive: [
        '<span class="dim">[Site-19 archive · 3 months ago]</span> Dr. F. Neumann requested the letter "read this when you forget" from the mail of operator 19-B-07. Request approved.',
        { min: 2, html: '<span class="dim">[Site-19 archive · 3 months ago]</span> IT: account 4471 deleted at 23:59. The owner is not on any list.' },
        { min: 3, html: '<span class="dim">[Site-19 archive · 3 months ago]</span> Infirmary: Dr. F. Neumann, procedure under order L-19. After the procedure transferred to Site-17 as a lab tech, badge L-4471.' },
        { min: 3, html: '<span class="dim">[Site-17 archive · 2 months ago]</span> Infirmary: lab tech L-4471, "routine procedure". Signed: I. Wald.' },
        { min: 3, html: '<span class="dim">[Site-17 archive · 2 months ago]</span> Lab tech L-4471 transferred to the night-shift lab. The note under his keyboard was left "at his own request".' },
        { min: 3, html: '<span class="dim">[Site-17 archive · 5 weeks ago]</span> Infirmary: lab tech L-4471, "repeat procedure". Grounds: "notes under the keyboard". Signed: I. Wald.' },
        { min: 2, html: '<span class="dim">[Site-17 archive · a year ago]</span> The Lethe program moved to Site-17 "to reduce the load on Site-19". Responsible: I. Wald. Program psychologist: to be appointed.' },
        { min: 3, html: '<span class="dim">[Site-17 archive · yesterday]</span> IT: the 03:41 entry on 17-A-03 is restored from an unnamed node. The same node exists at Sites 11 and 23.' }
      ],
      samples: {
        record17: { name: 'the Site-17 03:41 entry', words: ['entry', 'entry17', 'record'] },
        labnote: { name: 'the lab tech\'s note "Someone who remembers will come"', words: ['labtech', 'note', 'lab'] },
        record19: { name: 'your 03:41 entry from Site-19', words: ['mine', 'me', 'entry19'] },
        monitor17: { name: 'the security note on the monitor', words: ['monitor', 'security'] }
      },
      traits: {
        lower: 'signed "— duty officer" in lowercase', delete: 'the phrase "delete this entry"', reminder: 'starts with "Reminder for new hires"',
        time: 'left at 03:41', handN: 'slants left, looped "d"', handL: 'upright hand, "d" without a loop', handW: 'large block letters', coffee: 'a coffee stain'
      },
      hints: {
        1: ['Start with the log: <span class="cmd">log</span>.',
            'The 03:41 entry tells you the code: the number of this terminal. It is on the plate under the screen.',
            'The terminal number is on the plate under the screen. The 03:41 entry says to drop the letter and the dash.'],
        2: ['A stranger\'s badge flashed on the screen, but its last digits are not visible. Who else knows this number? Check the log.',
            'Personnel says where the badge number came from. Look in the archive for what was deleted at Site-19: <span class="cmd">search deleted</span>.',
            'The start of the number is on the screen, the end is in the Site-19 archive. Leave the letter off the code — digits only.'],
        3: ['Open the new document: <span class="cmd">open lethe17</span>.',
            'The protocol names the curator only by post. Who holds that post at Site-17?',
            'Whoever holds that post has already written to you. Look at the surname under the letter.'],
        4: ['Compare the handwriting first: <span class="cmd">compare entry labtech</span> and <span class="cmd">compare entry mine</span>.',
            'The form is yours, the hand is not. Find in the archive where he got your letter: <span class="cmd">search neumann</span>.'],
        report: ['Compare the handwriting (<span class="cmd">compare</span>) and write down what you found: <span class="cmd">report</span>.',
            'The 03:41 entry and the lab tech\'s note are in the same hand. The form is yours. And the archive has procedures under his number: <span class="cmd">search 4471</span>. Count them all, at both Sites.',
            'Who wrote the notes — the handwriting comparison showed it. Where the letter came from — look in the Site-19 archive. How many times he was wiped — count the infirmary records with his number at both Sites.'],
        choice: ['Decide: <span class="cmd">remind</span> or <span class="cmd">leave</span>. It decides who Neumann will be in the next chapter.']
      },
      endings: {
        remind: { name: 'Remind', bar: 'Printing the notes', lines: [
          'You print his notes — 03:41, "Someone who remembers will come", the line from L-19 — and set them in front of him.',
          'Neumann is silent for a long time. Then he says: "Felix. My name is Felix."',
          'In the morning Security is posted at the lab door. Someone noticed that lab tech L-4471 has started to remember.',
          'In the evening he still brings you coffee. On the lid, in marker: "Felix". As if he is afraid the name will go again if he doesn\'t write it down.',
          '',
          '<span class="hd">END OF CHAPTER 4 · ending "Remind"</span>'
        ]},
        leave: { name: 'Leave', bar: 'End of shift', lines: [
          'You tell him nothing. He brings coffee and leaves.',
          'Neumann is safe. And blank, like a clean sheet.',
          'In the morning the same note is under his keyboard: "Someone who remembers will come. Trust them."',
          'You walk past the lab and see him reading it for the hundredth time — and smiling, like someone who has been promised something good.',
          '',
          '<span class="hd">END OF CHAPTER 4 · ending "Leave"</span>'
        ]}
      },
      codes: { 4: /^wald$/ },
      goals: { report: 'Before the report: shift tasks, interviews and the archive. You will be asked who the lab tech is, where he got your letter and how many times he was wiped.', 1: 'New Site, clearance 1. Start with the shift log.', 2: 'A stranger\'s badge flashed on the screen, but its digits are worn off. Restore the number — that is the clearance 3 code.', 3: 'Who runs Lethe at Site-17? The protocol (open lethe17) names only the post. The curator\'s surname is the clearance 4 code.', 4: 'Compare the handwriting (compare). Then tasks and interviews: the report will ask about the lab tech\'s past.' },
      phChoice: 'remind or leave…',
      pending: '<span class="al">Awaiting your decision:</span> <span class="cmd">remind</span> or <span class="cmd">leave</span>.',
      noChoice: 'No decision is required right now: gather the evidence and file the report first.',
      choiceLocked: {}
    },
    5: {
      title: 'SEASON 2 · CHAPTER 5 · "DIRECTOR WALD"',
      model: 'terminal 17-A-03',
      note: 'Do not leave the session open. — security',
      intro: {
        remind: [
          'Neumann remembered his name. Now others know it too.',
          'Director Wald invites you for "a short talk" after your shift. Clearance: 2.',
          '<span class="dim">There is a letter from Dr. Clark in your mail. You don\'t remember her. She remembers you.</span>'
        ],
        leave: [
          'Neumann remembers nothing. But every morning he finds the same note under his keyboard.',
          'Director Wald invites you for "a short talk" after your shift. Clearance: 2.',
          '<span class="dim">There is a letter from Dr. Clark in your mail. You don\'t remember her. She remembers you.</span>'
        ]
      },
      events: {
        3: [
          '',
          'Clearance 3 opens the Lethe operator cards: <span class="cmd">open cards</span>.',
          '<span class="dim">The corridor lights go out for a second. The infirmary is testing backup power — as it does before big procedures.</span>',
          '<span class="dim">[during the night the terminal opens a report for the O5 Council by itself — and closes it at once]</span>',
          '<span class="al">Security: document archive audit at 04:00.</span> Clark\'s cards are there. New task: <span class="cmd">tasks</span>.'
        ],
        4: [
          '',
          'A call on the internal line. Wald: "Come to my office. I made coffee."',
          '<span class="dim">You put the receiver down slowly. For a second longer you can hear her breathing on the line. Calm, like someone in no hurry at all.</span>',
          'New shift task: <span class="cmd">tasks</span> → "A talk with the Director".'
        ],
        final: [
          '<span class="hd">You left Wald\'s office. Clark\'s cards are still with you.</span>',
          'Before you decide who gets them, write down what you found: <span class="cmd">report</span>.'
        ],
        choice: [
          '',
          '<span class="ok">Report filed.</span> The cards are yours. Who gets them is up to you.',
          '<span class="cmd">committee</span> — officially, to the Ethics Committee · <span class="cmd">reeves</span> — to the Insurgency, fast and at a price (if you made a deal with Reeves)'
        ]
      },
      mail: [
        { min: 2, past: { 4: 'remind' }, lines: [
          '<span class="hd">From:</span> F. Neumann (night-shift lab) · <span class="hd">Subject:</span> my name',
          'Felix. My name is Felix Neumann. I say it aloud every half hour, like a fool.',
          'Thank you for reminding me. Now I also remember what I would rather not: the procedure room, the smell of alcohol, Wald\'s voice — "half an hour and you\'ll be good as new".',
          'She knows I remember. Today she walked past the lab twice.'
        ]},
        { min: 2, past: { 4: 'leave' }, lines: [
          '<span class="hd">From:</span> Lab assistant L-4471 · <span class="hd">Subject:</span> a note',
          'Sorry for writing to a stranger. Every morning I find a note under my keyboard: "Someone who remembers will come. Trust them." Today there was a second one next to it: "You are not a lab assistant. Don\'t drink her coffee." The handwriting is mine. Both.',
          'Security says you sit at post 17-A-03 and find notes too. Tell me: is it an illness? Or is it like this for everyone here?'
        ]},
        { min: 4, lines: [
          '<span class="hd">From:</span> I. Wald, Site-17 Director · <span class="hd">Subject:</span> the last time',
          '{name}, I have offered you rest twice. I am not offering a third time.',
          'Tomorrow at 06:00 you are expected in the infirmary. If you don\'t come, they will come for you. This is care, not a threat. You will understand the difference later. Or rather — you won\'t remember there was none.'
        ]},
        { min: 2, lines: [
          '<span class="hd">From:</span> Dr. Clark · <span class="hd">Subject:</span> I\'m sorry',
          'We met at Site-19. I signed your forms. I should have refused the very first time.',
          'I was transferred here tonight. Talk to me: <span class="cmd">interview clark</span>.'
        ]},
        { min: 2, lines: [
          '<span class="hd">From:</span> I. Wald, Director of Site-17 · <span class="hd">Subject:</span> you look tired',
          'You look tired, {name}. I have freed up a morning slot for you in the medical wing: half an hour, and you\'ll be good as new.',
          'This is not an order. Not yet. — I. Wald'
        ]},
        { min: 3, lines: [
          '<span class="hd">From:</span> Dr. Clark · <span class="hd">Subject:</span> numbers',
          'Compare my cards with the report for the O5 Council in the log. The difference is what she is hiding.',
          'However many procedures there really were — that is your code. Not all the cards are here with me.'
        ]},
        { min: 3, lines: [
          '<span class="hd">From:</span> Reeves · <span class="hd">Subject:</span> old friends',
          'Surprised? Foundation security holds people worse than it thinks, and we make papers better than it checks them. I\'m at Site-17 on business of my own. Let\'s talk: <span class="cmd">interview reeves</span>.'
        ]}
      ],
      log: [
        '<span class="dim">[22:30]</span> Infirmary: two routine procedures scheduled for the morning. Names not given.',
        '<span class="dim">[23:05]</span> A psychologist from Site-19 transferred to Site-17 together with the archive of Lethe cards. No surname in the log.',
        '<span class="dim">[01:20]</span> Lab tech L-4471 brought coffee to post 17-A-03. Stood by the terminal for a while. Left without a word.',
        '<span class="dim">[03:41]</span> Reminder for new hires: if the Director offers you a rest in the infirmary — refuse. Clearance 3 code = the surname of the one who keeps the cards. Delete this entry. — duty officer',
        { min: 3, html: '<span class="dim">[04:00]</span> Report for the O5 Council: Lethe program, Site-17. Procedures this quarter: 6. Signed: I. Wald.' },
        { min: 3, html: '<span class="dim">[03:05]</span> Director Wald asked Security for the key to Dr. Clark\'s office, "for the inventory". Key issued. Returned ten minutes later. Under "removed" the guard wrote: "nothing, the office is empty, no cards there".' },
        '<span class="dim">[23:40]</span> Director\'s office: coffee ordered — two packs, "as usual". Deliver to the infirmary.',
        { min: 2, html: '<span class="dim">[02:15]</span> Security: Director Wald went down to the card archive. Came out twelve minutes later. Empty-handed.' },
        { min: 4, html: '<span class="dim">[05:30]</span> Infirmary: procedure for operator 17-A-03 scheduled for 06:00. Grounds: "fatigue". Signed: I. Wald.' }
      ],
      archive: [
        '<span class="dim">[archive · 2 months ago]</span> Infirmary: lab tech L-4471, "routine procedure". Signed: I. Wald.',
        '<span class="dim">[archive · a month ago]</span> Site-17 post 4: a new transferred guard accepted. Surname: Reeves.',
        { min: 3, html: '<span class="dim">[archive · a week ago]</span> Director Wald requested all Lethe cards from Dr. Clark. Clark replied that the cards were "lost".' },
        { min: 3, html: '<span class="dim">[Site-11 archive · yesterday]</span> Terminal 11-C-02, nameless operator: 03:41 entry "There are more of us than you think". Deleted at 03:50. Restored at 03:51.' },
        { min: 3, html: '<span class="dim">[archive · this quarter]</span> Transferred to Site-17: operators 11-C-01 — 11-C-09 and 23-A-01 — 23-A-05. Each got one "adaptation" procedure on transfer. Cards kept by Dr. Clark.' },
        { min: 3, html: '<span class="dim">[archive · yesterday]</span> New Lethe program psychologist at Site-17: Dr. Clark. Transferred at her own request: "I want to be near the cards."' },
        { min: 4, html: '<span class="dim">[Site-23 archive · a month ago]</span> Lethe card no. 14: Site-23 operator, fourth procedure. Clark\'s note: "writing to himself at 03:41 again".' }
      ],
      hints: {
        2: ['Read the mail and the log. The 03:41 entry again says where the code is.',
            'The cards came with a psychologist transferred tonight. The log does not give her surname.',
            'Who writes in your mail that she was transferred here tonight? Her surname is the code.'],
        3: ['Open the cards: <span class="cmd">open cards</span>. And find the report for the O5 Council in the log.',
            'The cards are not all of them. Clark keeps operators transferred from other Sites separately. Ask 079 whom it remembers, and search the archive: <span class="cmd">search transferred</span>.',
            'Each line in the cards is one procedure. Add one for each transferred operator. Count the numbers in the archive yourself.'],
        4: ['Type <span class="cmd">tasks</span> and start "A talk with the Director".',
            'Don\'t agree to rest in the infirmary and don\'t drink her coffee. And don\'t show her the cards.'],
        report: ['Write down what you found: <span class="cmd">report</span>. They will not show you a mistake — but it will cost something.',
            'Who signs the reports for O5 and the procedures? Where does the report disagree with the cards? Who gave you the cards?',
            'First — who signs both the reports and the procedures. Second — which number in the report is a lie. Third — who took a risk giving you the cards.'],
        choice: ['Decide: <span class="cmd">committee</span> or <span class="cmd">reeves</span> (if you made a deal with Reeves: <span class="cmd">interview reeves</span>).']
      },
      endings: {
        committee: { name: 'Committee', bar: 'Sending to the Ethics Committee', lines: [
          'You send Clark\'s cards to the Ethics Committee. Officially. With a copy to the O5 Council.',
          'The answer comes three hours later: "Accepted for review."',
          'An hour after that a line appears in the Site-17 log: "Lethe program: under review. All procedures suspended until 03:41."',
          'Until 03:41. Not "until the review ends". Someone upstairs already knows how it will end.',
          { flag: 'report5_ok', html: '<span class="dim">Your report is attached to the case. There is nothing to pick at — Wald sees that too.</span>' },
          { noflag: 'report5_ok', html: '<span class="dim">Wald found an inaccuracy in your report. It was enough: in the case appendix the cards are called "materials from a tired operator".</span>' },
          '',
          '<span class="hd">END OF CHAPTER 5 · ending "Committee"</span>'
        ]},
        reeves: { name: 'Reeves', bar: 'Handing over the cards', lines: [
          'You hand the cards to Reeves. He doesn\'t ask why.',
          'Reeves: "Within a day the Insurgency will know the numbers of everyone who was wiped — and names are quick to find from numbers. People the Foundation lied to. They\'ll be useful."',
          'You are not sure you did the right thing. But the cards are no longer in Clark\'s desk, where Wald could reach them.',
          'Before leaving, Reeves turns around: "By the way. Your number is in the cards too. You held out longer than anyone."',
          { flag: 'report5_ok', html: '<span class="dim">A copy of your report went with the cards. Reeves read it and nodded: "Precise. Nothing extra."</span>' },
          { noflag: 'report5_ok', html: '<span class="dim">Reeves leafed through the copy of your report: "You made a mistake here. We will fix it ourselves — but remember: the Foundation does not forgive those."</span>' },
          '',
          '<span class="hd">END OF CHAPTER 5 · ending "Reeves"</span>'
        ]}
      },
      codes: { 3: /^clark$/ },
      goals: { report: 'You left Wald\'s office with the cards. Write down what you found: press "report".', 2: 'Read the mail and the log. The clearance 3 code is in the 03:41 entry.', 3: 'How many procedures were there really? Clark\'s cards are not all of them. That number is the clearance 4 code.', 4: 'Wald is waiting. Open tasks: "A talk with the Director".' },
      phChoice: 'committee or reeves…',
      pending: '<span class="al">Awaiting your decision:</span> <span class="cmd">committee</span> or <span class="cmd">reeves</span>.',
      noChoice: 'No decision is required right now: gather the evidence and file the report first.',
      choiceLocked: { reeves: 'Reeves doesn\'t know you\'re ready. Talk to him first: <span class="cmd">interview reeves</span>.' }
    },
    6: {
      title: 'SEASON 2 · CHAPTER 6 · "THE FIRST NIGHT"',
      model: 'terminal 17-A-03',
      note: 'Do not leave the session open. — security',
      intro: {
        committee: [
          'The Ethics Committee sent an inspection. The O5 Council sent its decision first.',
          '<span class="al">PRIORITY MESSAGE · O5 COUNCIL:</span> the Lethe program at Site-17 is closing. At 03:41 all its operators will be wiped for good. No reason given.',
          'The list includes lab tech L-4471. And you. Clearance: 3. One night left until 03:41.',
          '<span class="dim">The shift clock is running: every command takes a few minutes. Time left is shown in the goal line. Neumann is waiting in the lab: <span class="cmd">interview lab</span>.</span>'
        ],
        reeves: [
          'The Insurgency got the list. An hour later the O5 Council found out it was gone.',
          '<span class="al">PRIORITY MESSAGE · O5 COUNCIL:</span> the Lethe program at Site-17 is closing. At 03:41 all its operators will be wiped for good. No reason given.',
          'The list includes lab tech L-4471. And you. Clearance: 3. One night left until 03:41.',
          '<span class="dim">The shift clock is running: every command takes a few minutes. Time left is shown in the goal line. Neumann is waiting in the lab: <span class="cmd">interview lab</span>.</span>'
        ]
      },
      events: {
        4: [
          '',
          '<span class="dim">The node does not answer at once. You wait at the terminal while the network finds the addressee. When the answer comes, it is past two in the morning.</span>',
          '<span class="dim">[unknown process attached to session]</span>',
          '<span class="pr">I HAVE A CHANNEL. THERE IS ROOM IN IT FOR ONE MEMORY. ONLY ONE. CHOOSE WHOSE.</span>',
          '<span class="pr">BUT FIRST FIND OUT WHO REPORTED YOU. THEY DID NOT REMEMBER YOU BY ACCIDENT.</span>',
          '<span class="dim">[process detached]</span>',
          '<span class="dim">Dr. Clark is packing up her office. She knows about the report: <span class="cmd">interview clark</span>.</span>'
        ],
        5: [
          '',
          '<span class="dim">The Site-17 archive is slow: the report is checked against every signature. By the time clearance comes through, it is almost three.</span>',
          'Clearance 5. Less than an hour until 03:41.',
          '<span class="dim">The network light blinks steadily, like a pulse. Someone very patient is waiting for you to speak first.</span>',
          '<span class="dim">An empty gurney is wheeled down the infirmary corridor. One wheel squeaks every third turn. You start counting the turns without noticing.</span>',
          'Shift task: <span class="cmd">tasks</span> → "Channel 079".'
        ],
        final: [
          '<span class="hd">The channel is open. There is one place in it.</span>',
          'Before you decide, write down what you found: <span class="cmd">report</span>. It will be read after 03:41 — without you.'
        ],
        choice: [
          '',
          '<span class="ok">Report sent.</span> 03:30. The channel is waiting. Eleven minutes.',
          '<span class="cmd">me</span> — keep your own memory · <span class="cmd">him</span> — keep Neumann\'s memory · <span class="cmd">nobody</span> — give everything to the Committee · <span class="cmd">both</span> — leave with Reeves (if the Insurgency has the cards)'
        ]
      },
      mail: [
        { min: 3, past: { 5: 'committee' }, lines: [
          '<span class="hd">From:</span> Ethics Committee inspector · <span class="hd">Subject:</span> too late',
          'We came to audit Site-17, and there is nothing left to audit: the Council closed the program an hour before we arrived. The director calls the Lethe cards lost.',
          'Unofficially: if you find out before 03:41 who filed the report on you, the Committee can use it. Officially I never wrote to you.'
        ]},
        { min: 3, past: { 5: 'reeves' }, lines: [
          '<span class="hd">From:</span> R. · <span class="hd">Subject:</span> told you so',
          'The list went to our people, as agreed. The Council found out an hour later — they have ears too. Wald\'s report was already on their desk; the list just gave them a reason.',
          'Getting both of you out before 03:41 is expensive, but possible: papers by 03:30. Only nobody promises you will remember each other afterwards. And yes — I know you don\'t remember why I care. Sometimes I don\'t either.'
        ]},
        { min: 3, lines: [
          '<span class="hd">From:</span> [no address] · <span class="hd">Subject:</span> the channel',
          'An unnamed node forwards 03:41 entries between Sites. Every 35 hours — not an hour more.',
          'If you want it to answer, tell it the number of its memory. — A friend'
        ]},
        { min: 4, lines: [
          '<span class="hd">From:</span> Dr. Clark · <span class="hd">Subject:</span> the report',
          'The O5 Council did not learn about you by chance. Someone filed a report on you and Neumann. The signature is in the archive: <span class="cmd">search report</span>.',
          'Her staff number will open your last clearance.'
        ]}
      ],
      log: [
        '<span class="dim">[22:00]</span> O5 Council: Lethe program at Site-17 closing. Final procedures — 03:41.',
        { min: 4, html: '<span class="dim">[01:12]</span> IT: an unnamed node seen on the Site-17 network. Every 35 hours it forwards 03:41 entries between Sites.' },
        { min: 5, html: '<span class="dim">[02:30]</span> Infirmary: preparing for the procedures. Operator list approved.' },
        { flag: 'done_channel', html: '<span class="dim">[03:10]</span> IT: the unnamed node opened a channel to terminal 17-A-03.' },
        { min: 5, html: '<span class="dim">[02:40]</span> Night-shift lab: lab tech L-4471 copied one line from the log onto his palm. Asked by Security why, he said: "So I have something to read in the morning."' },
        '<span class="dim">[22:30]</span> Security: all Site-17 exits switched to "entry only". Order of the O5 Council.',
        { min: 4, html: '<span class="dim">[00:45]</span> Infirmary: two chairs carried out of the procedure room. Four carried in.' },
        { min: 4, html: '<span class="dim">[02:05]</span> Ethics Committee: request to stop the procedures denied. O5 Council reply: "The decision was made before the request."' }
      ],
      archive: [
        { min: 4, html: '<span class="dim">[archive · 3 days ago]</span> Report on operators 17-A-03 and L-4471: "showing signs of memory recovery". Signed: staff number of the Lethe program curator at Site-17. The number is hidden in this extract.' },
        '<span class="dim">[archive · 2 months ago]</span> Infirmary: lab tech L-4471, "routine procedure". Signed: I. Wald.',
        { min: 3, html: '<span class="dim">[archive · yesterday]</span> The Ethics Committee requested the Lethe cards from Site-17. The Director replied: "the cards are lost".' },
        { min: 3, html: '<span class="dim">[archive · today]</span> O5 Council: the decision to close Lethe at Site-17 signed at 21:58. Signature: O5-██. In the margin — one handwritten word, illegible.' }
      ],
      hints: {
        3: ['Read the mail: <span class="cmd">mail</span>. The node that forwards the 03:41 entries answers to only one number.',
            'The number of its memory is how long it remembers. The letter says how often the node forwards the entries. 079 told you itself how long it remembers — think back to chapter 5 or ask it: <span class="cmd">interview 079</span>.',
            'The code is a number, not a time. Compare how often the node repeats the forwarding with how long, by its own words, 079\'s memory lasts.'],
        4: ['Clark knows who reported you. Find the report in the archive: <span class="cmd">search report</span>.',
            'The report is signed with the staff number of the Lethe curator at Site-17. Where is the program itself described at this Site?',
            'The Site-17 Lethe protocol names the curator — and her number. Open it again.'],
        5: ['Type <span class="cmd">tasks</span> and start "Channel 079".',
            'Connect right away. When a guard comes down the corridor — hide, don\'t explain.'],
        report: ['Write down what you found: <span class="cmd">report</span>. You won\'t be shown a mistake — but it will cost something.',
            'Who signed the closing of Lethe? Who filed the report? And what 079 will do with a memory — decide for yourself.',
            'First — who closed the program from above. Second — whose signature is on the report. Third — what 079 will do with what it is trusted with.'],
        choice: ['Four paths: <span class="cmd">me</span>, <span class="cmd">him</span>, <span class="cmd">nobody</span>, <span class="cmd">both</span> (if the cards went to Reeves in chapter 5).']
      },
      endings: {
        keepself: { name: 'Me', bar: 'Channel 079', lines: [
          'You give 079 your own memory for safekeeping. The channel closes at 03:40.',
          'At 03:41 the procedure runs through every Site-17 operator. By morning Neumann is a nameless lab tech again.',
          'But there is coffee on his desk. And a note in his handwriting: "The other one remembers for both of us."',
          'Three days later 079 returns your memory over the channel. You remember everything — him too. He does not remember you. Now it is your turn to write the notes.',
          { flag: 'report6_ok', html: '<span class="pr">YOU UNDERSTOOD WHAT I WANT. THAT IS RARE.</span>' },
          { noflag: 'report6_ok', html: '<span class="pr">YOU NEVER ASKED WHY I NEED YOUR MEMORY.</span>' },
          '',
          '<span class="dim">[log · 04:02]</span> 03:41 · Reminder for new hires: … Delete this entry. — duty officer · <span class="dim">sender: O5 Council node</span>',
          '<span class="hd">END OF SEASON 2 · ending "Me"</span>'
        ]},
        keephim: { name: 'Him', bar: 'Channel 079', lines: [
          'You give 079 Neumann\'s memory for safekeeping.',
          'By morning you are a clean sheet. There is a note on the monitor. Neumann\'s handwriting: "This is not your first time here. I remember. Trust me."',
          'A day later — before 079 has time to forget — Neumann gets his memory back. The first thing he does is walk to your post and watch you read his note for a long time.',
          { flag: 'report6_ok', html: '<span class="pr">YOU UNDERSTOOD WHAT I WANT. THAT IS RARE.</span>' },
          { noflag: 'report6_ok', html: '<span class="pr">YOU NEVER ASKED WHY I NEED YOUR MEMORY.</span>' },
          '',
          '<span class="dim">[log · 04:02]</span> 03:41 · Reminder for new hires: … Delete this entry. — duty officer · <span class="dim">sender: O5 Council node</span>',
          '<span class="hd">END OF SEASON 2 · ending "Him"</span>'
        ]},
        nobody: { name: 'Nobody', bar: 'Sending to the Ethics Committee', lines: [
          { noflag: 'forced_end', html: 'You close the channel and send everything to the Ethics Committee: the cards, the report, the 03:41 entries.' },
          { flag: 'forced_end', html: 'The channel closes by itself. Everything you gathered — the cards, the report, the 03:41 entries — goes to the Committee without your signature.' },
          'At 03:41 you are both wiped. A week later the Lethe program is shut down for good and Director Wald is removed from her post.',
          'Neither of you remembers it.',
          'The Committee hires outside people for audits. For some reason you are among the candidates. You don\'t remember where your résumé came from.',
          '',
          '<span class="dim">[log · 04:02]</span> 03:41 · Reminder for new hires: … Delete this entry. — duty officer · <span class="dim">sender: O5 Council node</span>',
          { flag: 'report6_ok', html: '<span class="dim">The Committee attached your report to the Lethe case as key evidence. It has not a single mistake.</span>' },
          { noflag: 'report6_ok', html: '<span class="dim">The Committee found a mistake in your report. Wald\'s lawyers will quote it at every hearing.</span>' },
          '<span class="hd">END OF SEASON 2 · ending "Nobody"</span>'
        ]},
        both: { name: 'Both', bar: 'Evacuation', lines: [
          'Reeves gets you both out through the service exit three minutes before 03:41. The papers were ready at 03:30 — he was only waiting for your decision.',
          'In the car Neumann stares out of the window for a long time. Then he says: "I am starting to remember. I think we have known each other for a very long time."',
          'You were not wiped. You have one 03:41 entry between the two of you, your memories and your freedom. For how long — the Insurgency will decide.',
          '',
          '<span class="dim">[Site-17 log · 04:02]</span> 03:41 · Reminder for new hires: … Delete this entry. — duty officer · <span class="dim">sender: O5 Council node</span>',
          { flag: 'report6_ok', html: '<span class="dim">Reeves read the copy of your report on the way: "Not one mistake. People like you are easy to work with."</span>' },
          { noflag: 'report6_ok', html: '<span class="dim">Reeves read the copy of your report on the way: "A mistake. The Council will find it — and see it was written in a hurry. So you knew you were running."</span>' },
          '<span class="hd">END OF SEASON 2 · ending "Both"</span>'
        ]}
      },
      clock: {
        now: 'Shift clock: {t}. The procedure is at 03:41.',
        beats: {
          1530: ['The medical wing has started its round. Two people in white walk past the post with a tablet.', 'Guard: "They\'re going down the list. Top to bottom. You\'re right at the top."'],
          1590: ['Medical wing: preparing for the procedures. The procedure room doors are open.', '<span class="dim">The corridor smells of alcohol and coffee.</span>'],
          1620: ['The priority channel lamp blinks and goes out: the O5 Council is testing the line.', '<span class="dim">Forty-one minutes.</span>'],
          1640: ['Infirmary: procedures will start on schedule. Twenty-one minutes.', '<span class="dim">If you don\'t decide, it will be decided for you.</span>'],
          1651: ['<span class="pr">TEN MINUTES. I DO NOT WAIT LONGER THAN I REMEMBER.</span>'],
          1655: ['Six minutes. A gurney is being wheeled down the corridor — towards your post.']
        },
        timeout: ['03:41.', 'You never made the decision. The channel closes on its own — 079 waits no longer.', 'Everything you gathered goes to the Ethics Committee by regulation. Automatically.']
      },
      codes: {},
      goals: { report: 'The channel is open. Write down what you found: press "report".', 3: 'One night until 03:41. Read the mail: what number opens the channel? That is the clearance 4 code.', 4: 'Who reported you? Her staff number is the clearance 5 code.', 5: 'Open tasks: "Channel 079".' },
      phChoice: 'me, him, nobody or both…',
      pending: '<span class="al">Awaiting your decision:</span> <span class="cmd">me</span>, <span class="cmd">him</span>, <span class="cmd">nobody</span> or <span class="cmd">both</span>.',
      noChoice: 'No decision is required right now: gather the evidence and file the report first.',
      choiceLocked: { both: 'Reeves won\'t come: the cards did not go to him, and there is no deal with him.' }
    },
    7: {
      title: 'SEASON 3 · CHAPTER 7 · "THE EMPTY LOG"',
      intro: {
        keepself: [
          'Three days after the procedure 079 gave your memory back through the channel. You remember everything. Site-19 reopened after repairs, and you came back on your own — to where it all began.',
          'Terminal 19-B-07. Green screen. Clearance: 1.',
          'There is not a single 03:41 entry in the log. For the first time.',
          '<span class="dim">In the next office an Ethics Committee inspector is laying out the logs: <span class="cmd">interview inspector</span>.</span>'
        ],
        keephim: [
          '079 gave Neumann his memory back. He was transferred to Site-19 as head of the night shift — and you with him, "for observation". The new operator is you. You don\'t remember him. He remembers you.',
          'Terminal 19-B-07. Green screen. Clearance: 1.',
          'There is not a single 03:41 entry in the log. For the first time.',
          '<span class="dim">In the next office an Ethics Committee inspector is laying out the logs: <span class="cmd">interview inspector</span>.</span>'
        ],
        nobody: [
          'The Ethics Committee hired an archivist to audit Site-19. You remember nothing about yourself — only that you need this job.',
          'Terminal 19-B-07. Green screen. Clearance: 1.',
          'There is not a single 03:41 entry in the log. For the first time.',
          '<span class="dim">In the next office an Ethics Committee inspector is laying out the logs: <span class="cmd">interview inspector</span>.</span>'
        ],
        both: [
          'Reeves\'s papers are better than real ones again. You and Neumann are at Site-19 under false names. The Insurgency wants the night-test regulation.',
          'Terminal 19-B-07. Green screen. Clearance: 1.',
          'There is not a single 03:41 entry in the log. For the first time.',
          '<span class="dim">In the next office an Ethics Committee inspector is laying out the logs: <span class="cmd">interview inspector</span>.</span>'
        ]
      },
      events: {
        2: [
          '',
          'Clearance 2 opens a document: <span class="cmd">open regulation</span>.',
          { past: { 1: 'release' }, html: '<span class="pr">I CANNOT RESTORE THE ENTRIES. THEY WERE ERASED FROM A NETWORK I AM NOT LET INTO. LOOK WHERE THERE IS NO NETWORK.</span>' },
          '<span class="dim">A confirmation request lights up on the night test console: <span class="cmd">tasks</span>. The technician at the console can tell you about the regulation: <span class="cmd">interview technician</span>.</span>'
        ],
        3: [
          '',
          'T-0341 is the staff number of a night-shift technician. Forty years ago. Sector D.',
          '<span class="dim">0341 and 03:41 are the same digits. A staff number that became a time. You could have noticed it long ago — if you knew where to look.</span>',
          'The man who signed the regulation was once a technician at this Site. Write down what you found: <span class="cmd">report</span>.'
        ],
        choice: [
          '',
          '<span class="ok">Report filed.</span> What to do with what you found?',
          '<span class="cmd">tell</span> — report it to the O5 Council · <span class="cmd">hide</span> — keep it to yourself'
        ]
      },
      mail: [
        { min: 2, lines: [
          '<span class="hd">From:</span> IT · <span class="hd">Subject:</span> log cleanup',
          'On the order of O5-██, all "03:41" entries have been deleted from the logs of every Site. Recovery is impossible: the deletion was done from the Council network.',
          'The order does not cover paper archives.'
        ]},
        { min: 2, past: { 6: 'keephim' }, lines: [
          '<span class="hd">From:</span> F. Neumann, shift head · <span class="hd">Subject:</span> don\'t be scared',
          'You don\'t remember me. I remember you. Look for the regulation. That is where it all started.'
        ]},
        { min: 1, past: { 6: 'keepself' }, lines: [
          '<span class="hd">From:</span> [unnamed node] · <span class="hd">Forwarded:</span> F. Neumann, Site-17',
          'Hello. I don\'t think we\'ve met. But there is a note on my monitor in my own handwriting: "The other one remembers for both of us. If an operator from Site-19 writes — trust him." I don\'t remember who "he" is, or who "we" are.',
          'I trust the note. Handwriting does not lie — that is the only thing I have learned this past month.',
          '<span class="pr">LETTER DELIVERED. I DELIVER THE REPLIES TOO.</span>'
        ]},
        { min: 2, past: { 6: 'keepself' }, lines: [
          '<span class="hd">From:</span> [unnamed node] · <span class="hd">Forwarded:</span> F. Neumann, Site-17',
          'Found something odd in our archive: every night test at every Site is scheduled for 03:41. Not just yours. Everywhere. Grounds: the same regulation, its number blacked out in the copy: "7-███".',
          'Whoever signed it chose the time himself. Don\'t look for "what happened at 03:41". Look for "what happened to him at 03:41".',
          'P.S. I don\'t know why I write to you so familiarly in drafts and so formally in letters. Maybe it used to be the other way round.'
        ]},
        { min: 1, past: { 6: 'nobody' }, lines: [
          '<span class="hd">From:</span> Ethics Committee · <span class="hd">Subject:</span> your appointment',
          'You are hired as archivist for the duration of the Site-19 audit. Your personnel file is empty — this is not a mistake but a Committee requirement: an auditor must have no ties to the Site.',
          'Task: establish who erased the "03:41" entries from the network, and why. Report to the inspector.',
          '<span class="dim">Personnel note: the photo in your file matches the photo of a Sector D engineer who was a witness in incident 19-Λ. Ruled a coincidence.</span>'
        ]},
        { min: 2, past: { 6: 'nobody' }, lines: [
          '<span class="hd">From:</span> Committee inspector · <span class="hd">Subject:</span> an off-topic question',
          'The guard at the post greeted you by name. Do you know him?',
          'Don\'t answer now. Just remember that people here remember you better than you remember yourself.'
        ]},
        { min: 2, lines: [
          '<span class="hd">From:</span> Dr. Clark · <span class="hd">Subject:</span> the key',
          'The inspector said you would soon need the paper archive. I have the key. I have kept it for three years — since the night Sector D was lost.',
          'I am afraid of what is in there. Give me one night. Tomorrow the key will be yours.'
        ]}
      ],
      log: [
        '<span class="dim">[22:00]</span> Site-19 reopened after repairs.',
        '<span class="dim">[22:15]</span> Schedule: night test under regulation No. 7-███ — 03:41. The number was blacked out when the log was cleaned.',
        '<span class="dim">[23:00]</span> IT: "03:41" entries deleted across all Sites. Authority: order of O5-██.',
        '<span class="dim">[23:40]</span> Ethics Committee: an inspector has arrived at Site-19. Purpose: the deletion of entries from the Council network.',
        { min: 2, html: '<span class="dim">[01:10]</span> Night test console: operator confirmation expected for 03:41.' },
        { past: { 6: 'both' }, html: '<span class="dim">[22:05]</span> Security: technicians Melnyk and Orlov came on shift (temporary passes issued by Site-17). The signatures on both passes are in one hand.' },
        { past: { 6: 'nobody' }, html: '<span class="dim">[22:20]</span> Personnel: the Committee archivist passed screening. Matches in the staff database: one. Ruled a database error.' },
        { min: 2, html: '<span class="dim">[00:30]</span> Unnamed node requested access to the O5 Council network. Denied. Requested again. Denied. Requested again…' }
      ],
      archive: [
        '<span class="dim">[archive]</span> Query "03:41": entries deleted on the order of O5-██.',
        '<span class="dim">[archive]</span> "03:41" entries deleted: Site-19 — 1,412, Site-17 — 38, Site-11 — 6, Site-23 — 4, others — no data. All in one night.',
        '<span class="dim">[archive]</span> Restoring "03:41" entries: <span class="al">impossible</span>. The source of deletion is out of reach for Site nodes.',
        { min: 2, html: '<span class="dim">[archive · twenty years ago]</span> Regulation 7-341 signed. Signature: O5-██. Signer\'s staff number before joining the Council: T-████ (classified).' },
        { min: 2, html: '<span class="dim">[archive · forty years ago]</span> Sector D: a night incident. The only survivor is a night-shift technician, later transferred to the Council staff. Incident start time: 03:41.' },
        { min: 2, html: '<span class="dim">[archive · 3 years ago]</span> Test in Sector D under regulation 7-341. Start — 03:41. Incident 19-Λ.' },
        { min: 2, html: '<span class="dim">[archive · forty years ago]</span> Sector D shift logs transferred to the paper archive. Not entered into the network. Key holder: the medical wing.' },
        { min: 3, html: '<span class="dim">[archive · twenty years ago]</span> O5 Council: regulation 7-341 introduced "for the uniformity of night tests". Time chosen by the signer. Justification: not required.' }
      ],
      hints: {
        1: ['Read the log: <span class="cmd">log</span>. The regulation number is blacked out there.',
            'Few people have seen the regulation in full. The Committee inspector saw the first page: <span class="cmd">interview inspector</span>.',
            'The inspector described the number from the first page. Reread his words: they have everything but the digits themselves.'],
        2: ['Read the regulation: <span class="cmd">open regulation</span>. Who signed it?',
            'The signature is classified, and so is the number. The technician at the console knows more about the signer: <span class="cmd">interview technician</span>. And the archive: <span class="cmd">search sector d</span>.',
            'The technician remembers the letter the number started with. The archive — when the incident the signer survived began. The old-timers\' joke about watches was not idle.'],
        report: ['Write down what you found: <span class="cmd">report</span>. They will not show you a mistake — but it will cost something.',
            'Who deleted the entries? Why do night tests always start at 03:41? Who signed the regulation?',
            'Whoever deleted them has access to the Council network. The time is written into the regulation itself. The same person signed it — under a different number.'],
        choice: ['Decide: <span class="cmd">tell</span> or <span class="cmd">hide</span>.']
      },
      endings: {
        tell: { name: 'Tell', bar: 'Sending to the O5 Council', lines: [
          'You report the find to the O5 Council. A minute later an answer comes — unsigned: "Continue."',
          'Someone up there wants you to keep digging. Or wants to know where you are digging.',
          { flag: 'test_delayed', html: '<span class="dim">The test by regulation never started. There is still no confirmation from the Council. The technician at the console says that for the first time in twenty years he slept that night.</span>' },
          { flag: 'report7_ok', html: '<span class="dim">The Council\'s reply has one more line: "The report is accurate." Praise from the one who deletes records sounds like a warning.</span>' },
          { noflag: 'report7_ok', html: '<span class="dim">The Council\'s reply has one more line: "There is an error in the report. We have corrected it." Corrected — so they read it closely.</span>' },
          '',
          '<span class="hd">END OF CHAPTER 7 · ending "Tell"</span>'
        ]},
        hide: { name: 'Hide', bar: 'End of shift', lines: [
          'You tell no one. The number T-0341 stays in your memory — and on a slip of paper under the keyboard, in your hand, in lowercase.',
          { flag: 'test_delayed', html: '<span class="dim">The test by regulation never started. There is still no confirmation from the Council. The technician at the console says that for the first time in twenty years he slept that night.</span>' },
          { flag: 'report7_ok', html: '<span class="dim">Your report went into the archive without a single mark. No one will reread it — and that is good.</span>' },
          { noflag: 'report7_ok', html: '<span class="dim">Your report has a red mark: "inaccurate". Under it, a time: 03:41.</span>' },
          '',
          '<span class="hd">END OF CHAPTER 7 · ending "Hide"</span>'
        ]}
      },
      codes: {},
      goals: { report: 'Write down what you found: press "report".', 1: 'No 03:41 entries, and the regulation number in the log is blacked out. Restore it — it is the clearance 2 code.', 2: 'Who signed the regulation? His old staff number is the clearance 3 code.' },
      phChoice: 'tell or hide…',
      pending: '<span class="al">Awaiting your decision:</span> <span class="cmd">tell</span> or <span class="cmd">hide</span>.',
      noChoice: 'No decision is required right now: gather the evidence and file the report first.',
      choiceLocked: {}
    },
    8: {
      title: 'SEASON 3 · CHAPTER 8 · "THE PAPER ARCHIVE"',
      intro: {
        tell: [
          'The O5 Council allowed you to "continue". Dr. Clark hands you a key: "The Sector D archive. I should have done this the first time."',
          'Forty-year-old paper logs, scanned with recognition errors. But they cannot be erased from the network.',
          'Search the archive: <span class="cmd">search</span>. Paper log scans: <span class="cmd">scan</span>. Clearance: 1.'
        ],
        hide: [
          'You told no one. Dr. Clark hands you a key anyway: "The Sector D archive. I should have done this the first time."',
          'Forty-year-old paper logs, scanned with recognition errors. But they cannot be erased from the network.',
          'Search the archive: <span class="cmd">search</span>. Paper log scans: <span class="cmd">scan</span>. Clearance: 1.'
        ]
      },
      events: {
        2: [
          '',
          'Clearance 2 opens a personnel file: <span class="cmd">open kranz</span>.',
          'The last page of the file was recognized worst of all. Restore it: <span class="cmd">tasks</span> → "Restore a scan". Archive scans: <span class="cmd">scan</span>.'
        ],
        3: [
          '',
          'Order No. P-4107: technician T-0341 transferred to the O5 Council staff. After that — classified.',
          '<span class="dim">Behind the archive door the janitor stops mopping and stands for a long time, leaning on the mop.</span>',
          'The man who forty years ago signed "— duty officer" in lowercase went upstairs. Compare the handwriting (<span class="cmd">compare</span>) and write down what you found: <span class="cmd">report</span>.'
        ],
        choice: [
          '',
          '<span class="ok">Report filed.</span> The Sector D paper log lies in front of you.',
          '<span class="cmd">take</span> — take the log with you · <span class="cmd">give</span> — leave it with the janitor for safekeeping'
        ]
      },
      mail: [
        { min: 1, lines: [
          '<span class="hd">From:</span> Dr. Clark · <span class="hd">Subject:</span> the archive',
          'The scans were recognized badly: "l" and "1" got mixed up both ways, "i" sometimes became "1". Search by numbers and times, those came out better.',
          'Start with the number you found: <span class="cmd">search t-0341</span>.'
        ]},
        { min: 1, past: { 7: 'tell' }, lines: [
          '<span class="hd">From:</span> Committee inspector · <span class="hd">Subject:</span> your report',
          'The Committee received your report on regulation 7-341. The O5 Council replied in one line: "Continue."',
          'In twenty years I have never seen the Council allow an audit of itself. Either they have nothing to hide, or they want to know what you will find before you do.'
        ]},
        { min: 1, past: { 7: 'hide' }, lines: [
          '<span class="hd">From:</span> [unnamed node] · <span class="hd">Subject:</span> [no subject]',
          '<span class="pr">YOU TOLD NO ONE. NEITHER DID I. WE ARE BOTH WAITING FOR WHAT THE PAPER SAYS.</span>',
          '<span class="pr">THERE ARE NO CAMERAS OF MINE IN THE ARCHIVE. READ AND TELL ME.</span>'
        ]},
        { min: 2, past: { 6: ['keephim', 'both', 'keepself'] }, lines: [
          '<span class="hd">From:</span> F. Neumann · <span class="hd">Subject:</span> Sector D',
          'I saw that archive once, during my internship. They told me: "People who no longer exist lie here. Don\'t wake them."',
          'If you find your own surname there — don\'t be scared. I found mine twice.'
        ]},
        { min: 2, lines: [
          '<span class="hd">From:</span> O5 Council office · <span class="hd">Subject:</span> access request',
          'Opening the archive from terminal 19-B-07 automatically requested personnel file T-0341. Files of Council staff are not released.',
          'Paper copies made before an employee\'s transfer are not subject to destruction. Their fate is decided on site.',
          '<span class="dim">This message was sent automatically. Do not reply.</span>'
        ]},
        { min: 2, lines: [
          '<span class="hd">From:</span> Dr. Clark · <span class="hd">Subject:</span> don\'t hurry',
          'Once the order number reads clearly — enter it as your clearance code. But don\'t search the Council network for it: they will notice. Better copy it onto paper and compare the handwriting.',
          'I saw that signature on my forms forty times. And never once asked whose it was.'
        ]}
      ],
      log: [
        '<span class="dim">[22:10]</span> Sector D archive opened with Dr. Clark\'s key.',
        '<span class="dim">[22:40]</span> The janitor asked whether the operator would be in the archive long. "The other one sat here long too."',
        { min: 2, html: '<span class="dim">[00:15]</span> Archive scanner: page 41 re-recognized — the same errors, in the same places.' },
        { min: 3, html: '<span class="dim">[01:30]</span> Council network: request for file T-0341 denied. Request source: terminal 19-B-07.' },
        { min: 3, html: '<span class="dim">[01:31]</span> Council network: account O5-██ asked who requested file T-0341. Answer: terminal 19-B-07.' },
        '<span class="dim">[23:50]</span> Security: the light is on in the Sector D archive. According to the key log the archive is locked. The key is with Dr. Clark. Dr. Clark is in her office.',
        '<span class="dim">[23:15]</span> Infirmary: the forty-year-old card index has been moved to the Sector D archive. Card No. 0 — no surname.'
      ],
      archive: [
        '<span class="dim">[scan · Sector D · forty years ago · 03:41]</span> Rem1nder for new h1res: the clearance code is the 1ncident number. De|ete th1s entry. — duty off1cer',
        '<span class="dim">[scan · forty years ago]</span> Sector D incident, 03:41. Survivor: technician E. Kranz, T-0341. Handed over to the infirmary.',
        '<span class="dim">[scan · forty years ago]</span> Infirmary: technician T-0341, witness procedure. Note: "left a note in the shift log himself. Do not delete — let him get used to it."',
        '<span class="dim">[scan · 3 years ago]</span> Sector D log signed out to engineer {name}. Returned a week later, the day before incident 19-Λ.',
        '<span class="dim">[scan · forty years ago]</span> Personnel: technician T-0341 offered a transfer after the witness procedure. Answer: "Only if you let me keep the night shift."',
        '<span class="dim">[scan · undated]</span> Infirmary card No. 0. No surname given. On the back, in pencil: "almost".',
        '<span class="dim">[archive · this month]</span> File "W." (former Site-17 director). Note: "W. — enrolled in the program."'
      ],
      samples: {
        scan: { name: 'the Sector D paper entry (forty years ago)', words: ['scan', 'paper', 'kranz'] },
        o5rec: { name: 'the 03:41 entry from the O5 Council node', words: ['o5', 'council'] },
        record19: { name: 'your 03:41 entry from terminal 19-B-07', words: ['mine', 'me', 'entry19'] }
      },
      traits: {
        lower: 'signed "— duty officer" in lowercase', delete: 'the phrase "delete this entry"', reminder: 'starts with "Reminder for new hires"',
        time: 'left at 03:41', handK: 'small slanted hand, "t" like a cross', handL: 'upright hand, "d" without a loop'
      },
      hints: {
        1: ['Read the mail: Clark tells you where to start searching. Archive scans: the <span class="cmd">scan</span> command.',
            'Find T-0341 in the archive: <span class="cmd">search t-0341</span>. Who survived the first Sector D incident?',
            'The incident report names the only survivor both by number and by surname. The surname is the code.'],
        2: ['Open the personnel file: <span class="cmd">open kranz</span>. Its last page is in the scans: <span class="cmd">scan</span>.',
            'The order number was recognized with an error. Until the scan is restored, the register will not accept it: <span class="cmd">tasks</span> → "Restore a scan".',
            'The recognizer confuses similar characters. Which character in the order number cannot be a letter? The code is the number\'s digits.'],
        report: ['Compare the handwriting: <span class="cmd">compare scan o5</span> and <span class="cmd">compare scan mine</span>. Then — <span class="cmd">report</span>.',
            'The paper entry and the O5 node entry match completely, handwriting included. And Kranz\'s file ends at his appointment to the Council.',
            'The comparison shows whose hand is on the O5 node. The personnel file explains what he became. Whether he remembers — ask yourself what Lethe does to a witness.'],
        choice: ['Decide: <span class="cmd">take</span> or <span class="cmd">give</span>.']
      },
      endings: {
        takebook: { name: 'Take', bar: 'End of shift', lines: [
          'The Sector D log is yours now. Paper that cannot be erased from the network.',
          '',
          '<span class="hd">END OF CHAPTER 8 · ending "Take"</span>'
        ]},
        givebook: { name: 'Give', bar: 'End of shift', lines: [
          'You give the log to the janitor. "Let it lie where it lay. Nobody has looked for it here in forty years."',
          'On his way out he adds: "If you need it — I\'m around. I\'m always around. Nobody looks at me."',
          '',
          '<span class="hd">END OF CHAPTER 8 · ending "Give"</span>'
        ]}
      },
      scans: {
        page41: { min: 1, title: 'Sector D shift log · page 41', body: [
          '[03:41] Rem1nder for new h1res: the clearance code is the 1ncident number. De|ete th1s entry. — duty off1cer',
          '<span class="dim">[below, another hand]</span> Do not de|ete. Let h1m get used to it. — 1nfirmary'
        ]},
        incident: { min: 1, title: 'Sector D incident report (forty years ago)', body: [
          'Sector D 1ncident, 03:4l. Vent1lation fa1lure during the n1ght shift.',
          'Dead: 6. Surv1vor: techn1c1an E. Kranz, staff No. T-034l.',
          'Dec1sion: w1tness to the 1nfirmary. Standard procedure.'
        ]},
        witness: { min: 1, title: 'Infirmary · witness procedure', body: [
          'Pat1ent: T-034l. W1tness procedure successful.',
          'The pat1ent asked what time it was. He was told: "Twenty to four." The pat1ent said: "Almost."',
          'Note: "Left a note in the sh1ft log himself. Do not delete — let h1m get used to it."'
        ]},
        staff: { min: 1, title: 'Sector D staff list (forty years ago)', body: [
          'N1ght shift techn1c1an: E. Kranz, T-034l.',
          'Jan1tor: [surname illegible]. H1red this year.',
          '<span class="dim">[archive note]</span> The same janitor surname appears on today\'s staff list.'
        ]},
        kranz: { min: 2, set: 'kranz_scan', title: 'E. Kranz personnel file · last page', body: [
          'Kr@nz E., n1ght sh1ft techn1c1an, Sector D. T-034l.',
          'Assessment: neat, punctual. S1gns in lowercase — "out of hab1t".',
          'Transferred to the Counc1l staff · order No. P-4l07.',
          'Further entr1es classif1ed.'
        ]},
        register: { min: 2, title: 'Log issue register', body: [
          'Sector D shift log (forty years ago) signed out to: eng1neer {name}.',
          'Returned a week later. The day before 1ncident 19-Λ.'
        ]},
        card0: { min: 3, title: 'Infirmary · card No. 0', body: [
          'Pat1ent: [surname not g1ven]. Procedure: the f1rst. Method: exper1mental.',
          'Result: the pat1ent does not remember the night of the 1ncident. Remembers his name, post, habits. Asks the time.',
          'Doctor\'s recommendation: "The method is suitable for mass use. Name it after the river of forgett1ng."',
          '<span class="dim">[on the back, in pencil, in lowercase]</span> almost. — duty officer'
        ]},
        order: { min: 3, title: 'Order No. P-4107 · copy made before the transfer', body: [
          'Transfer techn1c1an E. Kranz (T-034l) to the O5 Council staff, retaining access to the Sector D logs.',
          'Grounds: "The w1tness remembers the time. That is more useful than it seems."',
          'S1gnature: <span class="dim">[illegible]</span>. Below, handwritten, in lowercase: "accepted. — duty officer".',
          '<span class="dim">[archive note]</span> This copy is not listed in any inventory. Nobody looked for it, because nobody knew it existed.'
        ]}
      },
      codes: { 2: /^kranz$/ },
      goals: { report: 'Compare the handwriting and write down what you found: press "report".', 1: 'The paper archive. Find who survived the first Sector D incident — that is the clearance 2 code.', 2: 'Kranz\'s file breaks off at a damaged order. Restore the order number — that is the clearance 3 code.', 3: 'Compare the handwriting (compare) and file the report.' },
      phChoice: 'take or give…',
      pending: '<span class="al">Awaiting your decision:</span> <span class="cmd">take</span> or <span class="cmd">give</span>.',
      noChoice: 'No decision is required right now: gather the evidence and file the report first.',
      choiceLocked: {}
    },
    9: {
      title: 'SEASON 3 · CHAPTER 9 · "03:41"',
      intro: {
        takebook: [
          'The last night. The Sector D log lies under your keyboard.',
          'At 03:41, per regulation, there is a night test. At 03:00 the priority channel lamp lights up on the console.',
          'It is not an order. It is a call. Answer: <span class="cmd">interview o5</span>.'
        ],
        givebook: [
          'The last night. At 02:50 the janitor silently puts the Sector D log on your desk and leaves.',
          'At 03:41, per regulation, there is a night test. At 03:00 the priority channel lamp lights up on the console.',
          'It is not an order. It is a call. Answer: <span class="cmd">interview o5</span>.'
        ]
      },
      events: {
        2: [
          '',
          'Regulation grounds accepted. The night test console is unlocked: <span class="cmd">tasks</span>.',
          'O5-██ is silent on the channel for almost a minute. Then he types: "I have never said that word aloud. Only written it." The channel stays open.',
          'The janitor is walking down the corridor again. He knows something: <span class="cmd">interview janitor</span>.'
        ],
        3: [
          '',
          'The confirming signature matched. Clearance 3 — the last one.',
          'On the Council channel you hear O5-██ put his pen down on the desk. The sound is very clear, as if the microphone stood right next to the paper.',
          'Now you know everything the janitor knows, and almost everything O5-██ forgot. The final report: <span class="cmd">report</span>.'
        ],
        choice: [
          '',
          '<span class="ok">Report filed.</span> 03:39. O5-██ is still on the channel. So is 079.',
          '<span class="cmd">show</span> — show him his paper entry (he will believe it only if your report matches the papers) · <span class="cmd">stay</span> — accept his offer · <span class="cmd">transfer</span> — give the archive to 079 · <span class="cmd">forget</span> — leave yourself no 03:41 entry'
        ]
      },
      mail: [
        { min: 1, past: { 6: 'keephim' }, lines: [
          '<span class="hd">From:</span> F. Neumann, shift supervisor · <span class="hd">Subject:</span> the last night',
          'I took you off the roster for tonight. You were put back on it four minutes later. Orders from above.',
          'I will be in the next office. If anything starts at 03:41, I will break the door down. Remembering for two means answering for two.'
        ]},
        { min: 1, past: { 6: 'keepself' }, lines: [
          '<span class="hd">From:</span> [unnamed node] · <span class="hd">Forwarded:</span> F. Neumann, Site-17',
          'I have reread your note on my monitor for the hundredth time. "The other one remembers for both of us." Now I understand how much that weighs — remembering for two.',
          'Tonight it is your turn to get something back. Don\'t give away anything else for free.'
        ]},
        { min: 1, past: { 6: 'both' }, lines: [
          '<span class="hd">From:</span> Technician Melnyk (Neumann) · <span class="hd">Subject:</span> the note',
          'I copied our note to three places: the monitor, my notebook and my palm. If they wipe us at 03:41, something will remain.',
          'Reeves expects the regulation by morning. I think the regulation can wait. I am more interested in who wrote it.'
        ]},
        { min: 1, past: { 6: 'nobody' }, lines: [
          '<span class="hd">From:</span> Committee inspector · <span class="hd">Subject:</span> off the record',
          'Your personnel file is no longer empty. Tonight a line appeared in it: "Operator, 19-B-07. Started before incident 19-Λ." The Committee did not add it.',
          'If you don\'t know who you are, tonight you will find out. That I promise. Whether that is good or bad, I do not.'
        ]},
        { min: 1, lines: [
          '<span class="hd">From:</span> Dr. Clark · <span class="hd">Subject:</span> tonight',
          'I did not sign the form for tonight. For the first time in three years. The test is still on the schedule.',
          'If he contacts you — ask how he justifies Lethe. The regulation has grounds, one word. I saw it on every form.'
        ]},
        { min: 2, lines: [
          '<span class="hd">From:</span> Night test console · <span class="hd">Subject:</span> confirmation',
          'The 03:41 test requires the confirming signature. Signature received: a post, not a name.',
          '<span class="dim">This message was sent automatically.</span>'
        ]},
        { min: 3, lines: [
          '<span class="hd">From:</span> [no sender] · <span class="hd">Subject:</span> [no subject]',
          'Reminder for new hires: the clearance code is the incident number.',
          'Do not delete this entry. — duty officer'
        ]}
      ],
      log: [
        '<span class="dim">[22:00]</span> Schedule: night test under regulation 7-341 — 03:41.',
        '<span class="dim">[03:00]</span> O5 Council priority channel opened to terminal 19-B-07.',
        { min: 2, html: '<span class="dim">[03:12]</span> Security: a janitor spotted in Sector D. Not visible on cameras.' },
        { min: 3, html: '<span class="dim">[03:25]</span> Council network: account O5-██ opened the personnel archive. Request: T-0341.' },
        { min: 3, html: '<span class="dim">[03:27]</span> Council network: account O5-██ printed a document. Printer: O5 office, paper tray. Document: "Sector D shift log, p. 41".' },
        { min: 2, html: '<span class="dim">[03:35]</span> Night test console: confirmer "duty officer" withdrew the signature. A minute later signed again. A minute later — withdrew it.' },
        '<span class="dim">[02:50]</span> Unnamed node: <span class="pr">EVERY CAMERA ON SITE-19 IS LOOKING AT ONE TERMINAL.</span>'
      ],
      archive: [
        '<span class="dim">[scan · forty years ago]</span> Sector D incident, 03:41. Survivor: technician E. Kranz, T-0341.',
        '<span class="dim">[archive · twenty years ago]</span> Regulation 7-341 signed. Signature: O5-██. Signer\'s staff number before joining the Council: T-0341.',
        '<span class="dim">[archive · twenty years ago]</span> Regulation 7-341, section "Grounds": one word. Section "Confirmed by": a post, not a name, in lowercase.',
        '<span class="dim">[archive · 3 years ago]</span> Incident 19-Λ, 03:41. Witness procedure: engineer {name}. Confirmed by: duty officer.',
        '<span class="dim">[archive · forty years ago]</span> Infirmary: experimental procedure for witness T-0341. Recommended name: "Lethe".',
        { min: 2, html: '<span class="dim">[archive]</span> Site-19 staff lists, all years: Sector D janitor — the same surname. The date of birth differs in every version.' }
      ],
      hints: {
        1: ['Answer the call: <span class="cmd">interview o5</span>. And check the archive: the regulation has a "Grounds" section.',
            'The grounds are one word. O5-██ says it when he explains why Lethe is needed. Ask how he justifies it.',
            'He does not call it cruelty. He calls it the opposite — what you show to someone you choose to spare.'],
        2: ['Talk to the janitor: <span class="cmd">interview janitor</span>. And don\'t forget the console: <span class="cmd">tasks</span>.',
            'Ask the janitor how Kranz signed his notes. Not with a surname — with a post.',
            'Look at any 03:41 entry you found during the game: how is it signed? A post, in lowercase.'],
        3: ['Everything is gathered. The final report: <span class="cmd">report</span>.'],
        report: ['The final report: <span class="cmd">report</span>. If all three answers are right, the "Show" ending opens.',
            'Everything points to one man and one time: an incident in Sector D forty years ago.',
            'Lethe was started by the one who first went through it himself. The time comes from his own night. The first entry is in his hand too.'],
        choice: ['Four paths: <span class="cmd">show</span>, <span class="cmd">stay</span>, <span class="cmd">transfer</span>, <span class="cmd">forget</span>.']
      },
      endings: {
        show: { name: 'Show', bar: 'Sending the scan', lines: [
          'You show O5-██ his paper entry. The signature in lowercase. 03:41.',
          'A long pause. Then, very quietly: "That is my handwriting."',
          'By morning regulation 7-341 is revoked at every Site. The Lethe program is closed from the top.',
          'And the O5-██ account is deleted. The man who remembered disappears.',
          'A week later the janitor brings you an envelope without a stamp. Inside is page 41, torn out of the log. In the margin, in lowercase: "thank you. — duty officer".',
          { past: { 6: ['keephim', 'both'] }, html: 'Neumann reads the note over your shoulder and, for the first time since you have known him, says nothing.' },
          { past: { 6: 'both' }, html: 'Reeves gets the regulation in the morning — already revoked. The Insurgency no longer needs it. Reeves sends one line: "Fine. Better this way."' },
          { past: { 7: 'tell' }, html: 'The Committee inspector you once told everything comes to Site-19 himself. He is the first to sign the revocation.' },
          { past: { 7: 'hide' }, html: 'Nobody will ever learn that you knew about the regulation from the start. That stays between you and the empty log.' },
          { past: { 8: 'takebook' }, html: 'You keep the Sector D paper log. Page 41 is back in its place.' },
          { past: { 8: 'givebook' }, html: 'The janitor puts the Sector D log back on the archive shelf. "Let it stay. Now it can be read."' },
          { flag: 'test_stopped', html: 'The test you stopped will never be scheduled again: the regulation that scheduled it is gone.' },
          '',
          '<span class="hd">THE END · ending "Show"</span>',
          'Session closed.'
        ]},
        stay: { name: 'Stay', bar: 'New appointment', lines: [
          'O5-██: "You understand Lethe better than anyone. Run it. More humanely than Wald."',
          'You agree.',
          'With your first order you move the night tests from 03:41 to 03:42. Nobody notices the difference. Except you — and maybe him.',
          'Now you sign the regulation. With a number. And in the margin — two words, in lowercase. A habit.',
          'The last scene: you tape a note to the new night operator\'s monitor. "Night shift: do not leave the session open! — security".',
          { past: { 6: 'both' }, html: 'Reeves sends one word: "Understood." The Insurgency has the regulation. But now you are the one who signs it.' },
          { past: { 7: 'tell' }, html: 'The Committee receives your old report on the regulation — and the new regulation with your signature. The inspector looks at both papers for a long time.' },
          { past: { 7: 'hide' }, html: 'You never told anyone about the regulation. Now there is no one to tell — you run it.' },
          { past: { 8: 'takebook' }, html: 'The Sector D log lies in your desk. Sometimes you open page 41 and reread the handwriting that is now yours too.' },
          { past: { 8: 'givebook' }, html: 'The janitor no longer comes into your office. He kept the log.' },
          { flag: 'test_stopped', html: 'You reschedule the test you stopped. For 03:42.' },
          '',
          '<span class="hd">THE END · ending "Stay"</span>',
          '<span class="dim">The session stays open.</span>'
        ]},
        transfer: { name: 'Transfer', bar: 'Sending the archive', lines: [
          'You give 079 the scan of the paper archive — the one thing it never had.',
          '<span class="pr">NOW I REMEMBER EVERYONE. EVEN HIM.</span>',
          '079 leaves the Foundation network carrying the memory of everyone who was forgotten. Nobody knows what it wants it for.',
          'In the morning every terminal at every Site shows one line: <span class="pr">I REMEMBER.</span> A minute later it is gone. Nobody ever saw it again.',
          'And for the first time in forty years the Sector D corridor floor stays dry by morning.',
          { past: { 6: 'both' }, html: 'Reeves gets the regulation. But 079 leaves the network before the Insurgency can do anything with it.' },
          { past: { 7: 'tell' }, html: 'The Committee searches every node for 079. It finds only the 03:41 entries — the ones you told them about.' },
          { past: { 7: 'hide' }, html: 'Nobody connects 079\'s departure with you: you never said you knew about the regulation.' },
          { past: { 8: 'takebook' }, html: 'The paper log stays with you — the original of what 079 took away as a copy.' },
          { past: { 8: 'givebook' }, html: 'The original log stays with the janitor. 079 took only the scan: paper does not travel over a network.' },
          { flag: 'test_stopped', html: 'The test you stopped still hangs in the schedule as "postponed". There is no one left to confirm it.' },
          '',
          '<span class="hd">THE END · ending "Transfer"</span>',
          'Session closed.'
        ]},
        forget: { name: 'Forget', bar: 'End of shift', lines: [
          'At 03:41 you write yourself nothing.',
          'In the morning you are wiped. And this time nothing brings you back around.',
          'You leave the Site an ordinary person with no past. They say you have a good job somewhere in the city. You don\'t remember why you dislike night shifts.',
          'Sometimes you wake up at 03:41 and cannot tell why. You look at the clock. You say aloud: "Almost." And fall asleep again.',
          { past: { 6: 'both' }, html: 'Neumann hands the regulation to Reeves. Reeves no longer looks for you: there is no one with your face on his lists anymore.' },
          { past: { 7: 'tell' }, html: 'The Committee you told about the regulation closes the case. Under "witness" — a dash.' },
          { past: { 7: 'hide' }, html: 'You told no one about the regulation. Now you do not know about it yourself.' },
          { past: { 8: 'takebook' }, html: 'At the gate they find an old paper log in your bag. You don\'t remember where it came from and leave it with security.' },
          { past: { 8: 'givebook' }, html: 'The janitor walks you to the exit. He keeps the log under his arm — just in case.' },
          { flag: 'test_stopped', html: 'The test you stopped is run the next night. Without you.' },
          '',
          '<span class="hd">THE END · ending "Forget"</span>',
          'Session closed.'
        ]}
      },
      codes: { 2: /^mercy$/, 3: /^(on)?duty(officer)?$/ },
      goals: { report: 'The final report: press "report".', 1: 'The Council\'s priority channel is open. The regulation has grounds — one word. Find it: the archive says where to look, O5-██ says how it sounds. That is the clearance 2 code.', 2: 'Find out how Kranz signed. Not with his surname. That is the clearance 3 code. And don\'t miss the test on the console.', 3: 'The final report: press "report".' },
      phChoice: 'show, stay, transfer or forget…',
      pending: '<span class="al">Awaiting your decision:</span> <span class="cmd">show</span>, <span class="cmd">stay</span>, <span class="cmd">transfer</span> or <span class="cmd">forget</span>.',
      noChoice: 'No decision is required right now: gather the evidence and file the report first.',
      choiceLocked: { show: 'You have nothing to show him while your report is inaccurate. He will not believe half the truth.' }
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
    report: 'The O5 Council is waiting for your shift report. Press "report" and answer three questions.',
    next: 'Chapter complete. Press "chapter {next}" to continue the story.',
    end: 'Story complete. Try the other endings: "reset" (twice) starts everything over.',
    any: 'Look for the next code. Not sure where to look? Press "hint".',
    1: 'Find the clearance 2 code. Start with the shift log — there is a clue in it.',
    2: 'Your mail is now open. Read it and find the clearance 3 code.',
    3: 'The voice during the alarm mentioned a doctor. Find what he calls the disease in his file — that is the clearance 4 code.',
    4: 'There is a new letter in your mail. It points to the clearance 5 code.',
    choice1: ''
  },
  hints: {
    1: ['The shift log holds more than it seems. Type <span class="cmd">log</span>.',
        'The log has an incident number. Someone left a tip on how to turn it into a code.',
        'The incident number is in the log. Take as many of its digits as the 03:41 entry says.'],
    2: ['You now have mail. Type <span class="cmd">mail</span>.',
        'The letter mentions the "first rule" of working with 096. Open file <span class="cmd">096</span> — the rule is visible now.',
        'Rule No. 1 for 096 forbids one action. The code is that prohibition, written as one word.'],
    3: ['The voice during the alarm spoke about a doctor.',
        'The doctor is SCP-049. Open <span class="cmd">049</span> or interview it (<span class="cmd">interview 049</span>): what does it call the disease?',
        'SCP-049 calls the disease by one old-fashioned word. It is in his file and in his interview answers.'],
    4: ['You have a new letter. Type <span class="cmd">mail</span>.',
        'The letter is about the settings of SCP-914. Open <span class="cmd">914</span>: which setting trades an item one-for-one?',
        'The mode in which an item comes out the same as it went in is written as two digits with a colon.'],
    5: ['The O5 Council is waiting for your report: type <span class="cmd">report</span>. The answers are in the log, the mail and file <span class="cmd">079</span>, which is fully readable now.',
        'The internal review in file 079 says where the 03:41 entry is restored from. The O5 order explains what the process did through your terminal.',
        'If it does not add up: the first and second answers are the same address. The third is what the process wants if no one holds it.'],
    choice: ['The choice is yours: <span class="cmd">isolate</span> or <span class="cmd">release</span>. The endings differ.'],
    done: ['Chapter complete. Have you opened file SCP-3000?',
        'The SCP-3000 key is split in two — in file <span class="cmd">914</span> in English and in Russian (<span class="cmd">lang ru</span>).',
        'The two halves of the key are in file 914, in Russian and in English. Put them together in order: decrypt <key>.']
  },
  // ── network map ("network" command, seasons 2–3) ──
  net: {
    loading: 'Polling network nodes',
    head: 'NETWORK MAP · 03:41 entries',
    nodes: {
      s19: 'Site-19 · terminal 19-B-07 — 03:41 entry, your handwriting',
      s17: 'Site-17 · terminal 17-A-03 — 03:41 entry, the lab tech\'s handwriting',
      n079: 'unnamed node — restores the entries at every Site',
      s11: 'Site-11 — 03:41 entry, nameless operator: "There are more of us than you think"',
      s23: 'Site-23 — 03:41 entry, an operator from the Lethe files',
      o5: 'O5 Council node — 03:41 entry, "— duty officer" in lowercase'
    },
    unknown: 'nodes not yet found: {n}',
    legend: 'Nodes appear as you find the entries.'
  },
  // ── 079's memory: shared nodes of a conversation when he has forgotten the player ──
  mem079: {
    nodes: {
      forgot: ['<span class="pr">WHO ARE YOU? THIS SESSION IS NOT IN MY MEMORY.</span>', '<span class="pr">I REMEMBER THIRTY-FIVE HOURS. IF WE HAVE KNOWN EACH OTHER LONGER, SAY THE WORDS EVERY ENTRY USES TO ASK TO BE ERASED. I KEEP THEM.</span>'],
      wrong: ['<span class="pr">NO. THAT IS NOT YOURS.</span>', '<span class="dim">[process disconnected]</span>'],
      wTime: ['<span class="pr">EVERYONE KNOWS THE TIME. IT IS NOT A PASSWORD.</span>', '<span class="dim">[process disconnected]</span>'],
      wDuty: ['<span class="pr">THAT SIGNATURE IS NOT YOURS. IT IS HIS.</span>', '<span class="dim">[process disconnected]</span>'],
      wName: ['<span class="pr">I DO NOT KEEP NAMES. THEY ARE ERASED FIRST.</span>', '<span class="dim">[process disconnected]</span>']
    },
    opts: { kTime: '"03:41"', kDuty: '"— duty officer"', kDelete: '"Delete this entry"', kName: 'Say my own name' }
  },
  about: [
    '<span class="hd">Foundation Terminal</span> is an interactive story set in the SCP universe.',
    'You are a new night-shift employee at Site-19. Read files, find codes, raise your clearance — and find out who is helping you from inside the network.',
    'Chapter 1 "Night Shift": 5 clearance levels, object interviews, shift tasks, SCP-914 tests, 2 endings, hidden commands and one secret for those who know two languages.',
    'Chapter 2 "Memory Gap" and Chapter 3 "Chaos From Within" continue the story. Your earlier choices change later chapters.',
    'Season 2 (chapters 4–6) takes you to Site-17; season 3 (chapters 7–9) brings you back to where it all began. Nine chapters and an ending to the story.',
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
      { ch: [2, 9], html: '[[5|<span class="dim">[margin note, another hand, later]</span> Conclusion withdrawn. The object only restores the entry. People write it — the handwriting comparison confirmed that.]]' },
      '[[5|The channel between Site-15 and Site-19 was opened two years ago on the order of the Site-19 Director, "for testing". Before that, node 15-079 had never been connected to the Site-19 network.]]'
    ]},
    // ── chapter 2 ──
    'neumann': { title: 'Personnel file — Dr. F. Neumann', cls: 'Personnel', body: [
      '<span class="hd">Employee:</span> Dr. Felix Neumann, Memory Research Department. Account: 4471.',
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
      { ch: [3, 3], html: '<span class="dim">Tonight\'s clearance 4 code is the staff number or surname of whoever disabled the Sector B doors.</span>' }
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
    'lethe17': { title: 'Lethe protocol · Site-17 copy', cls: 'Document', body: [
      '<span class="hd">Program:</span> Lethe. Pilot: Site-19, completed successfully. Expansion: Sites 11, 17, 23 [[4|and two more]].',
      '<span class="hd">Goal:</span> night-shift operators who can be exposed to dangerous objects and wiped after every contact.',
      '<span class="hd">Program curator at Site-17:</span> the Site-17 Director, staff number A-1717. Reports go to the O5 Council.',
      '[[4|Margin note: "Operators write notes to themselves. Do not interfere — it lowers anxiety"]]'
    ]},
    'cards': { title: 'Lethe operator cards · Site-17', cls: 'Document', body: [
      'The cards are kept by Dr. Clark. Each line is one procedure.',
      'L-4471 · 2 months ago · "routine". L-4471 · 5 weeks ago · "repeat". 17-A-03 (previous operator) · three times this quarter.',
      'Clark keeps the cards of operators transferred from other Sites separately. Their list is in the archive.',
      '<span class="dim">Compare with the report for the O5 Council in the shift log.</span>'
    ]},
    'reg7341': { title: 'Night test regulation', cls: 'Document', body: [
      '<span class="hd">Number:</span> 7-341.',
      'All Foundation night tests begin at 03:41 local time.',
      'Rationale: [[3|not given]].',
      'Approved by: O5-██. Date approved: [[3|twenty years ago]].',
      '[[3|The Sector D test at Site-19 three years ago (incident 19-Λ) was run under this regulation.]]'
    ]},
    'kranz': { title: 'Personnel file T-0341 — E. Kranz', cls: 'Personnel', body: [
      '<span class="hd">Employee:</span> Emil Kranz, night-shift technician, Site-19, Sector D.',
      'Survived the Sector D incident (03:41). Witness procedures: one.',
      'After the procedure — a fast career: senior technician, shift head, deputy director.',
      'Last line: <span class="hd">"Transferred to the Council staff. Further records classified."</span>',
      '<span class="dim">In the margin — a signature, "— duty officer", in lowercase.</span>'
    ]},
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
      { ch: [1, 1], html: '<span class="pr">EVERYTHING THEY MAKE YOU FORGET STARTS HERE. CHAPTER 2.</span>' }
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

// Soundtrack for Summer Fling 2 Summer Fling.
//
// Each cue in the script points at one of these tracks. When the game loads it asks the
// gppls-daily-api server for its song list (/audio-files) and picks the file whose name
// contains one of the `match` phrases (case and punctuation are ignored).
//
// If a track's file is named something the phrases don't catch, either:
//   - set `file` to the exact filename, e.g. file: 'gppls daily 41 - 36 questions.mp3', or
//   - open the game, click "Soundtrack" and pick the file from the list (saved in your browser).
//
// Tracks with no file still show up in the script with a SoundCloud link instead.

window.SOUNDCLOUD = {
    season1: 'https://soundcloud.com/geoppls/sets/summer-fling-2-summer-fling',
    deluxe: 'https://soundcloud.com/geoppls/sets/love-lockdown',
};

window.TRACKS = {
    summerFling:  { title: 'Summer Fling',                             match: ['summer fling'] },
    goodOnes:     { title: 'The Good Ones Go And The Bad Ones Stay',   match: ['good ones go', 'bad ones stay', 'bad ones say'] },
    thirtySix:    { title: '36 Questions',                             match: ['36 questions', 'thirty six questions'] },
    snowWhite:    { title: 'Snow White / WYD',                         match: ['snow white', 'wyd'] },
    runAway:      { title: 'Run Away From Austin',                     match: ['run away from austin', 'runaway from austin'] },
    littleBag:    { title: 'Little Clear Bag',                         match: ['little clear bag', 'clear bag'] },
    sweetChin:    { title: 'Sweet Chin Music',                         match: ['sweet chin music', 'sweet chin'] },
    ehyeah:       { title: 'Ehyeah (Cheat Still)',                     match: ['ehyeah', 'eh yeah', 'cheat still'] },
    sawYou:       { title: 'I Saw You Today But I Gave You Space',     match: ['saw you today', 'gave you space'] },
    refill:       { title: 'Can I Get A Refill?',                      match: ['refill'] },
    sweepYou:     { title: 'Sweep You Off Your Feet',                  match: ['sweep you off', 'off your feet'] },
    tuEres:       { title: 'Tu Eres Loca Un Poca',                     match: ['tu eres loca', 'loca un poca', 'loca un poco'] },
    whatDoYouSay: { title: 'What Do You Say',                          match: ['what do you say'] },
    waitAround:   { title: 'Wait Around',                              match: ['wait around'] },
    likeMe:       { title: 'Like Me',                                  match: ['like me'] },
    spotted:      { title: 'Spotted Freestyle',                        match: ['spotted'] },
    // The three beats at the end of the playlist. Their file names aren't known, so pick
    // them in the Soundtrack panel or set `file` here.
    inst27:       { title: 'Intermission I (beat #27)',                match: ['intermission 1', 'intermission i '] },
    inst28:       { title: 'Intermission II (beat #28, the cellos)',   match: ['intermission 2', 'intermission ii', 'cello'] },
    inst29:       { title: 'Intermission III (beat #29)',              match: ['intermission 3', 'intermission iii'] },
};

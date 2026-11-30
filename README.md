# gppls-daily-api
Basic backend API server for gppls daily songs

## Summer Fling 2 Summer Fling (the game)

A choose-your-own-adventure screenplay that plays the songs from this server, in the spirit of
the *Because the Internet* screenplay: you read it, press play when the script says, and make
decisions that change the ending.

Run the server (`npm start`) and open <http://localhost:3000/summer-fling/>.

- `public/summer-fling/story.js`: the script. Every scene, choice and ending, with notes at the top on how to write more.
- `public/summer-fling/soundtrack.js`: the tracks each music cue uses, matched to files in `MUSIC_PATH` by name.
  Set `file` on a track, or use the in-game **Soundtrack** panel, when a name doesn't match.
- `public/summer-fling/gifs/`: drop real GIFs here to replace the built-in looping visuals.
- If the page is hosted somewhere other than this server, point it at the API with `?api=https://your-server`.

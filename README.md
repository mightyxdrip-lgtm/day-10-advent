# Wishlight · Advent Day 10

**[Play Wishlight on GitHub Pages](https://mightyxdrip-lgtm.github.io/day-10-advent/)**

Wishlight is a Christmas tree that dances to your music. Hang a wish on a branch, start a song, and watch your ornament light up as a little ball bounces across the keyboard.

The Day 10 challenge was to combine two earlier missions. I took the message-filled ornaments from [Winter Wishes](https://github.com/mightyxdrip-lgtm/winter-wishes) and the audio visualiser from [Keybed](https://github.com/mightyxdrip-lgtm/audio-visualiser-keybed). The idea was to make the decorations part of the visualiser. Each wish you add gives the music another light to play with.

## Live preview

Click either preview to open the site. The layout adjusts to your screen.

<table>
  <tr><th>Desktop</th><th>Mobile</th></tr>
  <tr>
    <td valign="top"><a href="https://mightyxdrip-lgtm.github.io/day-10-advent/"><img src="assets/desktop.png" width="720" alt="Wishlight with the bouncing keyboard and Christmas tree side by side"></a></td>
    <td valign="top"><a href="https://mightyxdrip-lgtm.github.io/day-10-advent/"><img src="assets/mobile.png" width="130" alt="Wishlight on a phone with the tree below the music player"></a></td>
  </tr>
</table>

## Try it offline

Download the repository using **Code → Download ZIP**, extract it, and open **Wishlight.html** in a modern browser. Keep the files together. The site runs offline without a build step or a server.

## How to play

The tree starts with five sample wishes and a soft instrumental version of *Jingle Bells*. If the browser pauses autoplay, press **▶**. The included song loops until you pause it or choose another track.

- **Choose a song** or drop an audio file onto the tree or keyboard. Press play once the beat analysis finishes. Use the slider to jump to a different part of the track.
- **Preview lights** runs a silent animation. You can adjust the ball’s bounce height and switch between ice blue, violet and coral.
- **Hang a wish** shows the open spots on the tree. Pick a plus sign, write up to 180 characters, choose a colour and add your name if you like. There are 24 spots in total.
- **Read wishes** opens the list below the tree. You can also click an ornament to read or remove its message.

Your browser processes the audio locally. Wishes stay in that browser’s local storage, so sending someone a link gives them their own tree. Clearing site data removes saved wishes.

## How the music moves the tree

The Web Audio API measures how much energy the song has at different frequencies. Bass lifts the keys on the left, higher sounds lift the keys on the right, and the rows of Christmas lights respond to different parts of that same spectrum.

To time the jumps, the script looks for sudden increases in energy in 10-millisecond chunks of audio. The ball travels between keys in the time between two detected beats. The ornaments pulse, the star brightens and the presents hop along with it. The animation also respects the device’s reduced-motion setting.

## Files

| File | What’s inside |
| --- | --- |
| [index.html](index.html) | Opens Wishlight from the GitHub Pages homepage |
| [Wishlight.html](Wishlight.html) | Page layout, canvases, player controls and wish forms |
| [style.css](style.css) | Desktop and mobile layouts, ornaments and controls |
| [script.js](script.js) | Canvas drawing, beat detection, playback and saved wishes |
| [assets/bells.js](assets/bells.js) | The bundled instrumental, encoded so it works offline |
| [assets/desktop.png](assets/desktop.png) and [assets/mobile.png](assets/mobile.png) | Screenshots for the previews above |
| [.vscode/settings.json](.vscode/settings.json) | The Wishlight window title in VS Code |

The included instrumental was generated with OpenAI Sound using James Lord Pierpont’s 1857 song *Jingle Bells*.

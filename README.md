# Treeline

Two riders. One forest. Do not hit the trees.

**[Play it](https://dbolser.github.io/treeline/)** · **[Watch the trailer](https://dbolser.github.io/treeline/trailer/)**

[![Watch the Treeline trailer](trailer/readme.jpg)](https://dbolser.github.io/treeline/trailer/)

A first-person motorbike chase in the spirit of the 1983 home computer games. Ride flat out between the trees, close on the two riders and shoot them down: once by day, once by night, then on to the next, thicker sector. There are hills, trails, bridges and tunnels. The land has no edge: keep going left and you find other clearings, thickets and trails. Every tunnel and every bridge can also be ridden round. At night you see what your headlamp reaches, and it points where you steer.

Helicopters and tanks on the skyline are worth 2000, also in range only; a helicopter has to land first. You only gain on the riders at top speed. When the RANGE light comes on you can hit them, and the bigger they look, the easier they are to hit. Shots from further off fall short. Every tree can be seen coming, so every crash is your own fault.

**Bonus ride**, in the menu: a field full of riders, all in range, and not one tree. Every one you shoot grows the forest and lifts the hills, faster in some rides than in others.

## Controls

| | Left | Right | Fire | Faster / slower |
|---|---|---|---|---|
| Keyboard | `1` or left arrow | `0` or right arrow | space | `9` / `8` or up / down |
| Phone | top left | top right | bottom left or bottom right | winds up to top speed by itself |
| Gamepad | left, or left shoulder | right, or right shoulder | right button (`A` on a SNES pad) | bottom button (`B`) / left button (`Y`) |

Try `1` and `0`, one hand on each side of the keyboard. `M` turns the sound off.

## On a phone

Open the link, turn the phone sideways and tap RIDE: on Android it fills the screen. To keep it as an app, add it to your home screen:

- **iPhone:** Safari, Share, Add to Home Screen
- **Android:** Chrome menu, Add to Home screen or Install app

It then always opens full screen and works with no signal. On an iPhone, the silent switch may mute the game.

## How it is made

One file, `index.html`: WebGL2, with all pictures drawn and all sounds made in code. No libraries and no build step. It is an original game and contains no code, pictures or sound from any other.

## Tests

```
npm install --no-save playwright && npx playwright install chromium webkit
node tests/treeline.js index.html chromium
node tests/phone.js chromium
```

`webkit` in place of `chromium` tests Safari's engine.

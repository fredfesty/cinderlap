# Cinderlap

A 3D combat racer in one HTML file, for anybody who misses the overhead racers of the Amiga. Eight cars, one volcano, and a press corps that remembers everything you say.

You start with a small round car called the Tadpole and a little brass. Race, fire things at people, buy parts, trade cargo between the islands, and choose your words when the microphone comes out. Finish in the top three to climb a league. Win the last one and the mountain is yours.

**Play:** https://fredfesty.github.io/cinderlap/

![Title screen: the Cinderlap logo over the harbour circuit](docs/title.jpg)

You need a computer with a keyboard, a gamepad or a joystick. There are touch controls as well, but they have only been tried with simulated fingers. To play offline, download `index.html` and double-click it. Your career is saved in the browser after every race.

## Controls

| Key | Gamepad | Action |
|---|---|---|
| Left and right, or A and D | Stick | Steer |
| Up or W | A or RT | Accelerate |
| Down or S | LT | Brake and reverse |
| Space or Z | X | Front weapon |
| X or Shift | B | Rear weapon |
| C | Y | Nitro |
| R | Back | Put the car back on the road |
| P or Esc / M / F | Start | Pause / sound / full screen |
| G | | Graphics quality |

Settings has separate volumes for music and effects, and an automatic throttle if you would rather only steer. Pads and joysticks were tested with simulated devices only.

## The season

- **Fifteen circuits** in three leagues, over five places: harbour, canyon, snow, city and caldera. Jumps, bridges, tunnels, trains, trams, presses and lava.
- **Seven rivals** who hold grudges. Wreck one, or insult one on the radio, and expect to hear about it on the track.
- **The garage:** six kinds of part with three levels each, five cars, and seven weapons for the nose and the tail. Prices change every race, so patience pays.
- **The market:** buy fish where it is caught and ice where it is cold, sell them where they are missed. A full boot slows you down, and every wreck loses a crate. Some cargo interests the Inspector.
- **The interviews:** four people with thirty-seven questions. Answers change your purse, your fame, your rivals and how closely the Bureau is watching. A promise you keep pays well.
- **Easy, medium and hard.** On easy and medium the rivals relax a little each time you have to repeat a league. On hard they do not.

![The garage, with the parts for sale](docs/garage.jpg)

![Madame Vesper has a small parcel for you](docs/interview.jpg)

![The market](docs/market.jpg)

## The places

**Harbour**

![Harbour circuit](docs/harbour.jpg)

**Canyon**

![Canyon circuit](docs/canyon.jpg)

**Snow**

![Snow circuit](docs/snow.jpg)

**City**

![City circuit at night in the rain](docs/city.jpg)

**Caldera**

![Caldera circuit between lakes of lava](docs/caldera.jpg)

## How it is made

No game engine and no downloaded art. Every model is sculpted in code from signed distance fields and baked into the page. The renderer is written directly on WebGL 2. The ten songs and all the sounds are synthesised when the page loads.

```
node tools/build.mjs             # bake the models that changed and write index.html
node tools/season.mjs            # play whole careers with pretend humans, to check the balance
node tools/screens.mjs out 1     # take a picture of the menus (parts 1, 2 and 3)
node tools/play.mjs out keys     # play the page with real key events (or: touch)
node tools/track.mjs out 8 0 5   # take a picture of tracks 0 and 5 after 8 seconds
```

Node 22 is enough; there is nothing to install. The last three tools need Chrome.

## Credits

Cinderlap is an original game: its own name, world, cars, people, circuits, art and music. The renderer, the model sculptor and the synthesiser grew out of [Karapax](https://github.com/fredfesty/karapax).

The lettering uses [Big Shoulders Display](https://github.com/xotypeco/big_shoulders) and [Barlow Semi Condensed](https://github.com/jpt/barlow), both under the [SIL Open Font License 1.1](https://openfontlicense.org).

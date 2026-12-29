// What the press, the law, the money and the old champion want to know. Each answer: [what you say, what they say back, effects].
// Effects: b brass, f fame, h heat, g grudge ('top' the leader, 'rnd' anyone, or a rival number), p promise, n nitro, fix repairs, ammo, tip market tip
export const PEOPLE = {
  pim: { name: 'PIM LAVEROCK', role: 'RADIO FUMAROLE, LIVE FROM THE PITS', colour: '#ff8a3d', head: 'b_pim', body: 'b_pim_b', mouth: [0, -.70, -.62, .9], eyes: [.30, -.62, .20, .185], skin: [.66, .37, .24], pitch: 1.0 },
  thrupp: { name: 'INSPECTOR THRUPP', role: 'BUREAU OF FAIR COLLISIONS', colour: '#7fb2ff', head: 'b_thrupp', body: 'b_thrupp_b', mouth: [0, -.60, -.66, .75], eyes: [.26, -.55, .20, .165], skin: [.50, .30, .20], pitch: .72 },
  vesper: { name: 'MADAME VESPER', role: 'CARGO, CREDIT AND QUIET FAVOURS', colour: '#e58bff', head: 'b_vesper', body: 'b_vesper_b', mouth: [0, -.59, -.455, .55], eyes: [.26, -.52, .16, .17], skin: [.24, .115, .062], pitch: 1.25 },
  nan: { name: 'OLD NAN CINDER', role: 'THREE TIMES CHAMPION, RETIRED, MOSTLY', colour: '#9be08a', head: 'b_nan', body: 'b_nan_b', mouth: [0, -.70, -.46, .8], eyes: [.28, -.60, .16, .155], skin: [.60, .35, .25], pitch: 1.12 },
};
// when: any, won, podium, lost (5th or worse), wreck (you wrecked somebody), hurt (you were wrecked), first (before the very first race), hot (heat 40 or more)
export const QUESTIONS = [
  { who: 'pim', when: 'first', q: 'New face on the grid! The listeners want to know: why does anybody race on a live volcano?', a: [
    ['Because the rent is cheap.', 'Ha! Honest poverty! The phones are lighting up.', { f: 6 }], ['Because I intend to win.', 'Bold! I will hold you to that, on air, repeatedly.', { f: 4, p: { k: 'place', n: 3, b: 150, f: 6 } }], ['Because seven other people said I would not dare.', 'Oh, they are all listening, you know.', { f: 9, g: 'rnd' }]] },
  { who: 'pim', when: 'any', q: 'Somebody painted a rude word on the timing hut last night. The brush was found near your garage.', a: [
    ['It was spelled correctly, so it was not me.', 'Self-awareness! The listeners adore it.', { f: 7, h: 4 }], ['Ask whoever is leading the table.', 'I shall! Live! Right now! Oh, they look cross.', { f: 3, g: 'top' }], ['I will pay for the paint.', 'How disappointingly decent of you.', { b: -40, h: -14, f: 2 }]] },
  { who: 'pim', when: 'any', q: 'Our sponsor makes a tonic that tastes of tar. Would you say, on air, that you enjoy it?', a: [
    ['It is delicious. It is also flammable.', 'They will use half of that sentence. Here is your fee.', { b: 130, f: -3 }], ['I would rather drink the tar.', 'The listeners loved that. The sponsor did not.', { f: 9 }], ['For double the fee I will drink it live.', 'Ladies and gentlemen, they are actually drinking it!', { b: 210, f: 3, dmg: 6 }]] },
  { who: 'pim', when: 'any', q: 'A listener writes: if your car could speak, what would it say?', a: [
    ['Help.', 'Short, and heartbreaking.', { f: 6 }], ['That it wants new tyres, and that it is not for sale.', 'A mechanic in Sallow Bay has just sent money. Actual money!', { b: 90 }], ['The names of everyone it means to hit.', 'Do we have time for the whole list?', { f: 5, g: 'rnd', h: 5 }]] },
  { who: 'pim', when: 'won', q: 'You won! Describe it for the listeners at home, using only words my producer allows.', a: [
    ['Loud. Warm. Slightly on fire.', 'Poetry! That is going on the wall of the station.', { f: 10 }], ['The others drove beautifully. Behind me.', 'Seven cars have just revved at the same time.', { f: 7, g: 'top' }], ['My crew won it. I only held the wheel.', 'Your crew has just carried on working through supper.', { f: 4, fix: 25 }]] },
  { who: 'pim', when: 'won', q: 'That is a trophy with a dent in it already. Any plans for the next one?', a: [
    ['Another win. Write it down.', 'Written! In ink! In front of thousands!', { p: { k: 'place', n: 1, b: 420, f: 12 } }], ['A podium would do nicely.', 'Modest, but binding.', { p: { k: 'place', n: 3, b: 180, f: 6 } }], ['A longer shelf.', 'A carpenter has just offered to sponsor you.', { b: 80, f: 4 }]] },
  { who: 'pim', when: 'lost', q: 'Not your finest afternoon. Do you blame the car, the track or the gulls?', a: [
    ['The gulls are organised, Pim.', 'I have said so for years! Nobody listens!', { f: 9 }], ['The driver. I will do better.', 'Refreshing. Someone has left a bottle of nitro at the door.', { f: 3, n: 1 }], ['Whoever hit me at the first corner.', 'Naming names! Delicious!', { f: 4, g: 'top' }]] },
  { who: 'pim', when: 'hurt', q: 'We counted your car in several places at once this afternoon. How does it feel to be wreckage?', a: [
    ['Airy.', 'Ha! The welders send their regards, and a discount.', { f: 6, fix: 30 }], ['Ask me again when I return the favour.', 'Revenge! On my programme! Say it again, slowly.', { f: 5, p: { k: 'wreck', n: 1, b: 160, f: 6 } }], ['It was a very expensive pit stop.', 'The listeners have started a collection.', { b: 100 }]] },
  { who: 'pim', when: 'wreck', q: 'Your last victim is still picking glass out of a sandwich. Anything to say?', a: [
    ['I hope the sandwich recovers.', 'The sandwich has its own fan club now.', { f: 7 }], ['Next.', 'Chilling! Ratings have doubled!', { f: 10, g: 'rnd', h: 6 }], ['I am sorry. I will buy lunch.', 'What a lovely, dull thing to say.', { b: -50, h: -12, f: 3 }]] },
  { who: 'pim', when: 'podium', q: 'On the podium, and the anthem was played on a kettle. Emotional?', a: [
    ['I cried. It was the steam.', 'So did I! It was the fee.', { f: 7 }], ['Which country has a kettle for an anthem?', 'Ours, since the fire in the music room.', { f: 5, b: 30 }], ['Play it again next week. I will be higher up.', 'A promise with a kettle in it!', { p: { k: 'place', n: 2, b: 240, f: 8 } }]] },

  { who: 'thrupp', when: 'any', q: 'A question of regulation. Your rival is upside down and on fire. What does the rulebook require of you?', a: [
    ['To pass on the left.', 'Section nine. Correct. I had not expected that.', { h: -18, f: 2 }], ['To wave.', 'Waving is optional. The fine is not.', { b: -50, f: 5 }], ['There is a rulebook?', 'There is. It is heavy. I have made a note of you.', { h: 12, f: 6 }]] },
  { who: 'thrupp', when: 'any', q: 'I have weighed your boot. It is heavier than your declaration. Explain.', a: [
    ['Sandwiches. For the crew.', 'I shall write down: a great many sandwiches.', { h: 5 }], ['The scale is yours, Inspector. Is it stamped?', 'It is... not stamped. This conversation did not happen.', { h: -16 }], ['Here is a little something for the widows fund.', 'The widows thank you. I shall tell both of them.', { b: -80, h: -30 }]] },
  { who: 'thrupp', when: 'any', q: 'Which flag tells you that a train has right of way?', a: [
    ['The train.', 'Correct. The train is its own flag. Well done.', { h: -15, b: 60 }], ['The black and yellow one.', 'That is a wasp.', { f: 4 }], ['Any flag, if it is flat enough.', 'I do not care for your tone.', { h: 8, f: 6 }]] },
  { who: 'thrupp', when: 'hot', q: 'Your file no longer fits in its drawer. I had to order a second drawer. Have you anything to say?', a: [
    ['I will pay for the drawer.', 'Mahogany. I hope you are comfortable with mahogany.', { b: -160, h: -45 }], ['Put a handle on it. There is more coming.', 'I admire the courage and despise everything else.', { h: 10, f: 10 }], ['Give me one clean race and burn the file.', 'One race. Not a scratch on you. I shall bring matches.', { p: { k: 'clean', b: 60, h: -50, f: 4 } }]] },
  { who: 'thrupp', when: 'wreck', q: 'Witnesses say that you deliberately removed a competitor. Did you?', a: [
    ['Racing accident. The accident was that they were racing.', 'That is going in the file word for word.', { h: 8, f: 7 }], ['Yes, and I signalled first.', 'You did signal. Section four. Damn.', { h: -8, f: 5 }], ['It was the tar.', 'It is always the tar.', { h: 3 }]] },
  { who: 'thrupp', when: 'won', q: 'A win. I am obliged to inspect the winning engine. Will I find anything interesting?', a: [
    ['Only talent.', 'I found a spanner. I am keeping it.', { f: 5, h: 2 }], ['Please do. Mind the hot bit.', 'All in order, and I have burned my thumb. Good day.', { h: -20 }], ['You will find a small envelope.', 'Curious. There was no envelope when I left.', { b: -70, h: -28 }]] },
  { who: 'thrupp', when: 'any', q: 'Hypothetically: you find an unstamped crate on the quay. What do you do?', a: [
    ['Hand it to the Bureau.', 'Textbook. There is a reward. It is small and it is paperwork.', { b: 70, h: -10 }], ['Leave it exactly where I found it. In my boot.', 'Your candour is a cry for help.', { h: 10, f: 6 }], ['Stamp it.', 'With what stamp? ...With WHAT stamp?', { h: 14, b: 140 }]] },
  { who: 'thrupp', when: 'hurt', q: 'You left parts of your car across a public highway. Do you want them back?', a: [
    ['Yes please, all of them.', 'Sign here, here and here. And here.', { fix: 30, h: 2 }], ['Keep them. Start a museum.', 'We have a museum. You are most of it.', { f: 6 }], ['Invoice the driver who took them off.', 'With pleasure. They have asked for your address.', { b: 110, g: 'top' }]] },

  { who: 'vesper', when: 'any', q: 'I need a small parcel at the finish line, unbroken. No questions. Will you carry it?', a: [
    ['For the right price.', 'Then drive like you are carrying soup.', { p: { k: 'clean', b: 260, f: 0 } }], ['What is in it?', 'A question. That was the one rule, darling.', { f: 2, h: -6 }], ['For half of the price now.', 'Bold. I like it. Do not break it.', { b: 110, p: { k: 'clean', b: 90, f: 0 } }]] },
  { who: 'vesper', when: 'any', q: 'The market is a tide, darling. Do you want a whisper, a loan or a lesson?', a: [
    ['A whisper.', 'Then listen closely.', { tip: 1 }], ['A loan.', 'Take it. I shall want more of it back, you understand.', { b: 220, p: { k: 'loan', b: -280 } }], ['A lesson.', 'Buy where it is made. Sell where it is missed. That will be free, this once.', { f: 3, tip: 1, b: -20 }]] },
  { who: 'vesper', when: 'any', q: 'Someone has offered me good money to see you lose. What should I tell them?', a: [
    ['That you took mine first.', 'Expensive, elegant, and quite effective.', { b: -90, f: 4, n: 1 }], ['To watch closely.', 'Mmm. I have placed a small bet on you. Do not embarrass me.', { p: { k: 'place', n: 3, b: 280, f: 4 } }], ['Their name.', 'A name costs more than a race, darling. But here is a hint.', { g: 'top', f: 3 }]] },
  { who: 'vesper', when: 'won', q: 'A winner. Winners need friends with warehouses. What do you need?', a: [
    ['Ammunition.', 'It fell off a boat. Several boats.', { ammo: 1, h: 8 }], ['Nitro.', 'Two bottles. Keep them away from your cigar.', { n: 2, h: 5 }], ['Nothing that comes with a favour.', 'Clever. Take this, then. No strings. I checked.', { b: 120, f: 3 }]] },
  { who: 'vesper', when: 'lost', q: 'You drove as if carrying a wardrobe. Shall I buy your next result from you?', a: [
    ['How much for sixth?', 'You are too cheap to corrupt. Have a cake.', { b: 60, f: -2 }], ['My result is not for sale.', 'Then prove it was worth keeping.', { p: { k: 'place', n: 4, b: 220, f: 8 } }], ['Buy me a better engine instead.', 'I cannot buy engines. I can lose one near your garage.', { b: 170, h: 14 }]] },
  { who: 'vesper', when: 'any', q: 'Fireworks without a stamp sell very well in the city. Would that trouble your conscience?', a: [
    ['My conscience rides in the boot too.', 'Then I shall see that the price is kind to you.', { tip: 1, h: 5 }], ['It would trouble the Inspector.', 'He was behind that curtain. He is very pleased with you.', { h: -20 }], ['I will tell the radio about it.', 'You would not. ...You would. How awful. How marvellous.', { f: 9, b: -30 }]] },
  { who: 'vesper', when: 'wreck', q: 'You broke a car that owed me money. Now I must collect it in pieces. What will you do about it?', a: [
    ['Break fewer cars.', 'Dull. But I accept.', { h: -8, b: -30 }], ['Break the rest and save you the walk.', 'Do two and I shall double your purse.', { p: { k: 'wreck', n: 2, b: 340, f: 6 } }], ['Sell you the pieces.', 'You had already picked them up? I may cry.', { b: 130, f: 2 }]] },

  { who: 'nan', when: 'any', q: 'I won this thing three times with one eye shut. What do you do with yours on a blind corner?', a: [
    ['Look where I want to end up.', 'Good. Look at the exit and the car follows you there.', { f: 3, fix: 15 }], ['Close both and brake.', 'Ha! Same as my second husband.', { f: 7 }], ['Fire something and drive through the hole.', 'That is how I won the third one. Take these.', { ammo: 1, h: 4 }]] },
  { who: 'nan', when: 'any', q: 'Pick one, quick: nitro on the straight, or nitro out of the corner?', a: [
    ['Out of the corner.', 'Right. Speed you find early, you keep all the way down.', { n: 2 }], ['On the straight.', 'Looks fast, feels fast, wastes half the bottle. Here, practise.', { n: 1 }], ['In the pits, by accident.', 'We do not speak about that summer.', { f: 8 }]] },
  { who: 'nan', when: 'lost', q: 'I have seen puddings corner better than that. Want help or sympathy?', a: [
    ['Help.', 'Lift before the corner, not in it. And let me at that engine.', { fix: 45 }], ['Sympathy.', 'There, there. Now get out of my chair.', { f: 6 }], ['A pudding.', 'Good answer. Eat, and then go and embarrass somebody.', { fix: 20, f: 4 }]] },
  { who: 'nan', when: 'won', q: 'Not bad. In my day we did it without tyres. What will you do with the money?', a: [
    ['Put it into the car.', 'Good. Tell them at the parts counter that Nan sent you.', { b: 110 }], ['Put it into cargo.', 'Risky. I made more from salt fish than from trophies.', { tip: 1, b: 40 }], ['Have a very long bath.', 'Wisest thing anybody has said in this garage.', { f: 6, h: -8 }]] },
  { who: 'nan', when: 'hurt', q: 'You bent it. I have bent better. Do you know why they keep hitting you?', a: [
    ['Because I drive in a straight line.', 'Because you drive in a straight line! Weave a bit!', { fix: 35 }], ['Because I am good-looking.', 'Your car is not. It has no front.', { f: 7, fix: 10 }], ['Because I hit them first.', 'Then hit them harder. That is just arithmetic.', { p: { k: 'wreck', n: 1, b: 170, f: 5 }, ammo: 1 }]] },
  { who: 'nan', when: 'any', q: 'The mountain grumbles before every season. Do you think it is angry?', a: [
    ['It is hungry.', 'Then do not go over the edge, dear.', { f: 5 }], ['It is a fan.', 'Then wave to it. I always did. It only got one of us.', { f: 8 }], ['It is geology.', 'So was my first car.', { f: 2, b: 50 }]] },
  { who: 'nan', when: 'podium', q: 'You got on the box. Do you know what comes after a good race?', a: [
    ['A better one.', 'That is the spirit. Third or higher, or you do my dishes.', { p: { k: 'place', n: 3, b: 200, f: 6 } }], ['Maintenance.', 'Finally, somebody who listens. Hand me the big spanner.', { fix: 60 }], ['Hubris.', 'Fancy word. Same ditch.', { f: 6, b: 20 }]] },
  { who: 'nan', when: 'any', q: 'If you had to race against me at my best, what would you carry on the back?', a: [
    ['Tar.', 'Sensible. It is cheap and it makes people honest.', { b: 60 }], ['Urchins.', 'Nasty. We would have got on.', { ammo: 1 }], ['Nothing. You would never be behind me.', 'Oh, I like you.', { f: 8, n: 1 }]] },
];

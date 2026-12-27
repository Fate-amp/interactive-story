import "dotenv/config";
import { prisma } from "../db.js";

// Every story: scene 0 is the start, scenes 8-10 are endings.
// choices[i] holds the two choices leaving scenes[i].
const stories = [
  {
    title: "The Last Signal from Europa",
    summary: "Your crewmate is missing under the ice, and something is answering in her voice.",
    scenes: [
      { title: "Dead Air", content: "Commander Ines went under the ice nine hours ago. Your radio crackles: it is her voice, calmly asking you to open the airlock. The airlock camera shows nobody." },
      { title: "The Mission Log", content: "The last entry is timestamped tomorrow. It reads: 'Do not trust the second voice.' It does not say which one is second." },
      { title: "The Ice Shaft", content: "Her tether hangs into black water, still taut. Every few seconds, something tugs it three times." },
      { title: "The Deleted Footage", content: "You recover a clip: Ines, smiling at a blue light beneath the ice. Then she removes her glove, and nothing bad happens." },
      { title: "The Second Voice", content: "A new transmission cuts in. It is also Ines, hoarse and terrified: 'Whatever is talking to you learned from me.'" },
      { title: "Below the Shelf", content: "Your lamp finds a city of glowing filaments. They pulse in the rhythm of your own heartbeat." },
      { title: "The Airlock", content: "Someone stands outside in Ines's suit. The visor is fogged from the inside. Your hand rests on the release." },
      { title: "The Transmitter", content: "Earth is listening. One message could bring rescue, or bring thousands of people to whatever lives here." },
      { title: "Two of Her", content: "The door opens and Ines collapses inside, alive. Behind you, the radio keeps speaking in her voice, thanking you for the lesson in trust.", isEnding: true },
      { title: "Quarantine", content: "You send one word: 'Stay.' Europa will remain unvisited, and you will remain with it. That night, the voice wishes you goodnight.", isEnding: true },
      { title: "First Contact", content: "You send everything. Forty-one minutes later Earth replies, in Ines's voice: 'We're so glad you called.'", isEnding: true },
    ],
    choices: [
      [[1, "Check the mission log"], [2, "Go to the ice shaft"]],
      [[3, "Recover the deleted footage"], [4, "Answer on another channel"]],
      [[4, "Call down the tether"], [5, "Dive after her"]],
      [[6, "Head to the airlock"], [7, "Warn Earth"]],
      [[6, "Trust the calm voice"], [7, "Trust the frightened voice"]],
      [[6, "Surface and check the airlock"], [7, "Report the city"]],
      [[8, "Open the door"], [9, "Seal it for good"]],
      [[9, "Tell Earth to stay away"], [10, "Send all the data"]],
      [[0, "Play again"], [6, "Return to the airlock"]],
      [[0, "Play again"], [7, "Return to the transmitter"]],
      [[0, "Play again"], [7, "Unsend... if you can"]],
    ],
  },
  {
    title: "The Memory Broker of Montmartre",
    summary: "In a Paris where memories are sold, you discover one of yours is missing.",
    scenes: [
      { title: "The Receipt", content: "You find a receipt in your coat: one memory sold, 40,000 euros, your signature. You have no idea what you gave up." },
      { title: "The Broker's Shop", content: "Glass vials line the walls, each glowing faintly. The broker smiles: 'You asked me never to sell it back to you.'" },
      { title: "Your Apartment", content: "There are two toothbrushes by the sink. You live alone. Don't you?" },
      { title: "The Vault", content: "You find your vial. A label in your own handwriting says: 'You will want to open this. Think first.'" },
      { title: "The Buyer", content: "An elderly woman has been living your memory every evening. 'It is the happiest thing I own,' she says." },
      { title: "The Voicemail", content: "A stranger's voice, warm and tired: 'If you've forgotten me, it worked. Please don't come looking.'" },
      { title: "The Pont des Arts", content: "At dusk, a man stops mid-step when he sees you. His face means nothing to you, yet your hands start shaking." },
      { title: "The Auction", content: "Your memory is the final lot tonight. Beside you, the woman who has been reliving it raises her paddle." },
      { title: "Begin Again", content: "You do not ask who you were to each other. You ask if he would like a coffee. He laughs, crying a little, and says yes.", isEnding: true },
      { title: "The Kept Promise", content: "You walk away and leave the past sealed. Some nights you set out two cups without knowing why.", isEnding: true },
      { title: "Everything Returns", content: "The vial breaks against your lips. You get back the love, and also the reason you sold it. You would not trade either now.", isEnding: true },
    ],
    choices: [
      [[1, "Visit the broker"], [2, "Search your apartment"]],
      [[3, "Sneak into the vault"], [4, "Demand the buyer's name"]],
      [[4, "Trace the money"], [5, "Play the old voicemail"]],
      [[6, "Leave and clear your head"], [7, "Take the vial to auction"]],
      [[6, "Ask where she sees him"], [7, "Follow her tonight"]],
      [[6, "Trace the call"], [7, "Find the memory first"]],
      [[8, "Speak to him"], [9, "Walk past"]],
      [[9, "Let her keep it"], [10, "Outbid her"]],
      [[0, "Play again"], [6, "Return to the bridge"]],
      [[0, "Play again"], [7, "Reconsider the auction"]],
      [[0, "Play again"], [7, "Return to the bidding"]],
    ],
  },
  {
    title: "The Dragon's Accountant",
    summary: "A dragon's hoard does not add up, and you have until sunrise to explain why.",
    scenes: [
      { title: "The Summons", content: "Vermithrax the Terrible looms over you. 'One coin is missing,' she says. 'Find it by sunrise or become breakfast.'" },
      { title: "The Ledger", content: "Three centuries of records, all immaculate, except for a tiny claw-shaped smudge on last Tuesday." },
      { title: "The Hoard", content: "You wade through gold. Somewhere under a pile of crowns, something is snoring." },
      { title: "The Goblin Intern", content: "Pip bursts into tears. 'I only borrowed it! My village needed a well.'" },
      { title: "The Tiny Dragon", content: "A hatchling the size of a cat is curled around one coin. Vermithrax has never mentioned a child." },
      { title: "The Knight", content: "Sir Gareth hides behind a tapestry. He came to slay the dragon but got lost and is now very hungry." },
      { title: "The Confrontation", content: "Sunrise is close. Vermithrax lowers her enormous head. 'Well? Who took it?'" },
      { title: "The Proposal", content: "You realise the hoard earns nothing just lying there. You could pitch the dragon an idea, if you dare." },
      { title: "Breakfast Postponed", content: "You tell the truth. After a long silence, she asks how much a well costs, then quietly pays for twelve.", isEnding: true },
      { title: "Family Business", content: "The kingdom's first Dragon Bank opens in spring. You are Chief Accountant. Uneaten, and with dental cover.", isEnding: true },
      { title: "Hostile Takeover", content: "Your compound interest chart is so persuasive that Vermithrax buys the kingdom. The king now reports to you.", isEnding: true },
    ],
    choices: [
      [[1, "Audit the ledger"], [2, "Count the hoard"]],
      [[3, "Question the intern"], [4, "Follow the claw marks"]],
      [[4, "Follow the snoring"], [5, "Check behind the tapestry"]],
      [[6, "Report to the dragon"], [7, "Think of a better way"]],
      [[6, "Wake the mother"], [7, "Plan for the child's future"]],
      [[6, "Present the suspect"], [7, "Recruit him as a partner"]],
      [[8, "Tell the whole truth"], [9, "Offer to manage the money"]],
      [[9, "Propose a village bank"], [10, "Show her compound interest"]],
      [[0, "Play again"], [6, "Face the dragon again"]],
      [[0, "Play again"], [7, "Revise your pitch"]],
      [[0, "Play again"], [7, "Try a humbler pitch"]],
    ],
  },
  {
    title: "Loop 47",
    summary: "The metro keeps arriving at the same station, and only you seem to notice.",
    scenes: [
      { title: "Next Stop, Again", content: "'Next stop: Châtelet.' You have heard it 46 times. The tally is scratched into your own palm." },
      { title: "The Violinist", content: "He stops playing. 'You usually ignore me,' he says. 'This is new.'" },
      { title: "The Emergency Brake", content: "You pull it. The train does not slow, but every passenger turns to look at you at once." },
      { title: "The Unfinished Song", content: "He has never reached the last bar. The train always resets one note early." },
      { title: "The Girl with the Red Bag", content: "She shows you her palm: 112 marks. 'I stopped trying to get off,' she whispers." },
      { title: "The Driver's Cab", content: "The seat is empty. A note on the dashboard reads: 'The doors open for whoever stops running.'" },
      { title: "The Final Note", content: "The carriage falls silent. The violin is in the air, the girl is watching, and the announcement is about to begin." },
      { title: "The Open Door", content: "Between stations, one door slides open onto darkness and the smell of rain." },
      { title: "Everyone Off", content: "You hum the missing note. The whole carriage joins in, the train stops, and hundreds of strangers step out blinking.", isEnding: true },
      { title: "The New Conductor", content: "You stay, so the others can leave. 'Next stop: home,' you announce, and for them it is true.", isEnding: true },
      { title: "Tuesday Morning", content: "You jump and land in your own bed. It is Tuesday at last. Your palm is clean, but you can't stop humming.", isEnding: true },
    ],
    choices: [
      [[1, "Talk to the violinist"], [2, "Pull the emergency brake"]],
      [[3, "Ask about his song"], [4, "Ask who else remembers"]],
      [[4, "Approach the one who looks away"], [5, "Force the cab door"]],
      [[6, "Help him finish"], [7, "Look for another way out"]],
      [[6, "Bring her to the violinist"], [7, "Try the doors together"]],
      [[6, "Stop running and listen"], [7, "Release the door lock"]],
      [[8, "Sing the last note"], [9, "Take over the announcement"]],
      [[9, "Hold the door for others"], [10, "Jump"]],
      [[0, "Ride again"], [6, "Return to the final note"]],
      [[0, "Ride again"], [7, "Return to the open door"]],
      [[0, "Ride again"], [7, "Wake up back at the door"]],
    ],
  },
];

try {
  for (const seed of stories) {
    const existingStory = await prisma.story.findFirst({
      where: { title: seed.title },
      select: { id: true },
    });

    if (existingStory) {
      console.log(`Skipped existing story: ${seed.title}`);
      continue;
    }

    await prisma.$transaction(async (tx) => {
      const story = await tx.story.create({
        data: { title: seed.title, summary: seed.summary },
      });

      const scenes = [];
      for (const sceneData of seed.scenes) {
        scenes.push(
          await tx.scene.create({ data: { ...sceneData, storyId: story.id } }),
        );
      }

      for (const [fromIndex, choices] of seed.choices.entries()) {
        for (const [toIndex, text] of choices) {
          await tx.choice.create({
            data: {
              text,
              fromSceneId: scenes[fromIndex].id,
              toSceneId: scenes[toIndex].id,
            },
          });
        }
      }

      await tx.story.update({
        where: { id: story.id },
        data: { startSceneId: scenes[0].id },
      });
    });

    console.log(`Created story: ${seed.title}`);
  }
} finally {
  await prisma.$disconnect();
}
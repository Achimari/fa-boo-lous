import type { Meme } from "../lesson";
import type { Activity, Block, Studio } from "../studio/types";
import { memes } from "./beauty";
type StoryBlock = Extract<Block, { kind: "story-quiz" }>;
const pic = (key: keyof typeof memes, caption: string): Meme => ({
  ...memes[key],
  caption,
});
const scene = (
  id: string,
  setting: string,
  lines: [string, string][],
  q: string,
  options: [string, string, string],
  answer: number,
  why: string,
  meme?: Meme,
): StoryBlock => ({
  id,
  kind: "story-quiz",
  title: q,
  setting,
  lines: lines.map(([speaker, text]) => ({ speaker, text })),
  question: {
    id,
    type: "choice",
    q,
    options: options.map((text) => ({ text })),
    answer,
    why,
    meme,
  },
});
const chapter = (
  id: string,
  tag: string,
  title: string,
  blocks: StoryBlock[],
  discuss: string,
): Activity => ({
  id: "story-" + id,
  tag,
  title,
  doing: "Read the messages. Choose one answer. Follow the next clue.",
  minutes: 3,
  grouping: "class / pairs",
  blocks,
  discuss,
  support: ["I think it is…", "The message says…"],
  teacher:
    "Read each short scene aloud. Check story details, not personal taste. Wrong answers can be retried. A chapter is complete when both answers have been checked correctly. Optional partner talk is ungraded.",
});
export const beautyChapters: Activity[] = [
  chapter(
    "invite",
    "1",
    "The invitation",
    [
      scene(
        "photo-day-1a",
        "Monday morning. Maya and Noah get a message from their class teacher.",
        [
          [
            "Teacher",
            "Photo Day is on Friday! Our theme is “Show the real you.”",
          ],
          [
            "Maya",
            "I love my blue hoodie. I want to wear it in the class photo.",
          ],
        ],
        "What is the class getting ready for?",
        ["A sports race", "A class photo", "A cooking show"],
        1,
        "They are getting ready for Photo Day on Friday.",
        pic("mirror", "Me: outfit ready. Teacher: the photo is at 8 a.m."),
      ),
      scene(
        "photo-day-1b",
        "Noah has an idea. He opens a photo app called MirrorMix.",
        [
          ["Noah", "Let’s use this app to plan our picture."],
          ["MirrorMix", "PERFECT LOOK: everyone should wear the same thing."],
          ["Maya", "Wait… our teacher said “Show the real you.”"],
        ],
        "Which two messages are different?",
        [
          "The teacher wants different styles; the app wants one style.",
          "The teacher wants a cake; the app wants a dog.",
          "Both messages say everyone must look the same.",
        ],
        0,
        "The teacher welcomes personal style. The app tells everyone to look the same.",
      ),
    ],
    "What would you wear in a class photo?",
  ),
  chapter(
    "mirror",
    "2",
    "The perfect-look button",
    [
      scene(
        "photo-day-2a",
        "Maya tries the app’s shiny “Perfect Look” button.",
        [
          ["Maya", "The app changed my hoodie from blue to pink!"],
          [
            "Noah",
            "Pink is my favourite. Blue is yours. We like different colours.",
          ],
        ],
        "Which colour does Maya like?",
        ["Gold", "Pink", "Blue"],
        2,
        "Maya likes blue. Noah likes pink.",
        pic("filter", "Me trying one filter. Also me: checking it 47 times."),
      ),
      scene(
        "photo-day-2b",
        "Maya looks at the changed picture, then at her real hoodie.",
        [
          ["Maya", "I still like my blue hoodie."],
          ["Noah", "That’s okay. We don’t have to like the same colour."],
        ],
        "Does the story say one colour is beautiful for everyone?",
        [
          "No. Maya and Noah like different colours.",
          "Yes. Everyone must like pink.",
          "Yes. Everyone must like blue.",
        ],
        0,
        "They can have different favourites. Neither person has to copy the other.",
      ),
    ],
    "Name one colour you like. Your partner may choose a different one.",
  ),
  chapter(
    "shoes",
    "3",
    "The shoe disaster",
    [
      scene(
        "photo-day-3a",
        "On Tuesday, Maya sees the same silver shoes in lots of posts.",
        [
          ["Maya", "These shoes are everywhere. They’re a trend!"],
          ["Noah", "You tried them yesterday. You said they hurt your feet."],
        ],
        "What does “a trend” mean here?",
        [
          "Something only Maya owns",
          "Something popular at the moment",
          "Something nobody has seen",
        ],
        1,
        "A trend is something popular at the moment.",
        pic(
          "oldPhotos",
          "Me buying the trending shoes. My feet: we need to talk.",
        ),
      ),
      scene(
        "photo-day-3b",
        "Maya looks at two pairs: the painful silver shoes and her old yellow trainers.",
        [
          ["Maya", "My yellow trainers are comfortable. I can jump in them!"],
          ["Noah", "Wear the pair you like. We’ll be standing for the photo."],
        ],
        "Which shoes does Maya choose?",
        [
          "The silver shoes that hurt",
          "Noah’s pink slippers",
          "Her comfortable yellow trainers",
        ],
        2,
        "She chooses the yellow trainers because they feel comfortable.",
      ),
    ],
    "What is more useful on a long walk: comfortable shoes or popular shoes?",
  ),
  chapter(
    "gallery",
    "4",
    "Clues from the gallery",
    [
      scene(
        "photo-day-4a",
        "On Wednesday, Rio shows the class pictures of different styles around the world.",
        [
          [
            "Rio",
            "This Kayan picture shows brass neck ornaments. This Mwila picture shows decorated hair.",
          ],
          ["Maya", "There are so many ways to dress and decorate ourselves."],
        ],
        "What does Rio show in the Kayan picture?",
        ["Brass neck ornaments", "Silver trainers", "A school uniform"],
        0,
        "The selected Kayan picture shows brass neck ornaments.",
        pic("watching", "Me looking for one clue. My brain: detective mode."),
      ),
      scene(
        "photo-day-4b",
        "Noah notices facial ornaments in a Yanomami picture.",
        [
          ["Noah", "Can one picture tell us everything about this person?"],
          [
            "Rio",
            "No. We can describe what we see. We can ask questions instead of guessing.",
          ],
        ],
        "Which sentence only describes what is visible?",
        [
          "This person must think exactly like me.",
          "Everyone in this community is the same.",
          "This person is wearing facial ornaments.",
        ],
        2,
        "“Wearing facial ornaments” describes the picture. It does not guess a person’s feelings or life.",
      ),
    ],
    "Tell your partner one thing you can see in a picture, without guessing.",
  ),
  chapter(
    "cup",
    "5",
    "The chipped cup",
    [
      scene(
        "photo-day-5a",
        "Back at school, Noah takes a chipped cup out of his bag.",
        [
          ["Maya", "Why did you bring an old cup for Photo Day?"],
          [
            "Noah",
            "My grandad gave it to me. We used to paint together. It reminds me of him.",
          ],
        ],
        "Why is the cup special to Noah?",
        [
          "It reminds him of his grandad.",
          "It was the most expensive cup.",
          "The app told him to buy it.",
        ],
        0,
        "The cup matters to Noah because of a happy memory.",
        pic("vocab", "Me: just an old cup. Noah: the whole backstory."),
      ),
      scene(
        "photo-day-5b",
        "Maya sees blue and yellow paint marks on the cup.",
        [
          [
            "Maya",
            "I understand now. Something can be special even if it isn’t perfect.",
          ],
          ["Noah", "Exactly! I want the cup in our photo."],
        ],
        "What does Maya understand?",
        [
          "Only new things can be special.",
          "A happy memory can make an old object special.",
          "All chipped cups must be thrown away.",
        ],
        1,
        "Noah’s memory makes this imperfect cup special to him.",
      ),
    ],
    "Choose a fictional object with a happy memory. Tell your partner its story.",
  ),
  chapter(
    "filter",
    "6",
    "Something is missing",
    [
      scene(
        "photo-day-6a",
        "On Thursday, MirrorMix makes a practice photo. Everyone has the same face.",
        [
          ["Maya", "My freckles are gone!"],
          ["Noah", "And my glasses are missing. This photo has been edited."],
        ],
        "What does “edited” mean here?",
        ["Printed on paper", "Taken on Friday", "Changed by the app"],
        2,
        "The app changed the photo: it removed freckles and glasses.",
        pic(
          "wrong",
          "When the filter removes the glasses I need to see the filter.",
        ),
      ),
      scene(
        "photo-day-6b",
        "Maya finds a note under the practice photo.",
        [
          ["MirrorMix", "Automatic changes: one face, one outfit, one look."],
          [
            "Maya",
            "That explains it! The app changed our photo automatically.",
          ],
        ],
        "Who changed the practice photo?",
        ["Their teacher", "The MirrorMix app", "Noah’s grandad"],
        1,
        "The note says the app made automatic changes.",
      ),
    ],
    "What changed in the practice photo? Say one detail from the messages.",
  ),
  chapter(
    "message",
    "7",
    "The mystery message",
    [
      scene(
        "photo-day-7a",
        "A new message appears: “Only one look wins!” Maya thinks Noah sent it.",
        [
          ["Maya", "Noah, did you write this?"],
          [
            "Noah",
            "No. Look at the sender. It says “MirrorMix automatic message.”",
          ],
        ],
        "Who sent “Only one look wins”?",
        ["Maya", "Noah", "MirrorMix"],
        2,
        "The sender is MirrorMix. Noah did not write the message.",
        pic(
          "suspicious",
          "The mysterious fashion expert was… an automatic message.",
        ),
      ),
      scene(
        "photo-day-7b",
        "Maya realises she guessed before checking the message.",
        [
          ["Maya", "Sorry, Noah. I should have checked the sender first."],
          ["Noah", "Thanks for asking. Let’s fix the photo together."],
        ],
        "What helped them solve this part of the mystery?",
        [
          "Checking who sent the message",
          "Buying another pair of shoes",
          "Asking everyone to look the same",
        ],
        0,
        "They checked the sender instead of guessing.",
        pic(
          "confident",
          "Me before checking the sender: 100% confidence. 0% evidence.",
        ),
      ),
    ],
    "Someone sends a confusing message. What could you check first?",
  ),
  chapter(
    "poster",
    "8",
    "A new plan",
    [
      scene(
        "photo-day-8a",
        "Maya and Noah switch off automatic changes and plan the real photo.",
        [
          ["Maya", "Blue hoodie, yellow trainers, real freckles. That’s me!"],
          ["Noah", "My pink jacket, my glasses and Grandad’s cup. That’s me!"],
        ],
        "Which plan matches “Show the real you”?",
        [
          "Let the app give everyone one face.",
          "Keep their own clothes and personal objects.",
          "Hide every detail that makes them different.",
        ],
        1,
        "Their plan keeps the details they chose for themselves.",
        pic("decision", "Our team protecting everyone’s favourite outfit."),
      ),
      scene(
        "photo-day-8b",
        "Their friend Zara arrives wearing a handmade hat.",
        [
          ["Zara", "Can I wear this? I made it myself."],
          ["Maya", "Of course! Tell us how you made it."],
        ],
        "What does Maya ask Zara about?",
        [
          "How she made her hat",
          "How much she weighs",
          "Why she is not copying everyone else",
        ],
        0,
        "Maya is curious about Zara’s creativity, so she asks about the hat.",
      ),
    ],
    "Give a compliment about something a person made or did.",
  ),
  chapter(
    "photo",
    "9",
    "Photo Day!",
    [
      scene(
        "photo-day-9a",
        "It is Friday. The class takes a photo without MirrorMix’s automatic changes.",
        [
          [
            "Teacher",
            "I see different colours, different clothes and lots of smiles. This is our class!",
          ],
          [
            "Maya",
            "We checked the app, solved the message mystery and made our own plan.",
          ],
        ],
        "Which order matches the story?",
        [
          "Photo Day → strange app → invitation",
          "Strange app → Photo Day → invitation",
          "Invitation → strange app → Photo Day",
        ],
        2,
        "First came the invitation, then the strange app, and finally Photo Day.",
        pic(
          "party",
          "One class photo. Zero matching outfits. Mission complete.",
        ),
      ),
      {
        ...scene(
          "photo-day-9b",
          "Maya and Noah look at the finished class photo.",
          [
            ["Maya", "We don’t all like the same look."],
            [
              "Noah",
              "And we can still be friends. Different looks. Same team.",
            ],
          ],
          "What do Maya and Noah learn?",
          [
            "Everyone needs the same favourite style.",
            "Friends can like different things and respect each other.",
            "An app should choose everybody’s clothes.",
          ],
          1,
          "They learn that different tastes can belong in the same group.",
          pic(
            "outfit",
            "Me wearing what I like, after finally closing the app.",
          ),
        ),
        ending:
          "Maya kept her blue hoodie. Noah kept his glasses and his cup. The mystery is solved, and everyone belongs in the photo.",
      },
    ],
    "Finish: “My favourite part of the story was… because…”",
  ),
];

type Clip = { name: string; start: number; end: number; note: string };
export function createBeautyStory(clips: Clip[]): Studio {
  const activities = beautyChapters.map((a) => ({
    ...a,
    blocks: [...a.blocks],
  }));
  activities[3].blocks.push({
    id: "photo-day-gallery-clips",
    kind: "video",
    prompt:
      "Optional gallery visit. Choose a short clip, then describe one thing you can see.",
    clips: clips.map((c) => ({ ...c, youtube: "EBKT8MegMus" })),
  });
  return {
    look: "beauty",
    name: "The Photo Day Mystery",
    tagline: "One strange app. Two friends. Nine short chapters.",
    label: "A fictional story · read, choose, solve",
    activities,
    teacherExtras: [
      {
        title: "How to play the story",
        text: [
          "Read each scene together, or let pairs read Maya and Noah’s lines. Each block asks one simple question with three choices.",
          "Check answers to unlock meme reactions. Wrong answers can be tried again. Preferences and partner discussion are ungraded.",
          "The gallery clips are optional. Keep the verified start/end times. Memes are about the learners and fictional app, never the people in the gallery.",
        ],
      },
    ],
  };
}

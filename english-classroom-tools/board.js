const byId = id => document.getElementById(id);
const playerSelect = byId("board-team");
const sizeInput = byId("board-size");
const tokenIcons = ["🚗", "🚀", "🐱", "🐶", "🐼", "🐸", "⭐", "⚽"];
const tokenSelect = byId("board-token");
tokenSelect.replaceChildren(...tokenIcons.map(icon => new Option(icon, icon)));
let tokens = [];
const playerLabel = index => "Player " + (index + 1);
let positions = [];
function registerPlayers() {
  positions = Array(sizeInput.valueAsNumber).fill(0);
  tokens = positions.map((_, index) => tokens[index] ?? tokenIcons[index % tokenIcons.length]);
  playerSelect.replaceChildren(...positions.map((_, index) => new Option(playerLabel(index), index)));
  syncToken();
  showTask(0);
  renderBoard();
}
byId("board-players").addEventListener("submit", event => {
  event.preventDefault();
  registerPlayers();
  byId("board-status").textContent = "Ready to play!";
});
function syncToken() {
  tokenSelect.value = tokens[Number(playerSelect.value)];
}
playerSelect.addEventListener("change", () => {
  syncToken();
  showTask(positions[Number(playerSelect.value)]);
  renderBoard();
});
tokenSelect.addEventListener("change", () => {
  tokens[Number(playerSelect.value)] = tokenSelect.value;
  renderBoard();
});
const everydayTasks = [
  ["Start", "", ""],
  ["Favorite Color", "What color do you like? Say why.","I like blue because it makes me feel calm."],
  ["How You Feel", "How do you feel today? Say why.","I’m happy because it’s sunny today."],
  ["Favorite Food", "Ask your partner what food they like. Then say what food you like.","What food do you like? I like curry."],
  ["What You Can Do", "Say one thing you can do. Ask if your partner can do it, too.","I can swim. Can you swim?"],
  ["Morning Routine", "Say what time you get up and what you do next.","I get up at seven. Then I eat breakfast."],
  ["Birthdays", "Ask your partner when their birthday is. Then say your birthday month.","When is your birthday? Mine is in May."],
  ["Yesterday", "Say two things you did yesterday.","I watched TV and played soccer yesterday."],
  ["Favorite Subject", "Ask about your partner’s favorite subject. Then ask why.","What’s your favorite subject? Why do you like it?"],
  ["Music", "Talk about a song or singer you like. When do you listen?","I like this song. I listen to it after school."],
  ["Sunday Plans", "Say what you will do on Sunday. Ask your partner about their plans.","I’m going to play tennis on Sunday. How about you?"],
  ["Say It Again", "Ask a question. Then pretend you didn’t hear the answer and ask your partner to say it again.","What did you do yesterday? Sorry, could you say that again?"],
  ["Guess the Animal", "Give two clues. Ask your partner to guess the animal.","It has long ears. It can jump. What is it?"],
  ["Breakfast", "Say what you ate this morning. Ask your partner what they ate.","I ate toast this morning. What did you eat?"],
  ["Sports", "Name two sports. Say which one you like better and why.","I like tennis more than soccer because it’s exciting."],
  ["Your Room", "Name one thing in your room. Say where it is.","There is a clock on my desk."],
  ["Weather", "Say what the weather is like. Suggest something to do.","It’s sunny today. Let’s play outside."],
  ["After School", "What do you do after school? Say how often you do it.","I usually read after school."],
  ["Favorite Season", "Name your favorite season. Say what you can do in that season.","I like winter because I can go skiing."],
  ["Travel", "Where do you want to go? What do you want to do there?","I want to go to Canada. I want to see Niagara Falls."],
  ["Favorite Fruit", "Ask your partner about their favorite fruit. Then ask one more question.","What’s your favorite fruit? Do you eat it every day?"],
  ["A Gift", "What gift do you want? Say what you want to do with it.","I want a camera. I want to take pictures."],
  ["Last Weekend", "Say what you did last weekend and how it was.","I went to the park. It was fun."],
  ["Directions", "Ask how to get to the station. Your partner gives two directions.","How do I get to the station? Go straight and turn left."],
  ["Your Town", "Choose a place in your town. Say what people can do there.","Visit our library. You can read many books there."],
  ["A Future Goal", "Say what you want to do in the future. What can you do now to get ready?","I want to be a chef. I can practice cooking at home."],
  ["Make Plans", "Invite your partner to do something. Your partner asks what time or suggests another day.","Would you like to play soccer? Sure. What time?"],
  ["Today’s English", "Say what you did well today and what you want to practice next.","I asked a question in English. Next time, I want to speak louder."],
  ["Good Job!", "Tell your partner one thing they did well in English.","You spoke clearly. I liked your example."],
  ["Finish", "", ""],
];
// Each season has seven activities used in four different speaking tasks.
const seasonalActivities = {
  spring: [
    ["Cherry Blossoms", "🌸", "take pictures of cherry blossoms", "took pictures of cherry blossoms"],
    ["A Picnic", "🧺", "have a picnic", "had a picnic"],
    ["Gardening", "🌱", "plant flowers", "planted flowers"],
    ["A New Class", "📚", "meet new classmates", "met new classmates"],
    ["A Bike Ride", "🚲", "ride a bike in the park", "rode a bike in the park"],
    ["Strawberries", "🍓", "pick strawberries", "picked strawberries"],
    ["Spring Cleaning", "🧹", "tidy up", "tidied up"],
  ],
  summer: [
    ["Swimming", "🏊", "swim at the pool", "swam at the pool"],
    ["Fireworks", "🎆", "watch fireworks", "watched fireworks"],
    ["Shaved Ice", "🍧", "eat shaved ice", "ate shaved ice"],
    ["The Beach", "🏖️", "go to the beach", "went to the beach"],
    ["Summer Festival", "🏮", "visit a summer festival", "visited a summer festival"],
    ["Camping", "⛺", "go camping", "went camping"],
    ["Summer Reading", "📖", "read a book", "read a book"],
  ],
  autumn: [
    ["Autumn Leaves", "🍁", "look at the autumn leaves", "looked at the autumn leaves"],
    ["Apples", "🍎", "pick apples", "picked apples"],
    ["Sports Day", "🏃", "run in a race", "ran in a race"],
    ["Halloween", "🎃", "make a Halloween costume", "made a Halloween costume"],
    ["Sweet Potatoes", "🍠", "eat roasted sweet potatoes", "ate roasted sweet potatoes"],
    ["Hiking", "🥾", "go hiking", "went hiking"],
    ["School Festival", "🎵", "sing at the school festival", "sang at the school festival"],
  ],
  winter: [
    ["A Snowman", "⛄", "build a snowman", "built a snowman"],
    ["Ice Skating", "⛸️", "go ice skating", "went ice skating"],
    ["Hot Chocolate", "☕", "drink hot chocolate", "drank hot chocolate"],
    ["Winter Lights", "✨", "see the winter lights", "saw the winter lights"],
    ["New Year Cards", "✉️", "send New Year cards", "sent New Year cards"],
    ["A Hot Meal", "🍲", "make soup", "made soup"],
    ["Winter Break", "🎬", "watch a movie at home", "watched a movie at home"],
  ],
};
const seasonalRounds = [
  ["Plans", activity => `Use “${activity}” to say what you want to do.`, activity => `I want to ${activity}.`],
  ["Invite", activity => `Invite someone to ${activity}.`, activity => `Would you like to ${activity} with me?`],
  ["Experience", activity => `Imagine you did this yesterday. Say what you did: ${activity}.`, (_, past) => `I ${past} yesterday.`],
  ["Ask", activity => `Ask someone if they like to ${activity}.`, activity => `Do you like to ${activity}?`],
];
const themeSelect = byId("board-theme");
let tasks = everydayTasks;

themeSelect.addEventListener("change", () => {
  const activities = seasonalActivities[themeSelect.value];
  tasks = activities ? [
    everydayTasks[0],
    ...seasonalRounds.flatMap(([skill, prompt, example]) =>
      activities.map(([title, icon, activity, past]) => [
        `${title} · ${skill}`, prompt(activity), example(activity, past), icon,
      ])),
    everydayTasks.at(-1),
  ] : everydayTasks;
  showTask(positions[Number(playerSelect.value)]);
  byId("board-status").textContent = `Theme: ${themeSelect.selectedOptions[0].textContent}.`;
  renderBoard();
});

function showTask(place) {
  const [title, prompt, example] = tasks[place];
  byId("board-task").hidden = !prompt;
  byId("board-task-title").textContent = title;
  byId("board-task-prompt").textContent = prompt;
  byId("board-task-example").textContent = example;
  byId("board-task-hint").open = false;
}
const exampleDialog = byId("board-example-dialog");
exampleDialog.addEventListener("keydown", event => {
  if (event.key === "Escape") event.stopPropagation();
});
exampleDialog.addEventListener("click", event => {
  if (event.target !== exampleDialog) return;
  const bounds = exampleDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) exampleDialog.close();
});
function openExample(place) {
  const [title, prompt, example] = tasks[place];
  if (!example || !positions.includes(place) || exampleDialog.open) return;
  byId("board-example-title").textContent = `Space ${place}: ${title}`;
  byId("board-example-prompt").textContent = prompt;
  byId("board-example-answer").textContent = example;
  exampleDialog.showModal();
}
const illustrations = ["🏁", "🎨", "😊", "🍎", "⭐", "🕒", "🎂", "📅", "📚", "🎵", "☀️", "💬", "🐱", "🍞", "⚽", "🏠", "🌦️", "🎒", "🍁", "🗺️", "🍇", "🎁", "🚲", "🧭", "🏙️", "🚀", "🤝", "✏️", "👏", "🏆"];
function renderBoard() {
  byId("board-grid").replaceChildren(...tasks.map(([title, , example, themeIcon], pos) => {
    const item = document.createElement("li");
    const row = Math.floor(pos / 6);
    const offset = pos % 6;
    item.style.setProperty("--board-row", row + 1);
    item.style.setProperty("--board-column", row % 2 === 0 ? offset + 1 : 6 - offset);
    const number = document.createElement("span");
    number.className = "square";
    number.textContent = pos === 0 ? "START" : pos === tasks.length - 1 ? "FINISH" : pos;
    const icon = document.createElement("span");
    icon.className = "board-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = themeIcon ?? illustrations[pos];
    const instruction = document.createElement("span");
    instruction.className = "board-prompt";
    instruction.textContent = title;
    item.append(number, icon, instruction);
    const players = positions.flatMap((place, index) => place === pos ? [index] : []);
    const selected = Number(playerSelect.value);
    const visible = players.length > 4
      ? [...players.filter(index => index === selected), ...players.filter(index => index !== selected)].slice(0, 3)
      : players;
    visible.forEach(index => {
      const marker = document.createElement("span");
      marker.className = "piece";
      marker.dataset.team = index % 4 + 1;
      marker.textContent = tokens[index] + " " + (index + 1);
      item.append(marker);
    });
    if (players.length > visible.length) {
      const others = document.createElement("span");
      others.className = "piece";
      others.textContent = "+" + (players.length - visible.length) + " more";
      item.append(others);
    }
    if (players.length && example) {
      const show = document.createElement("button");
      show.className = "board-example-button";
      show.type = "button";
      show.textContent = "Example";
      show.setAttribute("aria-label", `Show example for space ${pos}: ${title}`);
      show.setAttribute("aria-haspopup", "dialog");
      show.addEventListener("click", () => openExample(pos));
      item.append(show);
    }
    return item;
  }));
}
function randomIndex(length) { return Math.floor(Math.random() * length); }
byId("roll").addEventListener("click", () => {
  const team = Number(byId("board-team").value);
  const goal = tasks.length - 1;
  if (positions[team] === goal) {
    byId("board-status").textContent = playerLabel(team) + " is already at the finish.";
    return;
  }
  const roll = 1 + randomIndex(6);
  positions[team] = Math.min(goal, positions[team] + roll);
  const place = positions[team];
  byId("board-status").textContent = playerLabel(team) + " rolled a " + roll + ". " +
    (place === goal ? "You reached the finish!" : "Space " + place + ": " + tasks[place][0]);
  showTask(place);
  renderBoard();
});
byId("board-reset").addEventListener("click", () => {
  positions.fill(0);
  showTask(0);
  byId("board-status").textContent = "Everyone is back at Start.";
  renderBoard();
});
registerPlayers();

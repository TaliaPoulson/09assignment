const cards = document.querySelector("#cards");
const buttonNav = document.querySelector("#buttonNav");

const filters = [
  { label: "All", value: "all" },
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Other", value: "other" }
];

const getGenderClass = gender => {
  switch (gender) {
    case "male":
      return "male-card";

    case "female":
      return "female-card";

    default:
      return "other-card";
  }
};

const filterPeople = filterValue => {
  if (filterValue === "all") {
    return people;
  }

  if (filterValue === "other") {
    return people.filter(
      person =>
        person.gender !== "male" &&
        person.gender !== "female"
    );
  }

  return people.filter(
    person => person.gender === filterValue
  );
};

const getCharacterNumber = person => {
  return Number(
    person.url.split("/").filter(Boolean).pop()
  );
};

const createCard = person => {
  const card = document.createElement("article");
  card.classList.add("card");
  card.classList.add(getGenderClass(person.gender));

  const image = document.createElement("img");
  const imageNumber = getCharacterNumber(person);

  image.src =
    `https://resources.dgmuvu.com/characters/${imageNumber}.jpg`;

  image.alt = `${person.name} from Star Wars`;
  image.loading = "lazy";

  const cardContent = document.createElement("div");
  cardContent.classList.add("card-content");

  const name = document.createElement("h3");
  name.textContent = person.name;

  const gender = document.createElement("p");
  gender.innerHTML =
    `<span>Gender:</span> ${person.gender}`;

  const height = document.createElement("p");
  height.innerHTML =
    `<span>Height:</span> ${person.height} cm`;

  const mass = document.createElement("p");
  mass.innerHTML =
    `<span>Mass:</span> ${person.mass} kg`;

  cardContent.appendChild(name);
  cardContent.appendChild(gender);
  cardContent.appendChild(height);
  cardContent.appendChild(mass);

  card.appendChild(image);
  card.appendChild(cardContent);

  return card;
};

const displayPeople = filterValue => {
  cards.innerHTML = "";

  const filteredPeople = filterPeople(filterValue);

  filteredPeople.forEach(person => {
    const card = createCard(person);
    cards.appendChild(card);
  });
};

const createButtons = () => {
  buttonNav.innerHTML = "";

  filters.forEach(filter => {
    const button = document.createElement("button");

    button.textContent = filter.label;
    button.type = "button";
    button.dataset.filter = filter.value;

    button.addEventListener("click", () => {
      const buttons =
        document.querySelectorAll("#buttonNav button");

      buttons.forEach(btn => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      displayPeople(filter.value);
    });

    buttonNav.appendChild(button);
  });

  const firstButton =
    buttonNav.querySelector("button");

  if (firstButton) {
    firstButton.classList.add("active");
  }
};

createButtons();
displayPeople("all");
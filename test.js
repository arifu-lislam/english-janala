const createElement = (arr) => {
  const htmlElements = arr.map((el) => `<span>${el} </span>`);
  console.log(htmlElements.join(" "));
};

const synonyms = ["first", "second", "third", "fourth"];
createElement(synonyms);

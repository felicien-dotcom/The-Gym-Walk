// let accessMainNav = document.getElementById("main-nav");
// console.log(accessMainNav);
// console.log(document.getElementsByClassName("category"));
// console.log(document.getElementsByTagName('a'));
// console.log(document.querySelector('a'));
// console.log(document.querySelectorAll('section'));

// // Updating using InnerHTML, textContent and innerText
// let checkInnerHtml = document.querySelector('.cards')
// console.log(checkInnerHtml.innerHTML = `
//     <h1> Updates </h1>;
//     <p> This is how InnerHTML works </p>;
//     `);

// let updateNodeParagraph = document.querySelector('div article p');
// console.log(updateNodeParagraph.textContent);
// console.log(updateNodeParagraph.textContent = '<h1> Not important at all</h1>');


// // EventTargets
// document.addEventListener('click', function () {
//     console.log('The document was clicked');
// });

// document.body.addEventListener('click', function () {
//     console.log('The document body was clicked');
// });


// document.addEventListener('click', function (event) {
//     console.log(event);
// });

// const links = document.querySelectorAll('a');
// console.log(links);
// const thirdLink = links[2];

// thirdLink.addEventListener('click', function (event) {
//     event.preventDefault();
//     console.log("The default actions had been stopped.");
// })


// // Prevent more events

// const contentDiv = document.createElement('div');

// function creator() {
//     console.log('Hello');
// };

// for (let i = 1; i <= 10; i++) {
//     const newElement = document.createElement('p');
//     newElement.textContent = "Paragraph " + i;
//     contentDiv.appendChild(newElement);
// }

// contentDiv.addEventListener('click', creator);
// document.body.appendChild(contentDiv);

console.log('Hello');
document.addEventListener('click', function numbers() {
    console.log(123);
});
console.log('Icecream is tasty');
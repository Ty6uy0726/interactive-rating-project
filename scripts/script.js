const buttons = document.querySelectorAll('.btn');
const submitBtn = document.querySelector('.submit');

const rateCard = document.querySelector('.rate-card');
const thankyouCard = document.querySelector('.thankyou-card');

const selectedTxt = document.querySelector('.you-selected');

let num = 0;

function btnClicked(event) {
    console.log("Button has been clicked.");

    buttons.forEach(button => {
        button.classList.remove('selected');
    });

    let btn = event.target;

    num = btn.textContent;

    btn.classList.add('selected');
    console.log(num);
}

buttons.forEach(button => {
    button.addEventListener('click', btnClicked);
})

submitBtn.addEventListener('click', () => {
    if (num == 0 || !num) {
        console.log("Button not entered.");
        return;
    }

    rateCard.classList.add('hidden');
    thankyouCard.classList.remove('hidden');

    selectedTxt.textContent = `You selected ${num} out of 5`;
})
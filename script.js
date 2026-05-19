document.addEventListener('DOMContentLoaded', () => {

    let currunt_player = 1;
    let Dice = document.querySelector('.dice i');
    let dice_array = ["ph ph-dice-one", "ph ph-dice-two", "ph ph-dice-three", "ph ph-dice-four", "ph ph-dice-five", "ph ph-dice-six"]
    let New_dice_name = '';
    // Buttons
    const rollBtn = document.querySelector('.roll');
    let holding_score = document.querySelector('.hold');
    let resetBtn = document.querySelector('.reset');

    // Player 1 Data
    let saved_score_text = Number(document.querySelector('.saved-score').innerHTML);
    let round_score = Number(document.querySelector('.round-score').innerHTML);

    // Player 2 Data
    let round_score2 = Number(document.querySelector('.round-score2').innerHTML);
    let saved_score2_text = Number(document.querySelector('.saved-score2').innerHTML);

    let random_number = 0;

    rollBtn.addEventListener('click', () => {

        random_number = Math.floor(Math.random() * 6) + 1;
        Dice.style.animation = 'none'
        Dice.offsetHeight;
        Dice.classList = dice_array[random_number - 1];
        Dice.style.animation = 'slide 1s ease-out forwards' //rendre animation again

        if (currunt_player === 1) {
            console.log(`im player ${currunt_player} random_number ${random_number}`);
            if (random_number === 1) {
                saved_score_text = 0;
                document.querySelector('.saved-score').innerHTML = '0'
                document.querySelector('.section-1').classList.add('off');
                document.querySelector('.section-2').classList.add('on') // check if roll dice equal to 1
                currunt_player = 2;
            } else {
                saved_score_text += random_number;
                document.querySelector('.saved-score').innerHTML = String(saved_score_text);
            }
        } else {
            console.log(`im player ${currunt_player} random_number ${random_number}`);

            if (random_number === 1) {
                saved_score2_text = 0;
                document.querySelector('.saved-score2').innerHTML = '0'
                document.querySelector('.section-1').classList.remove('off');
                document.querySelector('.section-2').classList.remove('on'); // check if roll dice equal to 1
                currunt_player = 1;
            } else {
                saved_score2_text += random_number;
                document.querySelector('.saved-score2').innerHTML = String(saved_score2_text);
            }
        }

    });
    holding_score.addEventListener('click', () => {
        console.log(currunt_player);
        if (currunt_player === 1) {
            round_score += saved_score_text
            document.querySelector('.round-score').innerHTML = String(round_score);
            document.querySelector('.section-1').classList.add('off');
            document.querySelector('.section-2').classList.add('on');

            if (Number(document.querySelector('.round-score').innerHTML) >= 100) {
                document.querySelector('.winner-tag').innerHTML = `player ${currunt_player} win with ${round_score} points`
            }
            saved_score_text = 0;
            document.querySelector('.saved-score').innerHTML = '0';
            currunt_player = 2;

        } else {
            round_score2 += saved_score2_text
            document.querySelector('.round-score2').innerHTML = String(round_score2);
            document.querySelector('.section-1').classList.remove('off');
            document.querySelector('.section-2').classList.remove('on');
            if (Number(document.querySelector('.round-score2').innerHTML) >= 25) {
                document.querySelector('.winner-tag').innerHTML = `player ${currunt_player} win with ${round_score2} points`
            }
            saved_score2_text = 0;
            document.querySelector('.saved-score2').innerHTML = '0';
            currunt_player = 1;
        }


    });

    resetBtn.addEventListener('click', () => {
        document.querySelector('.winner-tag').innerHTML = ``
        round_score2 = 0;
        saved_score2_text = 0;
        document.querySelector('.round-score2').innerHTML = '0';
        document.querySelector('.saved-score2').innerHTML = '0';
        round_score = 0;
        saved_score_text = 0;
        document.querySelector('.round-score').innerHTML = '0';
        document.querySelector('.saved-score').innerHTML = '0'
    });
});
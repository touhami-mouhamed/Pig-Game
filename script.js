document.addEventListener('DOMContentLoaded', () => {
    const rollBtn = document.querySelector('.roll');
    let currunt_player = 1;
    let Dice = document.querySelector('.dice i');
    let dice_array = ["ph ph-dice-one", "ph ph-dice-two", "ph ph-dice-three", "ph ph-dice-four", "ph ph-dice-five", "ph ph-dice-six"]
    let New_dice_name = '';
    let saved_score_text = document.querySelector('.saved-score').innerHTML;
    let saved_score = Number(saved_score_text);

    let holding_score = document.querySelector('.hold');
    holding_score.addEventListener('click', () => {
        if (currunt_player == 1) {

            document.querySelector('.section-1').classList.add('off');
            document.querySelector('.section-2').classList.add('on');
        } else {
            document.querySelector('.section-1').classList.remove('off');
            document.querySelector('.section-2').classList.remove('on');
        }
        saved_score = 0;
        currunt_player = 2;
    })
    rollBtn.addEventListener('click', () => {
        Dice.style.animation = 'none';
        let random_number = Math.floor(Math.random() * 6) + 1;
        New_dice_name = dice_array[random_number - 1];
        Dice.offsetHeight;  // FORCE browser to process the removal
        Dice.style.animation = 'slide 150ms ease-out forwards';
        Dice.className = New_dice_name;
        if (currunt_player == 1) {

            if (New_dice_name == "ph ph-dice-one") {
                saved_score = 0;
                document.querySelector('.saved-score').innerHTML = 0;
                document.querySelector('.section-1').classList.add('off');
                document.querySelector('.section-2').classList.add('on');
            } else {
                saved_score += random_number;
                document.querySelector('.saved-score').innerHTML = saved_score;
            }
        } else {

        }


    });


    let player1_result_text = Number(document.querySelector('.section-1 .round-score').textContent);

    console.log(holding_score);

    holding_score.addEventListener('click', () => {
        let currunt_score = Number(document.querySelector('.saved-score').textContent);
        console.log(currunt_score);
        player1_result_text += currunt_score;
        console.log(player1_result_text);
        document.querySelector('.section-1 .round-score').textContent = player1_result_text;
        document.querySelector('.saved-score').textContent = '0'

    });

});
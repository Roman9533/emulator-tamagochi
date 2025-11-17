let hunger = 50;     
let happiness = 50;  
let health = 50;  

let isRunning = true;

while (isRunning) {
   let choice = prompt(
        `Ваш питомец:\n` +
        `Голод: ${hunger}\n` +
        `Счастье: ${happiness}\n` +
        `Здоровье: ${health}\n` +
        `---\n` +
        `Чем займемся?\n` +
        `1. Кормить\n` +
        `2. Играть\n` +
        `3. Уложить спать\n` +
        `4. Выход`
    );

    switch (choice) {
        case "1":
            hunger -= Math.floor(Math.random() * 6 + 10); 
            happiness -= 5;
            alert("Вы покормили питомца!");
            break;

            case "2":
            happiness += Math.floor(Math.random() * 6 + 10); 
            hunger += 5;
            alert("Вы поиграли с питомцем!");
            break;

            case "3":
            health += Math.floor(Math.random() * 6 + 15);
            hunger += 5;
            alert("Питомец поспал и восстановил здоровье.");
            break;

            case "4":
            alert("Вы вышли из игры.");
            isRunning = false;
            continue;

            default:
            alert("Неверный ввод. Выберите вариант 1–4.");
            continue;
            }

            hunger = Math.min(Math.max(hunger, 0), 100);
            happiness = Math.min(Math.max(happiness, 0), 100);
            health = Math.min(Math.max(health, 0), 100);

            hunger += 5;
            happiness -= 5;
            health -= 5;

            if (hunger >= 100) {
        alert("Ваш питомец умер от голода... ");
        break;
    }
            if (happiness <= 0) {               
        alert("Ваш питомец впал в депрессию и убежал... ");
        break;
    }
            if (health <= 0) {
        alert("Ваш питомец умер от болезни...");
        break;
    }
}

alert("Игра окончена.");

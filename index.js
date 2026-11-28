// const habits = [];
document.getElementById('add-habit-form').addEventListener('submit', function(event) {
    event.preventDefault();
    // addHabit();
    app.newHabit(
        document.getElementById('habit-name').value,
        document.getElementById('habit-description').value,
        document.getElementById('habit-streak').value
    );
    renderHabits();
    this.reset();
});
// function addHabit() {
//     const name = document.getElementById('habit-name').value;
//     const description = document.getElementById('habit-description').value;
//     const streak = document.getElementById('habit-streak').value;

//     const habit = {
//         name: name,
//         description: description,
//         streak: streak
//     };

//     habits.push(habit);
//     renderHabits();
// }

function renderHabits() {
    const habitsList = document.getElementById('habits');
    habitsList.innerHTML = '';
    const modalOverlay = document.getElementById('modal-overlay');
    modalOverlay.innerHTML = '';
    app.habits.forEach(habit => {
        const li = document.createElement('li');
        li.className = 'habit-item';
        li.dataset.id = habit.id;
        
        const details = document.createElement('div');
        details.className = 'habit-details';
        
        const name = document.createElement('h3');
        name.textContent = habit.nome;
        
        const description = document.createElement('p');
        description.textContent = habit.descricao;
        
        const streak = document.createElement('span');
        streak.className = 'streak-badge';
        streak.textContent = `${habit.sequencia} ${habit.sequencia === 1 ? 'dia' : 'dias'}`;

        const deleteButton = document.createElement('button');
        deleteButton.type = 'button';
        deleteButton.className = 'habit-action-button habit-action-delete';
        deleteButton.dataset.id = habit.id;
        deleteButton.textContent = 'Excluir';
        
        const decreaseButton = document.createElement('button');
        decreaseButton.type = 'button';
        decreaseButton.className = 'habit-action-button habit-action-reset';
        decreaseButton.textContent = 'Zerar';
        
        const addDayButton = document.createElement('button');
        addDayButton.type = 'button';
        addDayButton.className = 'habit-action-button habit-action-add';
        addDayButton.textContent = 'Adicionar dia';
        
        const actions = document.createElement('div');
        actions.className = 'habit-actions';
        actions.append(deleteButton, decreaseButton, addDayButton);
        
        const modalconfirm = document.createElement('div');
        modalconfirm.className = 'modal-confirm';
        modalconfirm.dataset.id = habit.id;
        
        const modalContent = document.createElement('div');
        modalContent.className = 'modal-content';
        modalconfirm.appendChild(modalContent);
        
        const confirmMessage = document.createElement('p');
        confirmMessage.textContent = 'Tem certeza de que deseja excluir este hábito?';
        
        const confirmDeleteButton = document.createElement('button');
        confirmDeleteButton.type = 'button';
        confirmDeleteButton.className = 'habit-action-button habit-action-confirm-delete';
        confirmDeleteButton.textContent = 'Excluir';
        
        const cancelDeleteButton = document.createElement('button');
        cancelDeleteButton.type = 'button';
        cancelDeleteButton.className = 'habit-action-button habit-action-cancel-delete';
        cancelDeleteButton.textContent = 'Cancelar';
        
        modalconfirm.style.display = 'none';
        modalContent.append(confirmMessage, confirmDeleteButton, cancelDeleteButton);
        
        modalconfirm.append(modalContent);
        modalOverlay.appendChild(modalconfirm);
        
        details.append(name, description);
        li.append(details, streak, actions);
        habitsList.appendChild(li);
    });
}

document.getElementById('habits').addEventListener('click', function(event) {
    if (event.target.classList.contains('habit-action-delete')){
        const habitId = event.target.dataset.id;
        const modal = document.querySelector(`.modal-confirm[data-id="${habitId}"]`);
        const habitItem = event.target.closest('.habit-item');
        modal.style.display = 'grid';
    }
    if (event.target.classList.contains('habit-action-confirm-delete')){
        const habitId = event.target.closest('.habit-item').dataset.id;
        app.deleteHabit(habitId);
        renderHabits();
    }
    if (event.target.classList.contains('habit-action-cancel-delete')){
        event.target.closest('.modal-confirm').style.display = 'none';
    }
    if (event.target.classList.contains('habit-action-reset')){
        const habitId = event.target.closest('.habit-item').dataset.id;
        const habit = app.habits.find(h => h.id === habitId);
        if (habit) {
            app.resetHabit(habit.id);
            renderHabits();
        }
    }
    if (event.target.classList.contains('habit-action-add')){
        const habitId = event.target.closest('.habit-item').dataset.id;
        const habit = app.habits.find(h => h.id === habitId);
        if (habit) {
            app.addDayToHabit(habit.id);
            renderHabits();
        }
    }
});

const cancelButtons = document.querySelectorAll('.habit-action-cancel-delete');

document.addEventListener('click', function(event) {
    if (event.target.classList.contains('habit-action-cancel-delete')) {
        const modal = event.target.closest('.modal-confirm');
        modal.style.display = 'none';
    }
    if (event.target.classList.contains('habit-action-confirm-delete')) {
        const habitId = event.target.closest('.modal-confirm').dataset.id;
        console.log(habitId);
        app.deleteHabit(habitId);
        renderHabits();
    }
});
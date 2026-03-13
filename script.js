const input = document.getElementById('todoInput');
const list = document.getElementById('todoList');
document.getElementById('addBtn').onclick = () => {
  if(input.value.trim() !== "") {
    const li = document.createElement('li');
    li.textContent = input.value;
    li.onclick = () => li.remove();
    list.appendChild(li);
    input.value = "";
  }
}

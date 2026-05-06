import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-analytics.js";
import { deleteDoc, doc, setDoc, getFirestore,addDoc,collection, getDocs  } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  ///
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);

export { doc, setDoc, db, addDoc,collection, getDocs ,deleteDoc}
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

let myTodos = [];
let editIndex = null;
var todoInput = document.getElementById('my-todo-input');
var addBtn = document.getElementById('add-btn');
var updateBtn = document.getElementById('update-btn');
var todoContainer = document.getElementById('todo-container');
function saveTodos(){
    localStorage.setItem('myTodos', JSON.stringify(myTodos));
}
function addNewTodo(){
    var text = todoInput.value.trim();
    if(text === "") 
        return alert("Please enter a task!");
    var newTodo = {
        text: text,
        isDone: false,
    };
    myTodos.push(newTodo);
    saveTodos();
    todoInput.value = "";
    renderTodos();
}
        function renderTodos(){
    todoContainer.innerHTML = "";
    myTodos.forEach((todo,index) => {
        var div = document.createElement('div');
        div.className = "todolist" + (todo.isDone ? " done" : "");
        div.innerHTML = `
            <span class="todo-text">${todo.text}</span>
            <div>
            <button onclick="editTodo(${index})" ${todo.isDone ? "disabled" : ""}>Edit</button>
            <button onclick="deleteTodo(${index})">Delete</button>
            <button onclick="markDone(${index})" ${todo.isDone ? "disabled" : ""}>Done</button>
        </div>
    `;
    todoContainer.appendChild(div);
})};


function markDone(index){
myTodos[index].isDone = true;
saveTodos();
renderTodos();
}
function deleteTodo(index){
myTodos.splice(index,1);
saveTodos();
renderTodos();
}
        
function editTodo(index){
todoInput.value = myTodos[index].text;
editIndex = index;
addBtn.style.display = "none";
updateBtn.style.display = "inline";
}
function updateExistingTodo(){
const text = todoInput.value.trim();
if(text === "") return alert("Enter something to update!");
myTodos[editIndex].text = text;
todoInput.value = "";
editIndex = null;
addBtn.style.display = "inline";
updateBtn.style.display = "none";
saveTodos();
renderTodos();
}
function clearAllTodos(){
if(confirm("Are you sure you want to delete all tasks?")){
  myTodos = [];
  saveTodos();
  renderTodos();
}
}
                
       

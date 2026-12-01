function openMenu(){
    document.getElementById("bar-menu").classList.toggle("active")
}

function tasklist(){
    let task =getElementById("task").value;

    let li =`
        <li>
        ${task}
        <button onclick="this.parentElement.remove()">Delet</button>
        </li>
    `;
    document.getElementById("tasklist").innerHTML +=li;
}
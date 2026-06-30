let bucketList = JSON.parse(localStorage.getItem("bucketList")) || [];

displayItems();

function addItem() {

    let input = document.getElementById("bucketInput");
    let text = input.value.trim();

    if(text === ""){
        alert("Enter a dream");
        return;
    }

    bucketList.push({
        text: text,
        completed: false
    });

    saveData();

    input.value = "";
}

function displayItems(){

    let list = document.getElementById("bucketList");

    list.innerHTML = "";

    bucketList.forEach((item,index)=>{

        let li = document.createElement("li");

        li.innerHTML = `
            <span class="${item.completed ? 'completed' : ''}">
                ${item.text}
            </span>

            <div>
                <button onclick="completeItem(${index})">✔</button>
                <button onclick="deleteItem(${index})">❌</button>
            </div>
        `;

        list.appendChild(li);
    });

    updateCounts();
}

function completeItem(index){

    bucketList[index].completed =
    !bucketList[index].completed;

    saveData();
}

function deleteItem(index){

    bucketList.splice(index,1);

    saveData();
}

function updateCounts(){

    let total = bucketList.length;

    let completed =
    bucketList.filter(item => item.completed).length;

    document.getElementById("totalGoals").textContent = total;

    document.getElementById("completedGoals").textContent = completed;
}

function saveData(){

    localStorage.setItem(
        "bucketList",
        JSON.stringify(bucketList)
    );

    displayItems();
}
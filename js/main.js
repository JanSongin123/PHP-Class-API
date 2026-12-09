/* plan
be able to select classes by the diffrent peramiter and display them in a table sorted by day (and then time) maybe

*/ 

const API_URL = 'api/classes';
let classlist = [[],[],[],[],[],[],[]];
let currentclass = 0;


document.addEventListener('DOMContentLoaded', function () {

    document.querySelector('#create')
        .addEventListener('click', createClass);
    document.querySelector('#edit')
        .addEventListener('click', editClass);
    document.querySelector('#delete')
        .addEventListener('click', deleteClass);

    document.querySelector('#createButton')
        .addEventListener('click', create);
    document.querySelector('#editButton')
        .addEventListener('click', edit);
    getALLClasses();

});

async function getALLClasses(){
    const response = await fetch(API_URL);
    const data = await response.json();

    classlist = [[],[],[],[],[],[],[]];

    data.classes.forEach(function (clas) {
        classlist[clas.day].push(clas);
    });
    console.log(classlist);

    for(i = 0; i < 7; i++){
        classlist[i].sort(function(first, second) {
            return Number(first.start_time.substring(0, 2)) - Number(second.start_time.substring(0, 2));
        });
    }
    
    const table = document.querySelector('#classTable');
    table.innerHTML = '';

    classlist.forEach(function (day) {
        console.log(day)
        if(day.length != 0){
            let row = document.createElement('tr');

            let current = document.createElement('th');
            current.innerHTML = getDay(day[0].day);
            row.append(current);
           

            day.forEach(function (item){
                let i = document.createElement('th');
                let button = document.createElement('button');
                button.innerHTML = item.name + "&emsp;" + item.type + "<br>" + item.professor + "<br>" + item.room + "<br>" + item.start_time + " - " + item.end_time;
                button.onclick = function () { setclass(item.id); };
                i.append(button)
                row.append(i);
            });
            table.append(row);
            
        }
    });
}

async function setclass(id){
    const response = await fetch(API_URL+"/"+id);
    const data = await response.json();

    currentclass = data.id;
    document.querySelector("#className").value = data.name ?? '';
    document.querySelector("#classProfessor").value = data.professor ?? '';
    document.querySelector("#classRoom").value = data.room ?? '';
    document.querySelector("#classStart").value = data.start_time ?? '';
    document.querySelector("#classEnd").value = data.end_time ?? '';
    document.querySelector("#classDay").value = getDay(data.day) ?? '';
    document.querySelector("#classType").value = data.type ?? '';
    document.querySelector("#description").textContent = data.description ?? '';

    document.querySelector("#edit").removeAttribute("hidden");
    document.querySelector("#delete").removeAttribute("hidden");
    document.querySelector("#details").removeAttribute("hidden");
    console.log(currentclass);
}

function createClass(){
    document.querySelector("#editDiv").setAttribute("hidden", true);
    document.querySelector("#createDiv").removeAttribute("hidden");
}

async function editClass(){
    document.querySelector("#createDiv").setAttribute("hidden", true);
    document.querySelector("#editDiv").removeAttribute("hidden");
}

async function deleteClass(){
    const response = await fetch(API_URL+"/"+currentclass,{method: "DELETE"})
    const data = await response.json();
    console.log(data);
    document.querySelector("#edit").setAttribute("hidden", true);
    document.querySelector("#delete").setAttribute("hidden", true);
    document.querySelector("#createDiv").setAttribute("hidden", true);
    document.querySelector("#editDiv").setAttribute("hidden", true);
    document.querySelector("#details").setAttribute("hidden", true);
    getALLClasses();
}

async function create(){
    let postdata = {
        "name": document.querySelector("#createName").value,
        "professor": document.querySelector("#createProfessor").value,
        "room": document.querySelector("#createRoom").value,
        "start_time": document.querySelector("#createStart").value,
        "end_time": document.querySelector("#createEnd").value,
        "day": Number(document.querySelector("#createDay").value),
        "type": document.querySelector("#createType").value,
        "description": document.querySelector("#createDescription").value
    };

    console.log(postdata)

    const response = await fetch(API_URL,{method: "POST",
        headers: {
        'Content-type': 'application/json; charset=UTF-8'
        },
        body: JSON.stringify(postdata)
    })
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(err => console.log(err))

    document.querySelector("#createDiv").setAttribute("hidden", true);
    getALLClasses();

}

async function edit(){
    let putdata = {
        "name": document.querySelector("#editName").value,
        "professor": document.querySelector("#editProfessor").value,
        "room": document.querySelector("#editRoom").value,
        "start_time": document.querySelector("#editStart").value,
        "end_time": document.querySelector("#editEnd").value,
        "day": Number(document.querySelector("#editDay").value),
        "type": document.querySelector("#editType").value,
        "description": document.querySelector("#editDescription").value
    };

    console.log(putdata)

    const response = await fetch(API_URL+"/"+currentclass,{method: "PUT",
        headers: {
        'Content-type': 'application/json; charset=UTF-8'
        },
        body: JSON.stringify(putdata)
    })
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(err => console.log(err))

    document.querySelector("#editDiv").setAttribute("hidden", true);
    getALLClasses();
}

function getDay(day){
    if(day == 0){
        return "Monday";
    }
    else if(day == 1){
        return "Tuesday";
    }
    else if(day == 2){
        return "Wednesday";
    }
    else if(day == 3){
        return "Thursday";
    }
    else if(day == 4){
        return "Friday";
    }
    else if(day == 5){
        return "Saturday";
    }
    else if(day == 6){
        return "Sunday";
    }
}

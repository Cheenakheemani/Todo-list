var container = document.getElementById('container');
//heading
var heading = document.createElement('h1');
container.appendChild(heading);
heading.innerText = "To do List";
// making
var div1 = document.createElement('div');
container.appendChild(div1);
div1.setAttribute('class', "input-area");
// div child
var input = document.createElement('input');
div1.appendChild(input);
input.setAttribute('type', "text");
input.setAttribute('placeholder', "Add a task...");


// For message
var message = document.createElement('div');
container.appendChild(message);

// list
var ul = document.createElement('ul');
container.appendChild(ul);

//button
var button = document.createElement('button');
div1.appendChild(button)
button.innerHTML = "Add";
button.setAttribute('onclick', 'Addhandler()');

// for delete all 
var deleteAllButton = document.createElement('button');
container.appendChild(deleteAllButton);
deleteAllButton.setAttribute('class', 'deletebutton');
deleteAllButton.innerHTML = "delete all";
deleteAllButton.style.display = "none";

//History 
var para = document.createElement('div');
container.appendChild(para);
para.setAttribute('class', "history");
// 
var historyHeading = document.createElement("h5");
para.appendChild(historyHeading)
historyHeading.innerHTML = "History";
para.style.display = 'none';

// Deleted tasks list
var deletedList = document.createElement('ul');
para.appendChild(deletedList);



function Addhandler() {
    if (input.value === "") {
        message.innerText = "Please enter a task !"
        message.style.color = "Red";
        setTimeout(function () {
            message.style.display = "none";
        }, 2000);
    } else {

        var li = document.createElement('li');
        ul.appendChild(li);
        li.setAttribute("id", input.value)
        //task
        var task = document.createElement('span');
        li.appendChild(task);
        task.innerHTML = input.value;

        // Edit buttons
        var button = document.createElement('button');
        li.appendChild(button);
        button.setAttribute('class', "edit");
        button.innerHTML = 'Edit';

        button.addEventListener('click', function () {  // This is mostly use for  nested function 
            var edit = prompt('Edit task', task.value);
            if (edit !== '' && edit !== null) {
                this.parentNode.innerHTML = edit;
                li.appendChild(button);
                li.appendChild(button2);
            }0
        }
        )


        // delete button
        var button2 = document.createElement('button');
        li.appendChild(button2);
        button2.setAttribute('class', "delete");
        button2.innerHTML = 'Delete'
        button2.addEventListener('click', function () {
            this.parentNode.remove();
            para.style.display = 'block';
            var list = document.createElement('li')
            deletedList.appendChild(list)
            // list.setAttribute('class', input.value);
            list.style.color = "black";
            list.innerHTML = input.value;
        });

        // history

        // deletedList.style.display = 'block';

        // para.addEventListener('click', function () {                
        //         list.innerHTML =  edit;

        // })

        // delete all
        deleteAllButton.style.display = "block"
        deleteAllButton.addEventListener('click', function () {
            ul.innerHTML = ""
            deleteAllButton.style.display = "none"

        })


    }

}












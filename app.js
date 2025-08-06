const input = document.querySelector("#input");
const btn = document.querySelector("#btn");
const div = document.querySelector("#renderArea");


const arr = [];

btn.addEventListener("click", function submit() {
      const value = input.value;
      const fixValue = value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
      arr.push(fixValue)
      console.log(arr)
      input.value = ""
      render()
})


const del = (index) => {
      arr.splice(index , 1)
      render()
}

const edit = (index) => {
      const editedvalue = prompt("enter value");
      const editedFix = editedvalue.charAt(0).toUpperCase() + editedvalue.slice(1).toLowerCase()
      arr.splice(index, 1 , editedFix)
      render()
}

function handleCheck(index) {
      const title = document.getElementById(`title-${index}`);
            const checkbox = document.getElementById(`checkbox-${index}`);


      if (checkbox.checked) {
            title.style.color = "gray";

      }

      else {
            title.style.textDecoration = "none";
            title.style.color = "white";

      }
}


function render() {
      div.innerHTML = ""
      arr.map((item, index) => {
            div.innerHTML += `
            <div class="rendering">
            <h1 id="title-${index}">${item} </h1>
           <button onclick="del(${index})">Delete</button>
          <button onclick="edit(${index})">Edit</button>
          <input  id="checkbox-${index}" class="checkbox"  onclick="handleCheck(${index})" type="checkbox">



            </div>`
      })
}


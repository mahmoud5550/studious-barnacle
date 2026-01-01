let uname = document.getElementById("uname");
let url = document.getElementById("url");
let addBtn = document.getElementById("addBtn");
let editBtn = document.getElementById("editBtn");
let tableData = document.getElementById("tableData");
let modal = document.getElementById("modal");
let closeBtn = document.getElementById("closeBtn");
let search = document.getElementById("search");

let currentIndex = 0;

let bookMarks = [];

if (JSON.parse(localStorage.getItem("bookMarks")) !== null) {
  bookMarks = JSON.parse(localStorage.getItem("bookMarks"));
  displayBookMark(bookMarks);
} else {
  bookMarks = [];
}

let regex = {
  uname: /^[A-Z][a-zA-Z]{2,}$/,
  url: /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/,
};

function validation(input) {
  let isInValid = regex[input.id].test(input.value);
  if (isInValid) {
    input.classList.add("is-valid");
    input.classList.remove("is-invalid");
    input.nextElementSibling.classList.add("d-none");
    return true;
  } else {
    input.classList.add("is-invalid");
    input.classList.remove("is-valid");
    input.nextElementSibling.classList.remove("d-none");
    return false;
  }
}

function addBookMark() {
  if (uname.value != "" && url.value != "" && validation(uname) && validation(url)) {
    let bookmark = {
      uname: uname.value,
      url: url.value,
    };

    bookMarks.push(bookmark);
    localStorage.setItem("bookMarks", JSON.stringify(bookMarks));

    displayBookMark(bookMarks);

    clearBookMark();
  } else {
    modal.classList.remove("d-none");
  }

  console.log(bookMarks);
}
addBtn.addEventListener("click", addBookMark);

function updateLocal() {
  localStorage.setItem("bookMarks", JSON.stringify(bookMarks));
}

function displayBookMark(arr = bookMarks) {
  let box = "";

  for (let i = 0; i < arr.length; i++) {
    box += `
    
     <tr>
              <td>${i + 1}</td>
              <td>${arr[i].uname}</td>
              <td>
                <p class="btn btn-primary" onclick="setEditBookMark(${i})"  ><i class="fa-solid fa-pen"></i> Update</p>
              </td>
              <td>
                <p onclick="checkBookMark('${
                  arr[i].url
                }')" class="btn btn-warning"><i class="fa-regular fa-eye"></i> Visit</p>
              </td>
              <td>
                <p class="btn btn-danger" onclick="deleteBookMark(${i})"  ><i class="fa-solid fa-trash"></i> Delete</p>
              </td>
      </tr>

      
      `;
  }
  // href="${bookMarks[i].url.startsWith("https://") ? bookMarks[i].url : "https://" + bookMarks[i].url}"
  tableData.innerHTML = box;
}

function checkBookMark(url) {
  if (url.startsWith("https://")) {
    window.open(url, "_blank");
  } else {
    window.open("https://" + url, "_blank");
  }
}

function clearBookMark() {
  uname.value = "";
  url.value = "";
}

function deleteBookMark(index) {
  bookMarks.splice(index, 1);
  updateLocal();
  displayBookMark(bookMarks);
}
function setEditBookMark(index) {
  currentIndex = index;
  uname.value = bookMarks[index].uname;
  url.value = bookMarks[index].url;

  editBtn.classList.remove("d-none");
  addBtn.classList.add("d-none");
}

editBtn.addEventListener("click", function () {
  if (uname.value != "" && url.value != "") {
    bookMarks.splice(currentIndex, 1, {
      uname: uname.value,
      url: url.value,
    });

    updateLocal();
    displayBookMark(bookMarks);
    clearBookMark();

    editBtn.classList.add("d-none");
    addBtn.classList.remove("d-none");
  } else {
    modal.classList.remove("d-none");
  }
});

function closeModel() {
  modal.classList.add("d-none");
}

closeBtn.addEventListener("click", function () {
  closeModel();
});

document.addEventListener("keydown", function (e) {
  if (e.key == "Escape") {
    closeModel();
  }
});
modal.addEventListener("click", function (e) {
  if (e.target === modal) {
    closeModel();
  }
});

//search fn

function searchBookmarks(input) {
  let result = [];
  for (let i = 0; i < bookMarks.length; i++) {
    if (bookMarks[i].uname.toLowerCase().includes(input.toLowerCase())) {
      result.push(bookMarks[i]);
    }
  }
  if (result.length == 0) {
    tableData.innerHTML = `<tr> <td colspan="5">No Match</td> </tr>`;
  }

  displayBookMark(result);
}

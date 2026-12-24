// console.log(1);
// let a = 20;
// console.log(2);
// console.log(3);
// console.log(4);
// console.log(5);
// setTimeout(() => {
//   console.log(a);
// }, 330);
// console.log(6);
// console.log(7);
// console.log(8);
// console.log(9);
// console.log(10);
// console.log(a);

function greetStudent(name, callback) {
  console.log("Hello, " + name);
  callback();
}

function showCompletion() {
  console.log("Greeting completed!");
}

greetStudent("Aman", showCompletion);

function getData(id, nextData) {
  setTimeout(() => {
    console.log("Data" + id);
    if (nextData) {
      nextData();
    }
  }, 2000);
}


//callback hell
getData(10, () => {
  getData(20, () => {
    getData(30, () => {
      getData(40, () => {
        getData(50);
      });
    });
  });
});

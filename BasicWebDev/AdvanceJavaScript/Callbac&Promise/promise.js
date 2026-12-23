// function getData(id, nextData) {
//   setTimeout(() => {
//     console.log("Data" + id);
//     if (nextData) {
//       nextData();
//     }
//   }, 2000);
// }

// getData(10, () => {
//   getData(20, () => {
//     getData(30, () => {
//       getData(40, () => {
//         getData(50);
//       });
//     });
//   });
// });

function samplePromise(id) {
  return new Promise((reslove, reject) => {
    console.log("I am promise");
    reslove("Promise Complete");
    // reject("Promise Incomplete");
  });
}

let a = samplePromise();

function getData(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id === 30) {
        reject("Data not Found");
      } else {
        console.log("Data" + id);
        resolve("Data Fetch Sucessfull");
      }
    }, 2000);
  });
}

getData(10)
  .then(() => getData(20))
  .then(() => getData(30))
  .then(() => getData(40))
  .then(() => getData(50))
  .catch(() => {
    console.log("Promise Rejected");
  });

async function getData(id) {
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

//promise chaining
// getData(10)
//   .then(() => getData(20))
//   .then(() => getData(30))
//   .then(() => getData(40))
//   .then(() => getData(50))
//   .catch(() => {
//     console.log("Promise Rejected");
//   });

try {
  await getData(10);
  await getData(20);
  await getData(30);
  await getData(40);
  await getData(50);
} catch (error) {
  console.log("Data not fetched");
}

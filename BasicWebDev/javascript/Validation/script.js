function submit() {
  const nm = document.getElementById("name").value.trim();

  //   let isValid = true;
  //   for (var i = 0; i < nm.length; i++) {
  //     if (
  //       (nm[i] >= "A" && nm[i] <= "Z") ||
  //       (nm[i] >= "a" && nm[i] <= "z") ||
  //       nm[i] === " "
  //     ) {
  //       isValid = true;
  //     } else {
  //       isValid = false;
  //       break;
  //     }
  //   }

  //   document.getElementById("Validity").innerText = isValid
  //     ? "This is Valid"
  //     : "this is invalid";

  if (!/^[A-Za-z ]+$/.test(nm)) {
    document.getElementById("Validity").innerText = "This is invalid";
  } else {
    document.getElementById("Validity").innerText = "";
  }
}

const inp = document.getElementById("inp");
const btn = document.getElementById("btn");




inp.addEventListener("input", () => {
    const email = inp.value.trim();
    const reg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const em = reg.test(email);

    if (em) {
        inp.style.borderColor = "green";
        inp.nextElementSibling.style.color = "green";
        inp.nextElementSibling.textContent = "Ок";
        btn.disabled = false;
    } else {
        inp.style.borderColor = "red";
        inp.nextElementSibling.style.color = "red";
        inp.nextElementSibling.textContent = "Некорректный e-mail";
        btn.disabled = true;
        }
});



btn.addEventListener("click", () => {
    alert(inp.value);
});


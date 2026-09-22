function laske()
{
    let luku1 = Number(document.getElementById("luku1").value);
    let luku2 = Number(document.getElementById("luku2").value);
    let funktio = document.querySelector("select[name='Funktio']").value;

    if (funktio === "plus") {
        document.getElementById("tulos").textContent = luku1 + luku2;
    } 
    else if (funktio === "minus") {
        document.getElementById("tulos").textContent = luku1 - luku2;
    } 
    else if (funktio === "kerto") {
        document.getElementById("tulos").textContent = luku1 * luku2;
    } 
    else {
        document.getElementById("tulos").textContent = luku1 / luku2;
    }
}

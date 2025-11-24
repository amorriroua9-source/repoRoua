let montant = document.getElementById('mt')
let device = document.getElementById('dv')
let resultat = document.getElementById('res')

let ConvertirBtn = document.getElementById('ConvertirBtn')
ConvertirBtn.style.backgroundColor = "yellow"
ConvertirBtn.style.color = "red"

console.log("MONTANT :",montant)
console.log("DEVICE :",device)
console.log("RESULTAT :",resultat)
console.log(ConvertirBtn)

ConvertirBtn.onclick = function () {
    montant = montant.value 
    device = device.value 

if (montant === ""){
    resultat = "Veillez entrez un montant ." 
    }
else if(device === "EUR" ) {
        resultat = montant + "€ = " + (montant * 1.10).toFixed(3) + "USD"
    }
else if (device === "USD" ) {
        resultat = montant + "USD = " + (montant * 0.91).toFixed(23) + "€"
}
document.getElementById("resultat").innerText = resultat
}






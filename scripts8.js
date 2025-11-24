
function note (n) {

    if (n >= 16 )
        return "Excellent"
    else if (n >= 12)
        return "Bien"
    else if (n >= 10)
        return "Passable"
    else 
        return "Insuffisant"
    }


console.log(note (15))
console.log(note (10))
console.log(note (9))
console.log(note (17))

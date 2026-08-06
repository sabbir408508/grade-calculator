// Functions

function grade(mark){

    if(mark>=80) return "A+";
    if(mark>=75) return "A";
    if(mark>=70) return "A-";
    if(mark>=65) return "B+";
    if(mark>=60) return "B";
    if(mark>=55) return "B-";
    if(mark>=50) return "C+";
    if(mark>=45) return "C";
    if(mark>=40) return "D";

      else
        return "F";
}

function cgpa(mark){

    if(mark>=80) return 4.00;
    if(mark>=75) return 3.75;
    if(mark>=70) return 3.50;
    if(mark>=65) return 3.25;
    if(mark>=60) return 3.00;
    if(mark>=55) return 2.75;
    if(mark>=50) return 2.50;
    if(mark>=45) return 2.25;
    if(mark>=40) return 2.00;
    if(mark< 40) return 0.00;

    return 0.00;
}


// Wire

const mark = document.getElementById("mark");
const gradeOut = document.getElementById("grade");
const cgpaOut = document.getElementById("cgpa");

document.getElementById("go").addEventListener("click", () => {

    const number = Number(mark.value);

    if(number < 0 || number > 100){
        gradeOut.textContent = "Enter Marks 0-100";
        cgpaOut.textContent = "";
        return;
    }

    gradeOut.textContent = "Grade = " + grade(number);
    
    cgpaOut.textContent = "CGPA = " + cgpa(number);

});

console.log("Grade and CGPA");
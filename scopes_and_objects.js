let globalCount = 15;
function showOfLocalScope(){
    let localScope = 25;
    console.log(`Showing of the localScope`);
    console.log(`show global Scope : ${globalCount}`);
    console.log(`show local count: ${localScope}`);
}

function modifyingOfVariables(){
    globalCount += 15;
    localScope -= 25;
    console.log(`Showing of the localScope`);
    console.log(`show global Scope : ${globalCount}`);
    console.log(`show local count: ${localScope}`);
}

function constructionOfAStudent(surname , grade , year){
    this.surname = "mhlakane" ;
    this.grade = 10;
    this.year = 2024;
    this.introduction = function () {
        console.log(`my surname is ${surname} who is doing geade ${grade}  in the year of ${year}`);
    };
}


const personalInfo = {
firstname: "Khangelani",
surname: "Mhlakane",
date_of_birth: {
    day: 27,
    month: "March",
    year: 2004
},
mother: {
    firstname: "Lindiwe",
    surname: "Mhlakane",
    date_of_birth: {
    day: 2,
    month: "May",
    year: 1968
    }
}
};
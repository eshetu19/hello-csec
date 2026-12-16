const students=[
    {
        name : "Hana",
        score:90,
        track:"Frontend"
    },
    {
        name : "Dawit",
        score:80,
        track:"Frontend"
    },
    {
        name : "Sara",
        score:70,
        track:"Frontend"
    },
    {
        name : "Samuel",
        score:50,
        track:"Frontend"
    },
]


const calculateGrade=(score)=>{
    if(score >100){
        return "Error grade Must be less than or equal to 100."
    }
    if (score >= 90) {
        return "A"
    }
    else if(score>=80){
        return "B"
    }else if (score>=70) {
        return "C"
    }
    else{
        return "F"
    }
}
console.log(calculateGrade(85))

const filterStudents=(student,minScore)=>{
    const filtered = student.filter((student,)=>student.score >= minScore)
    return filtered
    
    
}
console.log(filterStudents(students,80))

const averageScore=(students)=>{
    if (students.length===0){
        console.log("division by zero is invalid") 
        return 0

    }
    const total = students.reduce((sum,student)=>sum + student.score,0)
       return  (total/students.length).toFixed(2)
    

}
console.log(averageScore(students))

const searchByName=(students,query)=>{
   return students.filter(student=>student.name.toLowerCase().includes(query.toLowerCase()))

}
console.log(searchByName(students,"han"))

const getSummary=(students)=>{
    if (students.score===0) {
        return {total:0,average:"0.00",lowest:0,highest:0}
    }
    const scores=students.map(s=>s.score)
    const total=scores.reduce((sum,score) => sum + score,0)
    const average = (total/scores.length).toFixed(2)
    const lowest=Math.min(...scores)
    const highest=Math.max(...scores)
    const passScore=students.filter(stud=>stud.score >= 70).length
    const passRate=((passScore/scores.length)*100).toFixed(2)
    return {total,average,lowest,highest,passRate}
}
console.log(getSummary(students));

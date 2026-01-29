let pippo = 1;

///pippo = 'pluto'; errore pippo può essere solo numero

let pluto: string;

pluto = 'cane di pippo';

//pluto = null;

//pluto = 67

let paperino: string | null;

paperino = null;

paperino = 'nipote di paperone'


//let topolino: string | number | boolean | null | undefined; possibile ma scorretto

let paperone: "miliardario" | "papero" | "anziano";

paperone = "miliardario"


enum AnimalType{
  papero, 
  topo, 
  gatto, 
  cane
}

let paperina: AnimalType;

paperina = AnimalType.papero;


let baseArray: number[] = []

baseArray.push(1);

//baseArray.push(false);

let baseObject = {};

interface Teacher{
  name?: string;
  yob: number;
  isFemale: boolean;
  studentNames: string[];
}

let andrea: Teacher = {
  //name: "andrea",
  yob: 1978,
  isFemale: false,
  studentNames: ["jordy", "evelin", "salma"]
}

console.log(andrea.name);

let student: {name: string; age: number; isFemale?: boolean, marks: number[]};

student = {
  name: 'leo',
  age: 25,
  //isFemale: false,
  marks: [2, 4, 5]
}


class Student{

  name: string;
  age: number;
  isFemale: boolean;
  marks: number[] = [];

  constructor(name: string, age: number, isFemale: boolean){
    this.name = name;
    this.age = age;
    this.isFemale = isFemale;
  }

  calculateMean(): number{

    if(this.marks.length === 0){
      return -1;
    }
    let sum = 0;

    for (const mark of this.marks) {
      sum += mark;
    }

    let mean = sum / this.marks.length;

    return mean;
  }
}

let jordy = new Student("jordy", 30, false);

console.log(jordy.calculateMean())

jordy.marks.push(7);
jordy.marks.push(9);

console.log(jordy.calculateMean())

const salma = {name: "salma", isFemale: true, hobby: "disegno"};

const salma2: Teacher = {
  name: "selma",
  isFemale: true,
  yob: 2002,
  studentNames: ["leonardo"]
};

salma.isFemale = false;

salma2.yob = 1902;



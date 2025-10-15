const phone = ['Phone','Galaxy',]
const student_1 = {
    name: "Json",
    age: "21",
}
const student_2 ={
    age: "22",
    name: "jtp",
}

// nested-object
const product = {
    id:"1123",
    name: "banana",
    price: 12000,
    tracking:{
        harvest:"2025-9-17",
        package:"2025-9-18",
        deliver:"2025-9-19",
        distribute:"2025-9-20",
    },
};
console.log(product.tracking.harvest);
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
const vehicles=[
{name:"Small car", price:45},
{name:"Sedan", price:60},
{name:"SUV", price:85},
{name:"Luxury car", price:120},
{name:"Van", price:100}
]
const services = [
  { name: "GPS Navigation", price: 10 },
  { name: "Child Seat",     price: 8  },
  { name: "Insurance",      price: 15 }
]
let vehicleIndex = 0
let serviceIndex = 0
let rentalDays = 0

function askVehicles(){
    if(vehicleIndex<vehicles.length){
        const car=vehicles[vehicleIndex]
        rl.question("how many "+car.name+"? ",(answer)=>{
            const quantity=Number(answer)
            if (Number.isInteger(quantity)&&quantity>=0){
                car.quantity=quantity
                vehicleIndex++
            }else{
                console.log("Invalid input.Please enter a correct number again")
            }
            askVehicles()
        })
    }
    else{
        askDays()
    }
}

function askDays(){
    rl.question("how many days do you want to rent? ",(answer)=>{
        const days=Number(answer)
        if (Number.isInteger(days)&&days>=1){
            rentalDays=days
            askServices()
        }else{
            console.log("invalid input.Please enter a correct number again")
            askDays()
        }
    })
}

function calculatevehicleTotal(){
    let vehicleTotal=0
    for(let i=0;i<vehicles.length;i++){
        const v=vehicles[i]
        vehicleTotal=vehicleTotal+v.quantity*v.price*rentalDays
    }
    return vehicleTotal
}

function askServices(){
    if(serviceIndex<services.length){
        const s=services[serviceIndex]
        rl.question("Do you want "+s.name+"? (1=Yes,0=No): ",
            (answer)=>{
                const pick=answer.trim()
                if (pick==="1"){
                    s.selected=true
                    serviceIndex++
                }else if(pick==="0"){
                    s.selected=false
                    serviceIndex++
                }else{
                    console.log("Please enter 1 or 0")
                }
                askServices()
            }
        )
    }else{
        calculateAndShowReceipt()
    }
}

function calculateAndShowReceipt(){
    let vehicleTotal=calculatevehicleTotal()

    if (vehicleTotal>=300){
        vehicleTotal=vehicleTotal-30
    }

    let serviceTotal=0
    for(let i=0;i<services.length;i++){
        if (services[i].selected===true){
            serviceTotal=serviceTotal+serices[i].price
        }
    }

    const finalAmount=vehicleTotal+serviceTotal
    const dash="---------"
    console.log("/n====Rental Receipt====")

    for(let i=0;i<vehicles.length;i++){
        const v=vehicles[i]
        const subtotal=v.quantity*v.price*rentalDays
        console.log(v.name+":"+v.quantity+"x"+"money(v.price")+"x"
        +rentalDays+"days="+ money(subtotal)
    }

    console.log("\nAdditional Services:")
    for (let i = 0; i < services.length; i++) {
        const s = services[i]
        if (s.selected === true) {
            console.log(s.name + ": " + money(s.price))
        } else {
            console.log(s.name + ": " + money(0))
        }
    }

    console.log("\n" + dash)
    console.log("Vehicle rental total: " + money(vehicleTotal))
    console.log("Additional services: " + money(serviceTotal))
    console.log("Final amount: " + money(finalAmount))
    console.log(dash + "\n")
    askPayment(finalAmount)
}

function askPayment(amount) {
    rl.question("Enter payment amount: $", (answer) => {
        const payment = Number(answer)
        if (Number.isFinite(payment) && payment >= amount) {
            const change = Math.round((payment - amount) * 100) / 100
            console.log("Payment received: " + money(payment))
            console.log("Change: " + money(change))
            console.log("\nThank you choosing CityDrive!")
            rl.close()
        } else if (Number.isFinite(payment) && payment >= 0) {
            console.log("Insufficient payment. You still need " + money(amount - payment) + ".")
            askPayment(amount)
        } else {
            console.log("Invalid input. Please enter an amount of $0 or more.")
            askPayment(amount)
        }
    })
}

console.log("Welcome to CityDrive Car Rental!")
askVehicles()
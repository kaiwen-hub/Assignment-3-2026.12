const readline=require("readline")
const rl=readline.createInterface({
    input:process.stdin,
    output:process.stdout
})
const vehicles=[
    {name:"Small Car", price:45},
    {name:"Sedan", price:60},
    {name:"SUV", price:85},
    {name:"Luxury Car", price:120},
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
 
function money(value) {
    if (Number.isInteger(value)) {
        return "$" + value
    }
    return "$" + value.toFixed(2)
}

function askVehicles() {
    if (vehicleIndex < vehicles.length) {
        const car = vehicles[vehicleIndex]

        rl.question("How many " + car.name + "s? ", (answer) => {
            const text = answer.trim()
            const quantity = Number(text)
            if (text !== "" && Number.isInteger(quantity) && quantity >= 0) {
                car.quantity = quantity
                vehicleIndex++
            } else {
                console.log("Invalid input. Please enter a whole number of 0 or more.")
            }

            askVehicles()
        })
    } else {
        askDays()
    }
}

function askDays() {
    rl.question("How many days do you want to rent? ", (answer) => {
        const text = answer.trim()
        const days = Number(text)

      
        if (text !== "" && Number.isInteger(days) && days >= 1) {
            rentalDays = days
            askServices()
        } else {
            console.log("Invalid input. Please enter a whole number of 1 or more.")
            askDays()
        }
    })
}

function calculatevehicleTotal() {
    let vehicleTotal = 0

    for (let i = 0; i < vehicles.length; i++) {
        const v = vehicles[i]
        vehicleTotal = vehicleTotal + v.quantity * v.price * rentalDays
    }

    return vehicleTotal
}

function calculateAndShowReceipt() {
    const vehicleTotal = calculatevehicleTotal()

    let discount = 0
    if (vehicleTotal >= 300) {
        discount = 30
    }

   
    let serviceTotal = 0
    for (let i = 0; i < services.length; i++) {
        if (services[i].selected === true) {
            serviceTotal = serviceTotal + services[i].price
        }
    }

    
    const finalAmount = vehicleTotal - discount + serviceTotal

    
    const dash = "------------------------------"
    console.log("\n===== CITYDRIVE RENTAL RECEIPT =====")

    for (let i = 0; i < vehicles.length; i++) {
        const v = vehicles[i]
        const subtotal = v.quantity * v.price * rentalDays

        console.log(
            v.name + ": " + v.quantity + " x " + money(v.price) +
            " x " + rentalDays + " days = " + money(subtotal)
        )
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
    console.log("Discount: " + money(discount))
    console.log("Final amount: " + money(finalAmount))
    console.log(dash + "\n")
    askPayment(finalAmount)
}
function askServices() {
    if (serviceIndex < services.length) {
        const s = services[serviceIndex]
        rl.question("Do you want " + s.name + "? (1=Yes, 0=No): ", (answer) => {
            const pick = answer.trim()
            if (pick === "1") {
                s.selected = true
                serviceIndex++
            } else if (pick === "0") {
                s.selected = false
                serviceIndex++
            } else {
                console.log("Please enter 1 for Yes or 0 for No.")
            }

            askServices()
        })
    } else {
       
        calculateAndShowReceipt()
    }
}
function askPayment(amount) {
    rl.question("Enter payment amount: $", (answer) => {
        const text = answer.trim()
        const payment = Number(text)

        if (text !== "" && Number.isFinite(payment) && payment >= amount) {
            const change = Math.round((payment - amount) * 100) / 100

            console.log("Payment received: " + money(payment))
            console.log("Change: " + money(change))
            console.log("\nThank you choosing CityDrive!")
            rl.close()
        } else if (text !== "" && Number.isFinite(payment) && payment >= 0) {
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
export type Passenger = {
    id: number
    name: string
    division: string
}

export const passengers: Passenger[] = [
    { id: 1, name: "John Doe", division: "Finance Department" },
    { id: 2, name: "Jane Smith", division: "Human Resources" },
    { id: 3, name: "Alice Johnson", division: "Operations Department" },
]
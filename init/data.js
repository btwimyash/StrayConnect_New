const sampleListings = [
    {
        animalType: "Dog",
        location: "MG Road, Pune",
        description: "Injured leg, unable to walk properly.",
        contactInfo: 9876543210,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        urgencyLevel: "high"
    },
    {
        animalType: "Cat",
        location: "FC Road, Pune",
        description: "Kitten stuck in a drain, crying for help.",
        contactInfo: 9321456789,
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba",
        urgencyLevel: "high"
    },
    {
        animalType: "Cow",
        location: "Sinhagad Road, Pune",
        description: "Cow with a deep wound on its leg.",
        contactInfo: 9156784321,
        image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e",
        urgencyLevel: "medium"
    },
    {
        animalType: "Dog",
        location: "Viman Nagar, Pune",
        description: "Dog shivering in the cold, might be sick.",
        contactInfo: 9087654321,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        urgencyLevel: "low"
    },
    {
        animalType: "Monkey",
        location: "Shivajinagar, Pune",
        description: "Monkey with an injured arm, struggling to climb.",
        contactInfo: 9198765432,
        image: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9",
        urgencyLevel: "medium"
    },
    {
        animalType: "Dog",
        location: "Hinjewadi, Pune",
        description: "Puppy abandoned near an IT park, looks scared.",
        contactInfo: 9865321470,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        urgencyLevel: "high"
    },
    {
        animalType: "Cat",
        location: "Baner, Pune",
        description: "Cat hit by a two-wheeler, lying on the roadside.",
        contactInfo: 9786541230,
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba",
        urgencyLevel: "high"
    },
    {
        animalType: "Cow",
        location: "Swargate, Pune",
        description: "Cow eating plastic near a garbage bin.",
        contactInfo: 9871236540,
        image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e",
        urgencyLevel: "medium"
    },
    {
        animalType: "Dog",
        location: "Kothrud, Pune",
        description: "Old dog with a severe skin infection.",
        contactInfo: 9012345678,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        urgencyLevel: "medium"
    },
    {
        animalType: "Bird",
        location: "Laxmi Road, Pune",
        description: "Injured pigeon unable to fly.",
        contactInfo: 9951234567,
        image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3",
        urgencyLevel: "low"
    },
    {
        animalType: "Dog",
        location: "Wakad, Pune",
        description: "Stray puppy starving near a tea stall.",
        contactInfo: 9876123450,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        urgencyLevel: "medium"
    },
    {
        animalType: "Goat",
        location: "Alandi, Pune",
        description: "Goat limping, possibly hurt.",
        contactInfo: 9123456789,
        image: "https://images.unsplash.com/photo-1524024973431-2ad916746881",
        urgencyLevel: "low"
    },
    {
        animalType: "Dog",
        location: "Katraj, Pune",
        description: "Dog with a missing ear, possibly attacked.",
        contactInfo: 9812345670,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        urgencyLevel: "high"
    },
    {
        animalType: "Cat",
        location: "Hadapsar, Pune",
        description: "Kitten trapped in an abandoned building.",
        contactInfo: 9912345670,
        image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba",
        urgencyLevel: "high"
    },
    {
        animalType: "Dog",
        location: "Bhosari, Pune",
        description: "Dog hit by a bike, unconscious on the road.",
        contactInfo: 9213456789,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        urgencyLevel: "high"
    },
    {
        animalType: "Horse",
        location: "Camp, Pune",
        description: "Thin and malnourished horse tied outside a shop.",
        contactInfo: 9309876543,
        image: "https://images.unsplash.com/photo-1612403704798-bb8648dba17a?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHJ1bm5pbmclMjBob3JzZXN8ZW58MHx8MHx8fDA%3D",
        urgencyLevel: "medium"
    },
    {
        animalType: "Dog",
        location: "Karve Nagar, Pune",
        description: "Dog suffering from extreme mange infection.",
        contactInfo: 9456789012,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        urgencyLevel: "medium"
    },
    {
        animalType: "Rabbit",
        location: "Pimpri, Pune",
        description: "Abandoned pet rabbit seen near an apartment complex.",
        contactInfo: 9123456780,
        image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308",
        urgencyLevel: "low"
    },
    {
        animalType: "Dog",
        location: "Lohegaon, Pune",
        description: "Dog bleeding from the mouth after an accident.",
        contactInfo: 9876543012,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        urgencyLevel: "high"
    },
    {
        animalType: "Dog",
        location: "Bibwewadi, Pune",
        description: "Dog with a broken leg dragging itself.",
        contactInfo: 9356781240,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1",
        urgencyLevel: "high"
    }
];

module.exports = {data : sampleListings};
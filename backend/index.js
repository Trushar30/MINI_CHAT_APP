import express from "express"
import cors from "cors"

const app = express();
const PORT = 5001;

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}))
app.use(express.json())

let Users = [
    {"id": 1, "name": "TRUSHAR"},
    {"id": 2, "name": "RUDRA"},
    {"id": 3, "name": "HARSH"},
    {"id": 4, "name": "BD"},
    {"id": 5, "name": "PRINCE"},
    {"id": 6, "name": "RAJ"},
    {"id": 7, "name": "MEET"},
]
let messages = []

app.get("/", (req,res) => {
    res.send("Cool it is working")
    res.status(200)
    console.log("It is working")
})

// Get all Users
app.get("/users", (req, res) => {
    res.status(200).json(Users);
    console.log("All User Goes for Chat")
})

// Add new user
app.post("/users", (req, res) => {
    const {name} = req.body;
    if (!name) {
        return res.status(400).json({ error: "User name is required" });
    }
    const newUser = {
        id: Users.length + 1,
        name: name.toUpperCase()
    }
    Users.push(newUser);
    res.status(201).json(newUser);
    console.log(`New user added: ${name}`);
})

// Get Messages with its User that sended 
app.get("/messages", (req, res) => {
    res.status(200).json(messages);
    console.log("All Messages Goes for Chat")
})

// add message with selected user
app.post("/messages", (req, res) => {
    const {message, user} = req.body;
    if (!user || !message) {
    return res.status(400).json({ error: "User and message are required" });
    }
    const newMessage = {
        id: Date.now(),
        message: message,
        user: user,
        time: new Date().toLocaleTimeString()
    }
    messages.push(newMessage);
    res.status(200).json(newMessage);
    console.log("New Message Added")
})




app.listen(PORT, () => {
    console.log("SERVER : http://localhost:5001")
})
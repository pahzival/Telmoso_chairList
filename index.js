const express = require(`express`)
const cors = require(`cors`)
const path = require(`path`)

const app = express()
const port = 3000;

app.use(cors());
app.use(express.json());


app.use(express.static(path.join(__dirname, `public`)));

const chairs = [
  {
    name: 'monoblock',
    description: 'solid',
  },
  {
    name: 'gamingchair',
    description: 'comfortable',
  },
  {
    name: 'officechair',
    description: 'Good for long sessions',
  },
];

app.get(`/api/chairs`, (req, res) => {
  res.json(chairs);
});

app.post(`/api/chairs`, (req, res) => {
  const {name, description} = req.body;
  const newChair = {name, description}
  chairs.push(newChair)

  res.status(201).json(
    {
      message: 'Chair added successfuly',
      chair: newChair,
    });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


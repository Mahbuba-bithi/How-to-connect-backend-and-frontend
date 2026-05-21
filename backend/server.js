import  express from 'express';

const app = express();

app.get('/', (req,res) =>{
    res.send('jokes');

});

//get a list of 5 jokes
 //route banabo
 app.get ('/api/jokes', (req,res) =>{
      const jokes = [{
        id: 1,
        title : 'Why did the tomato turn red?',
        content : 'Because it saw the salad dressing!'
      },
      {
        id: 2,
        title : 'What do you call a fake noodle?',
        content : 'An impasta!'
      },
      {
        id: 3,
        title : 'How does a penguin build its house?',
        content : 'Igloos it together!'
      },
      {
        id: 4,
        title : 'Why don\'t skeletons fight each other?',
        content : 'They don\'t have the guts!'
      },
      {
        id: 5,
        title : 'What do you call a bear with no teeth?',
        content : 'A gummy bear!'
      }
    ];

     //এটা ক্লায়েন্টকে JSON ডেটা রিটার্ন করার Express-এর সহজ পদ্ধতি।
    res.json(jokes);
 });


// port bananu
const port = process.env.PORT ||3000;

// EKHON app k bolbo je listen korar jonne 

app.listen(port,()=>{
    console.log(`server is running at http://localhost:${port}`);
})

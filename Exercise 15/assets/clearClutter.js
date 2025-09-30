//Importing Required Modules
const express = require("express")
//express-Web framework for Node.js to handle routes,requests and responses
const path = require("path")
//path Helps work with file/folder paths across OS (so / and \ issues don't matter)
const exphbs = require("express-handlebars")
//A template engine that allows you to create dynamic HTML pages using .handlerbars files

//Creating the Express App
let app = express()
//Creates an express aplication object stored in app.
//This app will be used to set configurations,define routes, and start the server.


//Setting Views Directory
app.set("views",path.join(__dirname,'templates'))
//Tells express where your template(view) files are stored.
//path.join() joins the current folder path to get a complete path to your templates folder


//Configuring the Template Engine
app.engine('handlebars',exphbs({defaultLayout:'main'}))
app.set('view engine','handlebars')


app.set('port',(process.env.PORT || 3000));

//Defining Routes
//render means to give or provide
app.get('/',(req,res) => {
    res.render('home',{'title':'Home'});
});
app.get('/home',(req,res) => {
    res.render('home',{'title':'Home'});
});
app.get('/register',(req,res) =>{
    res.render('register',{'title':'Register'});
})
app.use(express.static(path.join(__dirname,'/public')));
//Starting the Server
app.listen(app.get('port'),() =>{
    console.log(`Server started on port : ${app.get('port')}`)
})


//Express starts and is configured(arrange and put together) with Handlebars as a view engine.
//When a user visits /,/home or/register, Express renders the corresponding .handlebars template
//Static files(CSS,images,JS) are served from /public.
//Server listens on port 3000 (or environment-defined port)
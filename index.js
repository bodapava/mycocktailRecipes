import express from "express";
import axios from "axios";

const app = express();
const port = 3002;
const alcoholicAPI = "https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=Alcoholic";
const fullCocktailDetailsAPI ="https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i="

app.use(express.static("public"));

let drinks;
let error;
let active;
let ingredientsList;
let strInstructions;

app.get("/", async (req,res)=>{
    try{
   const resp = await axios.get(alcoholicAPI);
    console.log(resp.data);
    drinks = resp.data.drinks;
  // console.log(drinks);
    res.render("index.ejs", {
        drinksList : drinks,
        error: error,
        active: 'Alcoholic'
    });
} catch(error){
    error = error.message;
}
})

app.get("/beverages", async(req,res)=>{
    try{
        const type = req.query.type;
        let url;
        if(type == "Alcoholic"){
            url ="https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=Alcoholic"
        } else {
            url ="https://www.thecocktaildb.com/api/json/v1/1/filter.php?a=Non_Alcoholic"
        }
        //console.log(type, url);
        const resp = await axios.get(url);
        drinks = resp.data.drinks;
        res.render("index.ejs", {
            drinksList : drinks,
            active : type
        })

    }catch(error){
        error = error.message;
    }
})

app.get("/beverage/:id", async (req,res)=>{
    try{
        const resp = await axios.get(fullCocktailDetailsAPI + req.params.id);
        console.log(resp.data.drinks.strInstructions);
        //console.log(req);

        res.render("index.ejs",{
            active: 'null',
            
        });
    } catch(error){

    }
   
})






app.listen(port,()=>{
    console.log("Listening on port "+port);
})